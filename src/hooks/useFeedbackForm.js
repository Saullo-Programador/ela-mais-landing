import { useCallback, useEffect, useRef, useState } from 'react';
import { submitFeedback } from '../services/feedback.js';

export const MESSAGE_MAX_LENGTH = 1000;

const EMPTY_VALUES = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateFeedback(values = EMPTY_VALUES) {
  const errors = {};
  const name = values.name?.trim() ?? '';
  const email = values.email?.trim() ?? '';
  const message = values.message?.trim() ?? '';

  if (name.length < 2) {
    errors.name = 'Informe seu nome (mínimo de 2 caracteres).';
  } else if (name.length > 80) {
    errors.name = 'Use até 80 caracteres no nome.';
  }

  if (!email) {
    errors.email = 'Informe seu e-mail para que possamos responder.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Digite um e-mail válido.';
  } else if (email.length > 254) {
    errors.email = 'Use até 254 caracteres no e-mail.';
  }

  if (message.length < 10) {
    errors.message = 'Escreva um pouco mais (mínimo de 10 caracteres).';
  } else if (message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Use até ${MESSAGE_MAX_LENGTH} caracteres.`;
  }

  return errors;
}

/** Gerencia valores, validação e estados de envio do formulário de feedback. */
export function useFeedbackForm() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const [delivery, setDelivery] = useState(null);
  const requestRef = useRef(null);

  useEffect(() => () => requestRef.current?.abort(), []);

  const setValue = useCallback((field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setSubmitError('');
    setStatus((current) => (current === 'error' ? 'idle' : current));
  }, []);

  const cancel = useCallback(() => {
    requestRef.current?.abort();
    requestRef.current = null;
  }, []);

  const reset = useCallback(() => {
    requestRef.current?.abort();
    requestRef.current = null;
    setValues(EMPTY_VALUES);
    setErrors({});
    setSubmitError('');
    setStatus('idle');
    setDelivery(null);
  }, []);

  const submit = useCallback(async () => {
    const nextErrors = validateFeedback(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitError('');
      setStatus('idle');
      return false;
    }

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;

    setErrors({});
    setSubmitError('');
    setStatus('submitting');

    try {
      const mode = await submitFeedback(values, { signal: controller.signal });
      setDelivery(mode);
      setStatus('success');
      return true;
    } catch (error) {
      if (error?.name !== 'AbortError') {
        setSubmitError(error?.message ?? 'Não foi possível enviar seu feedback.');
        setStatus('error');
      }
      return false;
    } finally {
      if (requestRef.current === controller) requestRef.current = null;
    }
  }, [values]);

  return { values, errors, status, submitError, delivery, setValue, submit, reset, cancel };
}

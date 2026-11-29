import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MESSAGE_MAX_LENGTH, useFeedbackForm, validateFeedback } from './useFeedbackForm.js';
import { submitFeedback } from '../services/feedback.js';

vi.mock('../services/feedback.js', () => ({
  submitFeedback: vi.fn(),
  isFeedbackEnabled: true,
  FEEDBACK_SUBJECT: 'feedbackEla+',
}));

const valid = {
  name: 'Ana',
  email: 'ana@exemplo.com',
  message: 'Gostei muito do aplicativo Ela+.',
};

describe('validateFeedback', () => {
  it('rejeita campos vazios', () => {
    expect(Object.keys(validateFeedback({ name: '', email: '', message: '' }))).toEqual([
      'name',
      'email',
      'message',
    ]);
  });

  it('rejeita e-mail inválido e mensagem curta', () => {
    const errors = validateFeedback({ name: 'Ana', email: 'ana@', message: 'curta' });
    expect(errors).toHaveProperty('email');
    expect(errors).toHaveProperty('message');
    expect(errors).not.toHaveProperty('name');
  });

  it('aceita dados válidos com espaços nas bordas', () => {
    expect(validateFeedback({ ...valid, name: ' Ana ' })).toEqual({});
  });

  it('respeita os limites de tamanho', () => {
    expect(validateFeedback({ ...valid, name: 'A' })).toHaveProperty('name');
    expect(validateFeedback({ ...valid, email: `a@${'b'.repeat(300)}.com` })).toHaveProperty('email');
    expect(validateFeedback({ ...valid, message: 'x'.repeat(MESSAGE_MAX_LENGTH + 1) })).toHaveProperty(
      'message',
    );
  });
});

describe('useFeedbackForm', () => {
  it('valida, envia e registra o modo de entrega', async () => {
    submitFeedback.mockResolvedValue('api');
    const { result } = renderHook(() => useFeedbackForm());

    act(() => {
      result.current.setValue('name', valid.name);
      result.current.setValue('email', valid.email);
      result.current.setValue('message', valid.message);
    });

    expect(result.current.status).toBe('idle');

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.status).toBe('success');
    expect(result.current.delivery).toBe('api');
    expect(submitFeedback).toHaveBeenCalledWith(valid, expect.anything());
  });

  it('não envia quando há erros de validação', async () => {
    submitFeedback.mockClear();
    const { result } = renderHook(() => useFeedbackForm());

    await act(async () => {
      await result.current.submit();
    });

    expect(submitFeedback).not.toHaveBeenCalled();
    expect(result.current.errors).toHaveProperty('email');
    expect(result.current.status).toBe('idle');
  });

  it('exibe mensagem de erro quando o envio falha', async () => {
    submitFeedback.mockRejectedValueOnce(new Error('Serviço indisponível'));
    const { result } = renderHook(() => useFeedbackForm());

    act(() => {
      result.current.setValue('name', valid.name);
      result.current.setValue('email', valid.email);
      result.current.setValue('message', valid.message);
    });

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.status).toBe('error');
    expect(result.current.submitError).toBe('Serviço indisponível');
  });
});

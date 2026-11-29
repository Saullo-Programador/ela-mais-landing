import { useEffect, useRef } from 'react';
import { CheckCircle2, MessageSquareText, Send, X } from 'lucide-react';
import Button from '../Button/Button.jsx';
import { MESSAGE_MAX_LENGTH, useFeedbackForm } from '../../hooks/useFeedbackForm.js';
import { FEEDBACK_SUBJECT, isFeedbackEnabled } from '../../services/feedback.js';
import './FeedbackDialog.css';

export default function FeedbackDialog({ open = false, onClose }) {
  const dialogRef = useRef(null);
  const { values, errors, status, submitError, delivery, setValue, submit, reset, cancel } =
    useFeedbackForm();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (!open) {
      if (dialog.open) dialog.close();
      return undefined;
    }

    reset();
    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      cancel();
      if (dialog.open) dialog.close();
    };
  }, [open, reset, cancel]);

  const close = () => dialogRef.current?.close();

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) close();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submit();
  };

  return (
    <dialog
      ref={dialogRef}
      className="feedback-dialog"
      aria-labelledby="feedback-title"
      aria-describedby="feedback-description"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="feedback-dialog__panel">
        <button
          type="button"
          className="feedback-dialog__close"
          onClick={close}
          aria-label="Fechar formulário de feedback"
        >
          <X size={20} aria-hidden="true" />
        </button>

        {status === 'success' ? (
          <div className="feedback-dialog__state">
            <span className="feedback-dialog__icon">
              <CheckCircle2 size={26} aria-hidden="true" />
            </span>
            <h2 id="feedback-title">
              {delivery === 'email' ? 'E-mail preparado!' : 'Feedback enviado!'}
            </h2>
            <p id="feedback-description">
              {delivery === 'email'
                ? 'Sua mensagem já está pronta no aplicativo de e-mail. Confirme o envio por lá.'
                : 'Muito obrigada por compartilhar. Sua mensagem chegou até nós.'}
            </p>
            <Button variant="primary" onClick={close}>
              Fechar
            </Button>
          </div>
        ) : (
          <>
            <div className="feedback-dialog__heading">
              <span className="feedback-dialog__icon">
                <MessageSquareText size={24} aria-hidden="true" />
              </span>
              <div>
                <h2 id="feedback-title">Envie seu feedback</h2>
                <p id="feedback-description">
                  Conte como foi sua experiência com o Ela+. Cada sugestão ajuda.
                </p>
                <p className="feedback-dialog__subject">
                  Assunto: <strong>{FEEDBACK_SUBJECT}</strong>
                </p>
              </div>
            </div>

            <form className="feedback-form" onSubmit={handleSubmit} noValidate>
              <div className="feedback-field">
                <label htmlFor="feedback-name">Seu nome</label>
                <input
                  id="feedback-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  placeholder="Como podemos chamar você?"
                  value={values.name}
                  onChange={(event) => setValue('name', event.target.value)}
                  aria-invalid={Boolean(errors.name) || undefined}
                  aria-describedby={errors.name ? 'feedback-name-error' : undefined}
                  autoFocus
                />
                {errors.name && (
                  <span className="feedback-field__error" id="feedback-name-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="feedback-field">
                <label htmlFor="feedback-email">Seu e-mail</label>
                <input
                  id="feedback-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="voce@exemplo.com"
                  value={values.email}
                  onChange={(event) => setValue('email', event.target.value)}
                  aria-invalid={Boolean(errors.email) || undefined}
                  aria-describedby={errors.email ? 'feedback-email-error' : undefined}
                />
                {errors.email && (
                  <span className="feedback-field__error" id="feedback-email-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="feedback-field">
                <div className="feedback-field__label-row">
                  <label htmlFor="feedback-message">Sua mensagem</label>
                  <span className="feedback-field__counter" aria-hidden="true">
                    {values.message.length}/{MESSAGE_MAX_LENGTH}
                  </span>
                </div>
                <textarea
                  id="feedback-message"
                  name="message"
                  rows={5}
                  maxLength={MESSAGE_MAX_LENGTH}
                  placeholder="O que você gostou? O que podemos melhorar?"
                  value={values.message}
                  onChange={(event) => setValue('message', event.target.value)}
                  aria-invalid={Boolean(errors.message) || undefined}
                  aria-describedby={
                    errors.message ? 'feedback-message-error' : 'feedback-message-hint'
                  }
                />
                {errors.message ? (
                  <span className="feedback-field__error" id="feedback-message-error" role="alert">
                    {errors.message}
                  </span>
                ) : (
                  <span className="feedback-field__hint" id="feedback-message-hint">
                    Mínimo de 10 caracteres.
                  </span>
                )}
              </div>

              {status === 'error' && submitError && (
                <p className="feedback-form__submit-error" role="alert">
                  {submitError}
                </p>
              )}

              {!isFeedbackEnabled && (
                <p className="feedback-form__note">
                  Sem integração configurada, o envio abre seu e-mail com a mensagem pronta.
                </p>
              )}

              <div className="feedback-form__actions">
                <Button type="button" variant="outline" onClick={close}>
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  iconLeft={Send}
                  loading={status === 'submitting'}
                >
                  Enviar feedback
                </Button>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}

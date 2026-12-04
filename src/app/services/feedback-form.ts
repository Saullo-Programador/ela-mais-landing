import { Injectable, inject, signal } from '@angular/core';
import { FeedbackDelivery, FeedbackService, FeedbackValues } from './feedback';

export const MESSAGE_MAX_LENGTH = 1000;

export interface FeedbackErrors {
  name?: string;
  email?: string;
  message?: string;
}

export type FeedbackStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY_VALUES: FeedbackValues = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateFeedback(values: Partial<FeedbackValues> = {}): FeedbackErrors {
  const errors: FeedbackErrors = {};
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
@Injectable()
export class FeedbackFormService {
  private readonly feedback = inject(FeedbackService);
  private request: AbortController | null = null;

  readonly values = signal<FeedbackValues>({ ...EMPTY_VALUES });
  readonly errors = signal<FeedbackErrors>({});
  readonly status = signal<FeedbackStatus>('idle');
  readonly submitError = signal('');
  readonly delivery = signal<FeedbackDelivery | null>(null);

  setValue(field: keyof FeedbackValues, value: string): void {
    this.values.update((current) => ({ ...current, [field]: value }));
    this.errors.update((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    this.submitError.set('');
    this.status.update((current) => (current === 'error' ? 'idle' : current));
  }

  cancel(): void {
    this.request?.abort();
    this.request = null;
  }

  reset(): void {
    this.cancel();
    this.values.set({ ...EMPTY_VALUES });
    this.errors.set({});
    this.submitError.set('');
    this.status.set('idle');
    this.delivery.set(null);
  }

  async submit(): Promise<boolean> {
    const values = this.values();
    const nextErrors = validateFeedback(values);

    if (Object.keys(nextErrors).length > 0) {
      this.errors.set(nextErrors);
      this.submitError.set('');
      this.status.set('idle');
      return false;
    }

    this.cancel();
    const controller = new AbortController();
    this.request = controller;

    this.errors.set({});
    this.submitError.set('');
    this.status.set('submitting');

    try {
      const mode = await this.feedback.submit(values, { signal: controller.signal });
      this.delivery.set(mode);
      this.status.set('success');
      return true;
    } catch (error) {
      const aborted =
        typeof error === 'object' &&
        error !== null &&
        (error as { name?: unknown }).name === 'AbortError';

      if (!aborted) {
        this.submitError.set(
          error instanceof Error ? error.message : 'Não foi possível enviar seu feedback.',
        );
        this.status.set('error');
      }
      return false;
    } finally {
      if (this.request === controller) this.request = null;
    }
  }
}

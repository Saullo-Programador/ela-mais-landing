import { Injectable, InjectionToken, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { links } from '../data/site';

const REQUEST_TIMEOUT_MS = 10_000;
const FEEDBACK_SOURCE = 'ela-mais-landing';

export const FEEDBACK_SUBJECT = 'feedbackEla+';

export interface FeedbackValues {
  name: string;
  email: string;
  message: string;
}

export type FeedbackDelivery = 'api' | 'email';

export interface SubmitFeedbackOptions {
  endpoint?: string | null;
  signal?: AbortSignal;
  navigate?: (url: string) => void;
}

export class FeedbackError extends Error {
  constructor(
    message: string,
    readonly code: 'http' | 'timeout' | 'network',
  ) {
    super(message);
    this.name = 'FeedbackError';
  }
}

/** Valida e normaliza a URL do endpoint configurado. */
export function normalizeEndpoint(value: string | null | undefined): string | null {
  const endpoint = typeof value === 'string' ? value.trim() : '';
  if (!endpoint) return null;

  try {
    const url = new URL(endpoint, globalThis.location?.origin ?? 'http://localhost');
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return url.toString();
  } catch {
    return null;
  }
}

function defaultNavigate(url: string): void {
  if (typeof window !== 'undefined') {
    window.location.assign(url);
  }
}

function isAbortError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as { name?: unknown }).name === 'AbortError'
  );
}

/** Abre o aplicativo de e-mail com nome, e-mail e mensagem já preenchidos. */
function openEmailDraft(
  { name, email, message }: FeedbackValues,
  navigate: (url: string) => void,
): void {
  const address = links.feedbackEmail.split('?')[0];
  const body = `Nome: ${name.trim()}\nE-mail: ${email.trim()}\n\n${message.trim()}`;
  const mailto = `${address}?subject=${encodeURIComponent(FEEDBACK_SUBJECT)}&body=${encodeURIComponent(body)}`;

  navigate(mailto);
}

/**
 * Envia o feedback como JSON para o endpoint configurado. Sem endpoint, prepara
 * um e-mail com o assunto feedbackEla+ para o visitante confirmar no app dele.
 */
export async function submitFeedback(
  values: FeedbackValues,
  { endpoint: endpointValue = environment.feedbackEndpoint, signal, navigate = defaultNavigate }: SubmitFeedbackOptions = {},
): Promise<FeedbackDelivery> {
  const endpoint = normalizeEndpoint(endpointValue);

  if (!endpoint) {
    openEmailDraft(values, navigate);
    return 'email';
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const abort = () => controller.abort();
  signal?.addEventListener('abort', abort, { once: true });

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        message: values.message.trim(),
        source: FEEDBACK_SOURCE,
        // Formspree/FormSubmit usam _subject; Web3Forms e outros usam subject.
        _subject: FEEDBACK_SUBJECT,
        subject: FEEDBACK_SUBJECT,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new FeedbackError(
        response.status >= 500
          ? 'O serviço de feedback está temporariamente indisponível. Tente novamente em instantes.'
          : 'Não foi possível enviar seu feedback. Verifique os dados e tente novamente.',
        'http',
      );
    }

    return 'api';
  } catch (error) {
    if (error instanceof FeedbackError) throw error;

    if (isAbortError(error)) {
      // Cancelamento intencional (fechar o modal/desmontar) não é erro de envio.
      if (signal?.aborted) throw error;
      throw new FeedbackError('A conexão demorou muito. Tente novamente.', 'timeout');
    }

    throw new FeedbackError(
      'Não foi possível enviar seu feedback. Verifique sua conexão e tente novamente.',
      'network',
    );
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', abort);
  }
}

/** Endpoint público injetável. O valor é gerado no build por scripts/set-env.mjs. */
export const FEEDBACK_ENDPOINT = new InjectionToken<string>('FEEDBACK_ENDPOINT', {
  providedIn: 'root',
  factory: () => environment.feedbackEndpoint,
});

@Injectable({ providedIn: 'root' })
export class FeedbackService {
  private readonly endpoint = normalizeEndpoint(inject(FEEDBACK_ENDPOINT));

  readonly isEnabled = this.endpoint !== null;

  submit(values: FeedbackValues, options: SubmitFeedbackOptions = {}): Promise<FeedbackDelivery> {
    return submitFeedback(values, { ...options, endpoint: this.endpoint });
  }
}

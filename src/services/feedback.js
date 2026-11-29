import { links } from '../data/site.js';

const REQUEST_TIMEOUT_MS = 10_000;
const FEEDBACK_SOURCE = 'ela-mais-landing';

/** Assunto usado tanto no e-mail preparado quanto no envio via serviço de formulário. */
export const FEEDBACK_SUBJECT = 'feedbackEla+';

export class FeedbackError extends Error {
  constructor(message, code) {
    super(message);
    this.name = 'FeedbackError';
    this.code = code;
  }
}

/** Resolve o endpoint de FEEDBACK_ENDPOINT (ou do legado VITE_FEEDBACK_ENDPOINT). */
function resolveEndpoint() {
  const value = [import.meta.env?.FEEDBACK_ENDPOINT, import.meta.env?.VITE_FEEDBACK_ENDPOINT]
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .find(Boolean);
  if (!value) return null;

  try {
    const url = new URL(value, globalThis.location?.origin ?? 'http://localhost');
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return url.toString();
  } catch {
    return null;
  }
}

export const isFeedbackEnabled = Boolean(resolveEndpoint());

function defaultNavigate(url) {
  if (typeof window === 'undefined') return;
  window.location.assign(url);
}

/** Abre o aplicativo de e-mail com nome, e-mail e mensagem já preenchidos. */
function openEmailDraft({ name, email, message }, navigate) {
  const address = links.feedbackEmail.split('?')[0];
  const body = `Nome: ${name.trim()}\nE-mail: ${email.trim()}\n\n${message.trim()}`;
  const mailto = `${address}?subject=${encodeURIComponent(FEEDBACK_SUBJECT)}&body=${encodeURIComponent(body)}`;

  navigate(mailto);
}

/**
 * Envia o feedback como JSON para o endpoint configurado. Sem endpoint, prepara
 * um e-mail com o assunto feedbackEla+ para o visitante confirmar no app dele.
 * @param {{ name: string, email: string, message: string }} values
 * @param {{ signal?: AbortSignal, navigate?: (url: string) => void }} [options]
 * @returns {Promise<'api' | 'email'>} como o feedback foi entregue
 */
export async function submitFeedback(
  { name, email, message },
  { signal, navigate = defaultNavigate } = {},
) {
  const endpoint = resolveEndpoint();

  if (!endpoint) {
    openEmailDraft({ name, email, message }, navigate);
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
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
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

    if (error?.name === 'AbortError') {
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

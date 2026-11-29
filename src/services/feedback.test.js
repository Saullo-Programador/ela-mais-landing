import { describe, expect, it, vi } from 'vitest';
import { FeedbackError, submitFeedback } from './feedback.js';

const values = {
  name: ' Ana ',
  email: ' ANA@Exemplo.com ',
  message: ' Gostei muito do aplicativo ',
};

describe('submitFeedback', () => {
  it('envia JSON normalizado com o assunto feedbackEla+', async () => {
    vi.stubEnv('FEEDBACK_ENDPOINT', 'https://formspree.io/f/TESTE123');
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);

    const mode = await submitFeedback(values);

    expect(mode).toBe('api');
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe('https://formspree.io/f/TESTE123');
    expect(options.method).toBe('POST');
    expect(options.headers).toMatchObject({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
    expect(JSON.parse(options.body)).toEqual({
      name: 'Ana',
      email: 'ana@exemplo.com',
      message: 'Gostei muito do aplicativo',
      source: 'ela-mais-landing',
      _subject: 'feedbackEla+',
      subject: 'feedbackEla+',
    });
  });

  it('dá precedência a FEEDBACK_ENDPOINT sobre o nome legado', async () => {
    vi.stubEnv('FEEDBACK_ENDPOINT', 'https://formspree.io/f/NOVO123');
    vi.stubEnv('VITE_FEEDBACK_ENDPOINT', 'https://formspree.io/f/ANTIGO123');
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);

    await submitFeedback(values);

    expect(fetchMock.mock.calls[0][0]).toBe('https://formspree.io/f/NOVO123');
  });

  it('ainda aceita VITE_FEEDBACK_ENDPOINT quando o novo nome não está definido', async () => {
    vi.stubEnv('FEEDBACK_ENDPOINT', '');
    vi.stubEnv('VITE_FEEDBACK_ENDPOINT', 'https://formspree.io/f/ANTIGO123');
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);

    await submitFeedback(values);

    expect(fetchMock.mock.calls[0][0]).toBe('https://formspree.io/f/ANTIGO123');
  });

  it('prepara um e-mail com assunto e corpo quando não há endpoint', async () => {
    vi.stubEnv('FEEDBACK_ENDPOINT', '');
    vi.stubEnv('VITE_FEEDBACK_ENDPOINT', '');
    const navigate = vi.fn();

    const mode = await submitFeedback(values, { navigate });
    const mailto = navigate.mock.calls[0][0];

    expect(mode).toBe('email');
    expect(mailto).toMatch(/^mailto:/);
    expect(mailto).toContain(`subject=${encodeURIComponent('feedbackEla+')}`);
    expect(decodeURIComponent(mailto)).toContain('Nome: Ana');
    expect(decodeURIComponent(mailto)).toContain('E-mail: ANA@Exemplo.com');
  });

  it('transforma erro HTTP em FeedbackError amigável', async () => {
    vi.stubEnv('FEEDBACK_ENDPOINT', 'https://formspree.io/f/TESTE123');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));

    await expect(submitFeedback(values)).rejects.toMatchObject({
      name: 'FeedbackError',
      code: 'http',
    });
  });

  it('transforma falha de rede em FeedbackError', async () => {
    vi.stubEnv('FEEDBACK_ENDPOINT', 'https://formspree.io/f/TESTE123');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    await expect(submitFeedback(values)).rejects.toBeInstanceOf(FeedbackError);
  });

  it('propaga cancelamento intencional sem transformá-lo em erro de envio', async () => {
    vi.stubEnv('FEEDBACK_ENDPOINT', 'https://formspree.io/f/TESTE123');
    const controller = new AbortController();
    controller.abort();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('Abort', 'AbortError')));

    await expect(submitFeedback(values, { signal: controller.signal })).rejects.toMatchObject({
      name: 'AbortError',
    });
  });
});

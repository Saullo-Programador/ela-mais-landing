import { describe, expect, it, vi } from 'vitest';
import {
  FeedbackError,
  normalizeEndpoint,
  submitFeedback,
  type FeedbackValues,
} from './feedback';

const values: FeedbackValues = {
  name: ' Ana ',
  email: ' ANA@Exemplo.com ',
  message: ' Gostei muito do aplicativo ',
};

describe('normalizeEndpoint', () => {
  it('normaliza URLs http e https', () => {
    expect(normalizeEndpoint(' https://formspree.io/f/TESTE123 ')).toBe(
      'https://formspree.io/f/TESTE123',
    );
  });

  it('rejeita valores vazios, inválidos e protocolos não suportados', () => {
    expect(normalizeEndpoint('')).toBeNull();
    expect(normalizeEndpoint(null)).toBeNull();
    expect(normalizeEndpoint('mailto:teste@exemplo.com')).toBeNull();
  });
});

describe('submitFeedback', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('envia JSON normalizado com o assunto feedbackEla+', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);

    const mode = await submitFeedback(values, {
      endpoint: 'https://formspree.io/f/TESTE123',
    });

    expect(mode).toBe('api');
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://formspree.io/f/TESTE123');
    expect(options.method).toBe('POST');
    expect(options.headers).toMatchObject({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
    expect(JSON.parse(options.body as string)).toEqual({
      name: 'Ana',
      email: 'ana@exemplo.com',
      message: 'Gostei muito do aplicativo',
      source: 'ela-mais-landing',
      _subject: 'feedbackEla+',
      subject: 'feedbackEla+',
    });
  });

  it('prepara um e-mail com assunto e corpo quando não há endpoint', async () => {
    const navigate = vi.fn();

    const mode = await submitFeedback(values, { endpoint: '', navigate });
    const mailto = navigate.mock.calls[0]?.[0] as string;

    expect(mode).toBe('email');
    expect(mailto).toMatch(/^mailto:/);
    expect(mailto).toContain(`subject=${encodeURIComponent('feedbackEla+')}`);
    expect(decodeURIComponent(mailto)).toContain('Nome: Ana');
    expect(decodeURIComponent(mailto)).toContain('E-mail: ANA@Exemplo.com');
  });

  it('transforma erro HTTP em FeedbackError amigável', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));

    await expect(
      submitFeedback(values, { endpoint: 'https://formspree.io/f/TESTE123' }),
    ).rejects.toMatchObject({
      name: 'FeedbackError',
      code: 'http',
    });
  });

  it('transforma falha de rede em FeedbackError', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    await expect(
      submitFeedback(values, { endpoint: 'https://formspree.io/f/TESTE123' }),
    ).rejects.toBeInstanceOf(FeedbackError);
  });

  it('propaga cancelamento intencional sem transformá-lo em erro de envio', async () => {
    const controller = new AbortController();
    controller.abort();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new DOMException('Abort', 'AbortError')),
    );

    await expect(
      submitFeedback(values, {
        endpoint: 'https://formspree.io/f/TESTE123',
        signal: controller.signal,
      }),
    ).rejects.toMatchObject({ name: 'AbortError' });
  });
});

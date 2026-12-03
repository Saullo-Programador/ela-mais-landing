import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import {
  MESSAGE_MAX_LENGTH,
  FeedbackFormService,
  validateFeedback,
} from './feedback-form';
import { FeedbackService, type FeedbackValues } from './feedback';

const valid: FeedbackValues = {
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
    expect(validateFeedback({ ...valid, email: `a@${'b'.repeat(300)}.com` })).toHaveProperty(
      'email',
    );
    expect(
      validateFeedback({ ...valid, message: 'x'.repeat(MESSAGE_MAX_LENGTH + 1) }),
    ).toHaveProperty('message');
  });
});

describe('FeedbackFormService', () => {
  function setup(submit: ReturnType<typeof vi.fn>) {
    TestBed.configureTestingModule({
      providers: [
        FeedbackFormService,
        { provide: FeedbackService, useValue: { isEnabled: true, submit } },
      ],
    });

    return TestBed.inject(FeedbackFormService);
  }

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('valida, envia e registra o modo de entrega', async () => {
    const submit = vi.fn().mockResolvedValue('api');
    const form = setup(submit);

    form.setValue('name', valid.name);
    form.setValue('email', valid.email);
    form.setValue('message', valid.message);

    expect(form.status()).toBe('idle');

    await expect(form.submit()).resolves.toBe(true);

    expect(form.status()).toBe('success');
    expect(form.delivery()).toBe('api');
    expect(submit).toHaveBeenCalledWith(valid, expect.anything());
  });

  it('não envia quando há erros de validação', async () => {
    const submit = vi.fn();
    const form = setup(submit);

    await expect(form.submit()).resolves.toBe(false);

    expect(submit).not.toHaveBeenCalled();
    expect(form.errors()).toHaveProperty('email');
    expect(form.status()).toBe('idle');
  });

  it('exibe mensagem de erro quando o envio falha', async () => {
    const submit = vi.fn().mockRejectedValue(new Error('Serviço indisponível'));
    const form = setup(submit);

    form.setValue('name', valid.name);
    form.setValue('email', valid.email);
    form.setValue('message', valid.message);

    await expect(form.submit()).resolves.toBe(false);

    expect(form.status()).toBe('error');
    expect(form.submitError()).toBe('Serviço indisponível');
  });
});

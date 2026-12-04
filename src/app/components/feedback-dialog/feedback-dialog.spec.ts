import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FeedbackDialogComponent } from './feedback-dialog';
import { FeedbackService } from '../../services/feedback';

const submitMock = vi.fn();

function setInputValue(
  element: HTMLInputElement | HTMLTextAreaElement,
  value: string,
): void {
  element.value = value;
  element.dispatchEvent(new Event('input', { bubbles: true }));
}

function fillValidForm(element: HTMLElement): void {
  setInputValue(
    element.querySelector<HTMLInputElement>('#feedback-name')!,
    'Ana Souza',
  );
  setInputValue(
    element.querySelector<HTMLInputElement>('#feedback-email')!,
    'ana@exemplo.com',
  );
  setInputValue(
    element.querySelector<HTMLTextAreaElement>('#feedback-message')!,
    'O aplicativo me ajuda muito no dia a dia.',
  );
}

function submitForm(element: HTMLElement): void {
  element
    .querySelector('form')!
    .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
}

describe('FeedbackDialogComponent', () => {
  beforeEach(() => {
    submitMock.mockReset();
    TestBed.configureTestingModule({
      providers: [
        {
          provide: FeedbackService,
          useValue: { isEnabled: true, submit: submitMock },
        },
      ],
    });
  });

  function render(open = true) {
    const fixture = TestBed.createComponent(FeedbackDialogComponent);
    fixture.componentRef.setInput('open', open);
    fixture.detectChanges();
    return fixture;
  }

  it('abre com os campos e o assunto feedbackEla+', () => {
    const fixture = render();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('#feedback-name')).toBeTruthy();
    expect(element.querySelector('#feedback-email')).toBeTruthy();
    expect(element.querySelector('#feedback-message')).toBeTruthy();
    expect(element.textContent).toContain('feedbackEla+');

    fixture.destroy();
  });

  it('mostra erros inline e não envia quando os campos estão vazios', () => {
    const fixture = render();
    const element: HTMLElement = fixture.nativeElement;

    submitForm(element);
    fixture.detectChanges();

    expect(element.textContent).toContain(
      'Informe seu nome (mínimo de 2 caracteres).',
    );
    expect(element.textContent).toContain(
      'Informe seu e-mail para que possamos responder.',
    );
    expect(element.textContent).toContain(
      'Escreva um pouco mais (mínimo de 10 caracteres).',
    );
    expect(submitMock).not.toHaveBeenCalled();

    fixture.destroy();
  });

  it('confirma o envio direto quando a API responde com sucesso', async () => {
    submitMock.mockResolvedValue('api');
    const fixture = render();
    const element: HTMLElement = fixture.nativeElement;

    fillValidForm(element);
    fixture.detectChanges();
    submitForm(element);

    await fixture.whenStable();
    fixture.detectChanges();

    expect(element.textContent).toContain('Feedback enviado!');

    fixture.destroy();
  });

  it('avisa que o e-mail foi preparado quando não há endpoint', async () => {
    submitMock.mockResolvedValue('email');
    const fixture = render();
    const element: HTMLElement = fixture.nativeElement;

    fillValidForm(element);
    fixture.detectChanges();
    submitForm(element);

    await fixture.whenStable();
    fixture.detectChanges();

    expect(element.textContent).toContain('E-mail preparado!');

    fixture.destroy();
  });

  it('mostra o erro de envio sem descartar os campos', async () => {
    submitMock.mockRejectedValueOnce(
      new Error('O serviço de feedback está temporariamente indisponível.'),
    );
    const fixture = render();
    const element: HTMLElement = fixture.nativeElement;

    fillValidForm(element);
    fixture.detectChanges();
    submitForm(element);

    await fixture.whenStable();
    fixture.detectChanges();

    const alert = element.querySelector('[role="alert"]');
    expect(alert?.textContent).toContain('temporariamente indisponível');
    expect(
      element.querySelector<HTMLInputElement>('#feedback-name')?.value,
    ).toBe('Ana Souza');

    fixture.destroy();
  });
});

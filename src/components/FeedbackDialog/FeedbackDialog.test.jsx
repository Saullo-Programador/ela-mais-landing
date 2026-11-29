import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import FeedbackDialog from './FeedbackDialog.jsx';

const { submitMock } = vi.hoisted(() => ({ submitMock: vi.fn() }));

vi.mock('../../services/feedback.js', () => ({
  submitFeedback: (...args) => submitMock(...args),
  isFeedbackEnabled: true,
  FEEDBACK_SUBJECT: 'feedbackEla+',
}));

function fillValidForm() {
  fireEvent.change(screen.getByLabelText('Seu nome'), { target: { value: 'Ana Souza' } });
  fireEvent.change(screen.getByLabelText('Seu e-mail'), { target: { value: 'ana@exemplo.com' } });
  fireEvent.change(screen.getByLabelText('Sua mensagem'), {
    target: { value: 'O aplicativo me ajuda muito no dia a dia.' },
  });
}

describe('FeedbackDialog', () => {
  beforeEach(() => {
    submitMock.mockReset();
  });

  it('abre com os campos e o assunto feedbackEla+', () => {
    render(<FeedbackDialog open onClose={vi.fn()} />);

    expect(screen.getByLabelText('Seu nome')).toBeInTheDocument();
    expect(screen.getByLabelText('Seu e-mail')).toBeInTheDocument();
    expect(screen.getByLabelText('Sua mensagem')).toBeInTheDocument();
    expect(screen.getByText('feedbackEla+')).toBeInTheDocument();
  });

  it('mostra erros inline e não envia quando os campos estão vazios', async () => {
    render(<FeedbackDialog open onClose={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: 'Enviar feedback' }));

    expect(await screen.findByText('Informe seu nome (mínimo de 2 caracteres).')).toBeInTheDocument();
    expect(screen.getByText('Informe seu e-mail para que possamos responder.')).toBeInTheDocument();
    expect(screen.getByText('Escreva um pouco mais (mínimo de 10 caracteres).')).toBeInTheDocument();
    expect(submitMock).not.toHaveBeenCalled();
  });

  it('confirma o envio direto quando a API responde com sucesso', async () => {
    submitMock.mockResolvedValue('api');
    render(<FeedbackDialog open onClose={vi.fn()} />);

    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: 'Enviar feedback' }));

    expect(await screen.findByText('Feedback enviado!')).toBeInTheDocument();
  });

  it('avisa que o e-mail foi preparado quando não há endpoint', async () => {
    submitMock.mockResolvedValue('email');
    render(<FeedbackDialog open onClose={vi.fn()} />);

    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: 'Enviar feedback' }));

    expect(await screen.findByText('E-mail preparado!')).toBeInTheDocument();
  });

  it('mostra o erro de envio sem descartar os campos', async () => {
    submitMock.mockRejectedValueOnce(
      new Error('O serviço de feedback está temporariamente indisponível.'),
    );
    render(<FeedbackDialog open onClose={vi.fn()} />);

    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: 'Enviar feedback' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('temporariamente indisponível');
    expect(screen.getByLabelText('Seu nome')).toHaveValue('Ana Souza');
  });
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // A Vercel recusa variáveis Secret com prefixo público (VITE_). FEEDBACK_ENDPOINT
  // também é exposto ao navegador pelo Vite — a URL do formulário é pública.
  // VITE_FEEDBACK_ENDPOINT continua valendo para configurações antigas.
  envPrefix: ['VITE_', 'FEEDBACK_ENDPOINT'],
});

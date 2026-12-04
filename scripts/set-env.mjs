import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const endpoint = (process.env.FEEDBACK_ENDPOINT || process.env.VITE_FEEDBACK_ENDPOINT || '').trim();
const production = process.env.NODE_ENV === 'production';
const target = resolve(root, 'src/environments/environment.ts');

const contents = `// Arquivo gerado por scripts/set-env.mjs. Não edite manualmente.
export const environment = {
  production: ${production},
  feedbackEndpoint: ${JSON.stringify(endpoint)},
};
`;

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, contents, 'utf8');

if (endpoint) {
  console.log('FEEDBACK_ENDPOINT configurado para o build.');
} else {
  console.log('FEEDBACK_ENDPOINT vazio: o formulário abrirá o e-mail do visitante.');
}

# Ela+ — Landing Page

Landing page responsiva em **Angular 22**, com identidade visual em tons de rosa,
vinho e off-white. A interface preserva o conteúdo e o comportamento da versão
anterior, agora com componentes standalone, signals e build pelo Angular CLI.

## Requisitos

- Node.js `^22.22.3`, `^24.15.0` ou `>=26.0.0`
- npm

## Scripts

```bash
npm install         # instalar dependências
npm start           # servidor de desenvolvimento (http://localhost:4200)
npm run dev         # alias para npm start
npm run build       # build de produção
npm test            # testes unitários (Vitest + jsdom)
npm run test:watch  # testes em modo watch
npm run test:coverage
npm run lint        # ESLint para TypeScript e templates Angular
npm run check       # lint + testes + build
npm run ci          # lint + testes com cobertura + auditoria + build
```

O build de produção é gravado em `dist/ela-mais-landing/browser/`. Para servir o
resultado localmente, use qualquer servidor estático, por exemplo:

```bash
npx http-server dist/ela-mais-landing/browser
```

## Estrutura

```text
src/
├── app/
│   ├── app.ts                 # composição da página e estado do modal
│   ├── app.html               # shell, seções, skip link e diálogo
│   ├── app.config.ts          # configuração da aplicação
│   ├── components/            # Button, Logo, Header, Footer, cards, modal...
│   ├── data/site.ts           # conteúdo, features, fases, FAQs e links
│   ├── features/              # Hero, FeatureStrip, PhaseExplorer, CTA...
│   └── services/              # envio e validação do feedback
├── assets/                    # imagens otimizadas usadas pela interface
├── environments/environment.ts # gerado no build por scripts/set-env.mjs
├── styles/                    # tokens de design e reset/base global
├── styles.css                 # importa os estilos globais de componentes/seções
├── index.html                 # documento raiz (metadados e fontes)
├── main.ts                    # bootstrap da aplicação
└── test-setup.ts              # polyfill do <dialog> para jsdom
public/                        # favicon, headers Netlify/Cloudflare
scripts/set-env.mjs            # injeta FEEDBACK_ENDPOINT no ambiente compilado
angular.json                   # build, serve e testes do Angular CLI
eslint.config.js               # ESLint plano com angular-eslint
```

Os componentes são standalone e usam `input()`, `output()`, `signal()`,
`computed()` e `effect()`. O projeto é **zoneless** (sem `zone.js`). Cada
componente/seção mantém seu CSS em arquivo próprio, mas todos são importados por
`src/styles.css` como CSS global — isso preserva os seletores e o visual da versão
anterior sem depender de encapsulamento de view.

Conteúdo textual, fases do ciclo e links ficam em `src/app/data/site.ts`. Os ícones
são SVGs locais em `src/app/components/icon/`, sem dependência de bibliotecas de
ícones e sem estilos inline.

## Acessibilidade e segurança

- Navegação com `aria-current`, menu com `aria-expanded`/`aria-controls`, fechamento
  por `Esc`/clique fora e link "pular para o conteúdo".
- Mockup do celular com região interativa descrita; ícones decorativos com
  `aria-hidden`. Contraste de textos pequenos ajustado para WCAG AA.
- Respeito a `prefers-reduced-motion` e estados `:focus-visible`.
- Links externos com `rel="noopener noreferrer"`.
- O modal de feedback usa `<dialog>` nativo (Esc, foco preso e retorno ao botão que
  abriu), `aria-invalid`/`role="alert"` nos erros e estados de envio anunciados.
- Interpolação do Angular escapa o conteúdo digitado; não há `innerHTML` com dados
  do visitante. O único HTML confiável é o conjunto estático de ícones.
- Sem cookies ou armazenamento: o feedback vai direto para o serviço de formulário
  configurado; sem configuração, o visitante confirma o envio no próprio e-mail.
- Headers defensivos e CSP: `public/_headers` para Netlify/Cloudflare Pages e
  `vercel.json` para Vercel. Mantenha os dois sincronizados se mudar o CSP.
- O build desativa o CSS crítico inline (`inlineCritical: false`) e a inlining de
  fontes para manter `script-src 'self'` e `style-src 'self'` funcionando sem
  `'unsafe-inline'`.
- A fonte Agrave Pro é carregada do Google Fonts; se quiser eliminar esse terceiro,
  hospede a fonte localmente e remova os `<link>` de `src/index.html` e as regras de
  CSP correspondentes.

## Feedback

Os botões "Enviar feedback" (CTA final e rodapé) abrem o mesmo modal, com campos de
nome, e-mail e mensagem. O assunto já vem preenchido como **feedbackEla+**.

### Envio direto do site (recomendado)

Não é preciso criar backend: use um serviço de formulário.

1. Crie um formulário gratuito no [Formspree](https://formspree.io) e copie a URL
   gerada (`https://formspree.io/f/SEU_FORM_ID`). Confirme o e-mail da conta quando
   o serviço pedir.
2. Copie `.env.example` para `.env` e preencha:

   ```env
   FEEDBACK_ENDPOINT=https://formspree.io/f/SEU_FORM_ID
   ```

3. Rode `npm start` (ou faça um novo deploy). O script `set-env.mjs` gera
   `src/environments/environment.ts` em tempo de build; o valor fica embutido no
   JavaScript, então **nunca coloque tokens ou segredos** nele.
4. O serviço recebe um POST `application/json`:

   ```json
   {
     "name": "Nome informado",
     "email": "voce@exemplo.com",
     "message": "Texto do feedback",
     "source": "ela-mais-landing",
     "_subject": "feedbackEla+",
     "subject": "feedbackEla+"
   }
   ```

   `_subject` é o campo usado por Formspree/FormSubmit; `subject` atende Web3Forms
   e serviços genéricos. Qualquer resposta `2xx` é sucesso.

Também funcionam `https://formsubmit.co/ajax/SEU_EMAIL` (sem cadastro, exige
confirmação na primeira vez) e `https://api.web3forms.com/submit` (precisa de
`access_key`). Essas três origens já estão no `connect-src` de `public/_headers` e
`vercel.json`; se usar outro serviço, adicione a origem dele nos dois arquivos.

### Sem configuração

O formulário continua aparecendo. Ao enviar, o site abre o aplicativo de e-mail com
assunto `feedbackEla+`, nome, e-mail e mensagem já preenchidos — o visitante só
confirma o envio. O endereço vem de `links.feedbackEmail` em
`src/app/data/site.ts`.

Validação: nome com 2 a 80 caracteres, e-mail válido e mensagem de 10 a 1000
caracteres. A requisição tem timeout de 10 segundos e pode ser cancelada ao fechar
o modal.

## Personalização

- Textos, features e links: `src/app/data/site.ts`
- Endpoint do feedback: arquivo `.env` (variável `FEEDBACK_ENDPOINT`)
- Cores e tipografia: `src/styles/tokens.css`
- Conteúdo das seções: `src/app/features/*/`
- Cabeçalho, rodapé, botões e ícones: `src/app/components/`
- Metadados e fontes: `src/index.html`
- Favicon: `public/favicon.svg`

O mockup do celular é ilustrativo e foi construído em CSS/Angular; substitua-o por
capturas reais quando estiverem disponíveis. O logo em `src/assets/` é uma versão
otimizada (128 px) do arquivo original; as versões em alta resolução continuam no
histórico do Git caso sejam necessárias.

O botão principal aponta para o repositório do projeto. Troque `links.project` em
`src/app/data/site.ts` pelo endereço da loja quando o app for publicado.

## CI/CD e branches

Modelo adotado (padrão de equipe):

- `main`: **produção**. A Vercel tem esta branch marcada como Production e publica
  automaticamente a cada push. O recomendado é chegar lá por PR; push direto
  também funciona e dispara a publicação.
- `develop`: integração do trabalho diário. Feature branches (`feature/**`,
  `fix/**`) saem dela e voltam por PR.
- `.github/workflows/ci-cd.yml` roda em pushes e PRs. O job `release-check` só
  aparece em push na `main` e só passa quando **todos** os jobs anteriores passam.

Etapas do pipeline:

1. **Qualidade**: `npm ci`, ESLint, testes com cobertura e build de produção. O
   `dist/` validado também é salvo como artefato para inspeção.
2. **Segurança**: `npm audit --audit-level=high`, varredura de segredos no
   histórico (Gitleaks) e análise estática CodeQL (JavaScript/TypeScript).
3. **Deploy**: feito pela própria Vercel (Git integration), usando `vercel.json`
   (framework Angular, saída em `dist/ela-mais-landing/browser` e headers de
   segurança). Não há CLI nem tokens de deploy no GitHub Actions — evite configurar
   os dois ao mesmo tempo.

A Vercel não lê `public/_headers`; os mesmos headers de segurança estão em
`vercel.json`. Se alterar o CSP, atualize **os dois** arquivos.

Configuração das variáveis:

| Onde | Nome | Valor |
| --- | --- | --- |
| GitHub → Variables | `FEEDBACK_ENDPOINT` | URL do Formspree usada no build de validação |
| Vercel → Environment Variables (Production) | `FEEDBACK_ENDPOINT` | A mesma URL, usada no build que vai ao ar |

O nome antigo `VITE_FEEDBACK_ENDPOINT` continua funcionando como fallback, mas use
`FEEDBACK_ENDPOINT` nos lugares novos. O valor é lido por `scripts/set-env.mjs` e
gravado em `src/environments/environment.ts` antes do build; sem isso o formulário
cairia no fallback de e-mail.

O `.env` local é ignorado pelo Git; por isso a URL precisa existir nesses dois
lugares para o envio direto funcionar tanto no CI quanto na produção.

Como o nome não tem prefixo público, a Vercel aceita criar `FEEDBACK_ENDPOINT` como
**Config** ou **Secret**. Mesmo assim, **o valor continua público no bundle**: ele
precisa ser embutido no JavaScript para o navegador fazer a requisição. Não coloque
tokens ou chaves privadas nele. Marque o ambiente **Production** e faça um
**Redeploy** — variáveis são lidas no build, então mudanças não afetam deploys
antigos.

Recomenda-se proteger `main` em Settings → Branches: exigir PR, exigir os checks
do CI/CD (inclusive `Release check — main`), pelo menos 1 aprovação e bloquear
pushes diretos. Se o seu plano Vercel oferecer *Deployment Checks*, use esse
check como condição para promover o deploy.

Localmente, `npm run ci` reproduz lint + testes com cobertura + auditoria + build.
O Dependabot atualiza dependências e actions semanalmente via PR.

Para verificar a segurança do site publicado, siga o passo a passo em
[`docs/SECURITY-CHECKLIST.md`](docs/SECURITY-CHECKLIST.md).

# Ela+ — Landing Page

Landing page responsiva em React + Vite, com identidade visual em tons de rosa, vinho e off-white.

## Requisitos

- Node.js 18 ou superior
- npm

## Scripts

```bash
npm install       # instalar dependências
npm run dev       # servidor de desenvolvimento
npm run build     # build de produção (gera dist/)
npm run preview   # serve o build localmente
npm run lint      # análise estática (ESLint)
npm run check     # lint + build
```

## Estrutura

```text
src/
├── app/                  # composição da página (App.jsx + estilos do shell)
├── assets/               # imagens otimizadas usadas pela interface
├── components/           # UI reutilizável (Button, Logo, Header, Footer, ...)
├── data/                 # conteúdo e links (features, steps, navegação)
├── features/             # seções da landing (Hero, FeatureStrip, ...)
├── hooks/                # lógica reutilizável (useActiveSection, useFeedbackForm)
├── services/             # integrações externas (envio de feedback)
├── styles/               # tokens de design e reset/base global
└── utils/                # helpers puros (cx)
.github/workflows/        # CI/CD: qualidade, segurança e deploy
vitest.config.js          # configuração dos testes (jsdom + cobertura)
```

Cada componente/seção mantém seu CSS junto do JSX. `styles/tokens.css` concentra as
cores e fontes; `styles/global.css` contém apenas reset, base e utilitários de layout.
O conteúdo textual e os links ficam em `data/site.js`, evitando duplicação entre
seções.

`vite.config.js` habilita o plugin oficial do React (Fast Refresh). O ESLint usa
configuração plana em `eslint.config.js`.

## Acessibilidade e segurança

- Navegação com `aria-current`, menu com `aria-expanded`/`aria-controls`, fechamento
  por `Esc`/clique fora e link "pular para o conteúdo".
- Mockup do celular exposto como imagem com descrição; ícones decorativos com
  `aria-hidden`. Contraste de textos pequenos ajustado para WCAG AA.
- Respeito a `prefers-reduced-motion` e estados `:focus-visible`.
- Links externos com `rel="noopener noreferrer"`.
- O modal de feedback usa `<dialog>` nativo (Esc, foco preso e retorno ao botão que abriu),
  `aria-invalid`/`role="alert"` nos erros e estados de envio anunciados.
- Sem cookies ou armazenamento: o feedback vai direto para o serviço de formulário
  configurado; sem configuração, o visitante confirma o envio no próprio e-mail.
- Headers defensivos e CSP: `public/_headers` para Netlify/Cloudflare Pages e
  `vercel.json` para Vercel. Mantenha os dois sincronizados se mudar o CSP.
- Fonte Agrave Pro é carregada do Google Fonts; se quiser eliminar esse terceiro,
  hospede a fonte localmente e remova os `<link>` de `index.html` e a regra de CSP.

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
   VITE_FEEDBACK_ENDPOINT=https://formspree.io/f/SEU_FORM_ID
   ```

3. Reinicie `npm run dev` (ou faça um novo deploy). O `VITE_` expõe a URL no bundle,
   por isso **nunca coloque tokens ou segredos** nela.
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
confirma o envio. O endereço vem de `links.feedbackEmail` em `src/data/site.js`.

Validação: nome com 2 a 80 caracteres, e-mail válido e mensagem de 10 a 1000
caracteres. A requisição tem timeout de 10 segundos e pode ser cancelada ao fechar
o modal.

## Personalização

- Textos, features e links: `src/data/site.js`
- Endpoint do feedback: arquivo `.env` (variável `VITE_FEEDBACK_ENDPOINT`)
- Cores e tipografia: `src/styles/tokens.css`
- Conteúdo das seções: `src/features/*/`
- Cabeçalho, rodapé e botões: `src/components/`
- Metadados e fontes: `index.html`
- Favicon: `public/favicon.svg`

O mockup do celular é ilustrativo e foi construído em CSS/React; substitua-o por
capturas reais quando estiverem disponíveis. O logo em `src/assets/` é uma versão
otimizada (128 px) do arquivo original; as versões em alta resolução continuam no
histórico do Git caso sejam necessárias.

O botão principal aponta para o repositório do projeto. Troque `links.project` em
`src/data/site.js` pelo endereço da loja quando o app for publicado.

## CI/CD e branches

Modelo adotado (padrão de equipe):

- `main`: **produção**. Ninguém commita diretamente; só recebe merge via PR e é a
  única branch que dispara deploy.
- `develop`: integração do trabalho diário. Feature branches (`feature/**`,
  `fix/**`) saem dela e voltam por PR.
- `.github/workflows/ci-cd.yml` roda em pushes e PRs. O job de deploy depende da
  aprovação de **todos** os jobs anteriores.

Etapas do pipeline:

1. **Qualidade**: `npm ci`, ESLint, Vitest com cobertura e build de produção. O
   `dist/` validado também é salvo como artefato para inspeção.
2. **Segurança**: `npm audit --audit-level=high`, varredura de segredos no
   histórico (Gitleaks) e análise estática CodeQL (JavaScript/TypeScript).
3. **Deploy**: somente em `push` na `main`, a CLI da Vercel faz `pull` das variáveis
   do projeto, `build --prod` e `deploy --prebuilt --prod`. O build usa
   `vercel.json` (framework Vite, `dist/` e headers de segurança) e recebe
   `VITE_FEEDBACK_ENDPOINT` do GitHub.

A Vercel não lê `public/_headers`; os mesmos headers de segurança estão em
`vercel.json`. Se alterar o CSP, atualize **os dois** arquivos. Não conecte o repo
também à integração Git da Vercel, senão haverá dois deploys por push: use o
GitHub Actions como única fonte de deploy (ou desative "Automatic Deployments" na
Vercel).

Configuração no GitHub (Settings → Secrets and variables → Actions):

| Nome | Tipo | Valor |
| --- | --- | --- |
| `VERCEL_TOKEN` | Secret | Token de acesso da Vercel |
| `VERCEL_ORG_ID` | Secret | ID da equipe/conta (em `team_xxx`/`user_xxx`) |
| `VERCEL_PROJECT_ID` | Secret | ID do projeto criado na Vercel (`prj_xxx`) |
| `VITE_FEEDBACK_ENDPOINT` | Variable | URL do Formspree/serviço de formulário |

Recomenda-se proteger `main` em Settings → Branches: exigir PR, exigir os checks
do CI/CD, pelo menos 1 aprovação e bloquear pushes diretos.

Localmente, `npm run ci` reproduz lint + testes com cobertura + auditoria + build.
O Dependabot atualiza dependências e actions semanalmente via PR.

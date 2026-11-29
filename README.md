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
├── hooks/                # lógica reutilizável (useActiveSection)
├── styles/               # tokens de design e reset/base global
└── utils/                # helpers puros (cx)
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
- Sem formulários, cookies, armazenamento ou coleta de dados: a página é estática.
- `public/_headers` traz CSP e headers defensivos para hosts compatíveis
  (Netlify/Cloudflare Pages). Em outros provedores, replique os headers no painel.
- Fonte Agrave Pro é carregada do Google Fonts; se quiser eliminar esse terceiro,
  hospede a fonte localmente e remova os `<link>` de `index.html` e a regra de CSP.

## Personalização

- Textos, features e links: `src/data/site.js`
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

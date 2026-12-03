# Checklist de segurança — landing Ela+

Use **apenas na sua própria URL da Vercel** (produção ou preview). Não execute
essas verificações em sites de terceiros.

Escopo do projeto: site estático (Angular 22), sem backend próprio, formulário
enviado diretamente para o Formspree. A superfície de ataque é pequena; os maiores
riscos são dependências, segredos mal configurados, headers ausentes e abuso do
formulário.

## 1. Inventário (10 min)

- [ ] Anote a URL de produção (`https://<projeto>.vercel.app`) e as URLs de preview.
- [ ] Liste o que é público por design: HTML/CSS/JS, URL do Formspree, assunto
      `feedbackEla+`.
- [ ] Liste o que é configuração: `FEEDBACK_ENDPOINT`, branch de produção `main`,
      secrets do GitHub/Vercel.
- [ ] Confirme que não existe API/backend próprio exposto.

## 2. Verificações automáticas no repositório

```powershell
npm run ci                 # lint + testes com cobertura + auditoria + build
npm audit --audit-level=high
```

- [ ] `npm run ci` passa sem erros.
- [ ] `npm audit` sem vulnerabilidades altas/críticas.
- [ ] Dependabot (`.github/dependabot.yml`) abre PRs semanais e eles são revisados.
- [ ] Gitleaks e CodeQL passam no GitHub Actions (já configurados em
      `.github/workflows/ci-cd.yml`). Para rodar o Gitleaks localmente:

```powershell
docker run --rm -v "$($PWD):/repo" zricethezav/gitleaks:latest detect --source /repo -v
```

## 3. Ferramentas automáticas na URL publicada

Substitua `SEU-PROJETO.vercel.app` pela sua URL.

```powershell
# Boas práticas, performance, acessibilidade e SEO
npx lighthouse https://SEU-PROJETO.vercel.app --only-categories=best-practices,performance,accessibility,seo --output=html --output-path=./lighthouse.html

# Varredura passiva do OWASP ZAP (requer Docker)
docker run --rm -t owasp/zap2docker-stable zap-baseline.py -t https://SEU-PROJETO.vercel.app
```

Sites úteis (só leem a resposta pública):

- <https://securityheaders.com/> — nota dos headers de segurança.
- <https://observatory.mozilla.org/> — CSP, cookies, HTTPS.
- <https://www.ssllabs.com/ssltest/> — configuração TLS da Vercel.

## 4. Inspeção manual no navegador

1. Abra o site em **aba anônima** e aperte `F12`.
2. **Console**: não pode haver erros, conteúdo misto (HTTP dentro de HTTPS) nem
   avisos de CSP bloqueando seus próprios scripts/estilos.
3. **Network → Doc**: clique na requisição principal e confira os **Response
   Headers**: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`,
   `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.
4. **Application → Storage**: não deve haver tokens, e-mail ou dados pessoais em
   `localStorage`/`sessionStorage`/cookies.
5. **Sources**: busque no bundle por `token`, `api_key`, `password`, `secret`.
   A URL do Formspree aparecendo é **esperado**; credenciais não.
6. Abra em outro navegador/celular e confirme que links externos abrem com
   `rel="noopener noreferrer"` (o componente `Button` já faz isso).
7. Teste uma rota inexistente (`/nao-existe`): deve mostrar o 404 da Vercel ou o
   fallback do site, sem erro.

Equivalente rápido no terminal:

```powershell
curl.exe -I https://SEU-PROJETO.vercel.app
```

Compare os headers retornados com `vercel.json`. Se alterar o CSP, atualize
também `public/_headers` (usado por Netlify/Cloudflare).

## 5. Testes funcionais do formulário

- [ ] Envio válido chega ao Formspree (verifique a caixa de entrada).
- [ ] Sem `FEEDBACK_ENDPOINT` (build local sem `.env`), o botão prepara um e-mail
      com assunto `feedbackEla+` em vez de falhar.
- [ ] Digite `<script>alert(1)</script>` e `"><img src=x onerror=alert(1)>` nos
      campos: o texto deve aparecer **como texto**, nunca executar. O Angular
      escapa a interpolação; só há HTML confiável nos ícones estáticos do bundle.
      Se o script executar, revise usos de `innerHTML`/`bypassSecurityTrustHtml`.
- [ ] E-mail inválido, nome curto e mensagem com mais de 1000 caracteres são
      rejeitados antes do envio.
- [ ] O endpoint pode ser chamado por qualquer pessoa, não só pelo site. Por isso,
      configure no painel do Formspree: honeypot/captcha (se disponível), filtro
      de spam e limite de envios. Nunca confie apenas na validação do navegador.

## 6. Vercel e GitHub

- [ ] `FEEDBACK_ENDPOINT` cadastrado com a URL correta em **Production** (e em
      **Preview** se quiser testar), e a mesma variável como *Variable* no GitHub.
- [ ] Nenhuma chave privada em `FEEDBACK_ENDPOINT`/`VITE_FEEDBACK_ENDPOINT`: o
      valor é embutido no JavaScript pelo build.
- [ ] Após mudar variáveis, fazer **Redeploy** (o valor é lido no build).
- [ ] Proteger `main`: exigir PR, exigir os checks do CI (inclusive
      `Release check — main`), 1 aprovação e bloquear push direto.
- [ ] Preview deployments são públicos: não coloque dados reais neles.
- [ ] Revisar os logs de build/runtime da Vercel periodicamente.

## 7. Como registrar e priorizar

Para cada achado, anote: data, URL, ferramenta, passo para reproduzir, impacto e
correção. Classifique em Crítico / Alto / Médio / Baixo. Corrija → rode
`npm run ci` → faça novo deploy → repita o teste que encontrou o problema.

Frequência sugerida:

- **Todo PR:** CI (lint, testes, auditoria, Gitleaks, CodeQL).
- **Semanal:** Dependabot + ZAP baseline na URL publicada.
- **Trimestral:** revisar este checklist, variáveis, acessos e permissões.

## Achados normais (não são brechas)

- URL do Formspree visível no bundle — a requisição sai do navegador, então ela
  precisa ser pública.
- Atributo `ng-version` no `<app-root>` — metadado normal do Angular, sem dados
  sensíveis.
- Aviso da Vercel sobre variável pública — o `FEEDBACK_ENDPOINT` continua público
  por design.
- Página em branco apenas em deploy antigo após trocar variável — faça Redeploy.

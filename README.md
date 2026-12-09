# Salão Inteligente IA — Fernando Soluções Inteligentes

SaaS de gestão para salões, barbearias e clínicas de estética. Aplicativo 100% estático (HTML + CSS + JS), sem build, sem custo de hospedagem.

> **Estado atual:** demonstração. Os dados ficam só no navegador (`localStorage`). Produção (Supabase, WhatsApp oficial, pagamentos) está descrita em `SEGURANCA.md`.

## Verificar se está funcionando
Depois de publicar, abra: **`https://SEU-SITE/verificar.html`**
A página roda 40+ testes no seu navegador (arquivos, módulos, todas as telas, escape contra XSS, ausência de arquivos internos) e mostra **TUDO FUNCIONANDO** ou lista o que falhou.

Localmente: `node scripts/check.mjs` (análise estática) e `cd public && python3 -m http.server 8080`.

## Link automático no GitHub Pages (grátis)
1. Crie o repositório no GitHub (público, branch `main`) e envie **todo o conteúdo** deste zip.
2. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. A aba **Actions** roda sozinha: valida → publica → confirma que está no ar (verde = ativo).
4. Seus links (troque USUARIO e REPOSITORIO):
   - Sistema: `https://USUARIO.github.io/REPOSITORIO/`
   - **Confirmar tudo funcionando:** `https://USUARIO.github.io/REPOSITORIO/verificar.html`

Sem Actions? Em Settings → Pages escolha **Deploy from a branch → main / (root)**: o `index.html` da raiz redireciona para `public/` (verificação em `/public/verificar.html`).

## Rodar sem internet / sem servidor
Dê duplo clique em **`salao-ia-standalone.html`** (arquivo único, tudo embutido). Entre com `fernando@fernandosolucoes.demo` / `demo123`.

## Publicar grátis — GitHub + Cloudflare Pages
1. Crie um repositório no GitHub e envie o conteúdo desta pasta (a raiz deve conter `public/`, `supabase/`, `scripts/`).
2. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git** → escolha o repositório.
3. Configuração: **Framework preset:** None · **Build command:** *(vazio)* · **Build output directory:** `public`
4. Deploy. O arquivo `public/_headers` aplica os cabeçalhos de segurança automaticamente.

Alternativa sem Git: Pages → **Upload assets** → envie a pasta `public/`.

GitHub Pages também funciona (Settings → Pages → publicar `public/`), mas o plano grátis não aplica `_headers`; a CSP da `index.html` (meta) continua protegendo.

## Acessos de demonstração
Senha de todos: `demo123`. Revendedor: `fernando@fernandosolucoes.demo` · Gerente: `renata@studioaurora.demo` · Recepção: `paula@…` · Profissional: `camila@…` · Financeiro: `diego@…` (todos `@studioaurora.demo`, exceto o revendedor).
A entrada automática como revendedor foi **desativada** (`public/assets/js/config.js` → `demoAutoLogin`). Use a tela de acesso.

## Estrutura
```
salao-ia-standalone.html  versão de arquivo único (abre com duplo clique)
index.html         redireciona para public/ (fallback do GitHub Pages)
public/            tudo que vai ao ar (saída do Cloudflare Pages)
  index.html       casca do app (CSP, sem CDN)
  verificar.html   página de testes
  _headers         cabeçalhos de segurança (Cloudflare)
  assets/vendor/   fontes e ícones locais (sem Google/jsDelivr)
supabase/schema.sql  banco de produção com RLS e proteções
scripts/check.mjs    verificação estática (roda no GitHub Actions)
SEGURANCA.md         relatório de segurança e erros corrigidos
```
Tudo é gratuito: GitHub, Cloudflare Pages, Supabase (plano free) e as fontes/ícones são livres (OFL/MIT).

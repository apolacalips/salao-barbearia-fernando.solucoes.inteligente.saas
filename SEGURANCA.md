# Relatório de segurança e correções

## Corrigido neste pacote
| # | Gravidade | Problema | Correção |
|---|---|---|---|
| 1 | Alta | **XSS armazenado** na Luna IA: `ai.name` entrava no HTML sem escape (comprovado com payload `<img onerror>`) | `txt(ai.name)` em `modules.js` |
| 2 | Alta | **Arquivos internos seriam publicados** (`CLAUDE.md` 58 KB, `.chat-history.json.bak`, `.timeline.json`, `.criefy/`, `AGENTS.md`) com histórico de prompts | Fora de `public/`; `.gitignore`; teste automático |
| 3 | Alta | **Escalonamento de privilégio no Supabase**: `profiles_update_self` deixava qualquer usuário trocar o próprio `role`/`tenant_id` (virar superadmin) | Trigger `protect_profile_columns` |
| 4 | Média | Gerente podia alterar `plan`/`status`/`slug` do próprio salão (fraude de cobrança) | Trigger `protect_tenant_columns` |
| 5 | Média | Login automático como **revendedor superadmin** em qualquer visita | Desativado por padrão (`config.js`) |
| 6 | Média | Ícones via `jsdelivr …@latest` e fontes do Google sem SRI (cadeia de suprimentos, privacidade/LGPD) | Tudo local em `assets/vendor/` |
| 7 | Média | 127 atributos HTML montados sem escape (`data-id`, datas, chaves) | `Q.esc()` em todos |
| 8 | Média | Sem CSP nem cabeçalhos | CSP restrita (meta + `_headers`), `nosniff`, `frame-ancestors 'none'`, Permissions-Policy |
| 9 | Baixa | `onclick` inline (impedia CSP estrita) | `data-print` + listener |
| 10 | Baixa | Upload de logo aceitava qualquer data-URL | Valida PNG/JPG/WEBP/GIF |
| 11 | Baixa | `mergeDeep` aceitava `__proto__`/`constructor` vindos de JSON importado | Chaves bloqueadas |
| 12 | Baixa | Funções `SECURITY DEFINER` executáveis por anônimos | `revoke … from anon` |

## Limitações que continuam (por ser demonstração)
- Login, senha (`hashSimple`, FNV não criptográfico) e perfis são **só no navegador**: qualquer pessoa pode editar o `localStorage`. **Não coloque dados reais** até migrar para Supabase Auth.
- Agendamento público e WhatsApp: links `wa.me` manuais, sem disparo automático.
- Antes de produção: aplicar `supabase/schema.sql`, usar Supabase Auth, mover cobrança e IA para Edge Functions, chaves só em variáveis do provedor, backup, política de privacidade (LGPD).
- Se adicionar Supabase, inclua o domínio dele em `connect-src` (CSP) em `index.html` e `_headers`.

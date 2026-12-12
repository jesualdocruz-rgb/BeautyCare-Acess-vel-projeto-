# BeautyCare Acessível

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.

## Autenticação local

O backend mantém o OAuth Manus existente e também oferece cadastro/login por e-mail e senha. Senhas são armazenadas com Argon2id; access e refresh tokens são JWTs em cookies `httpOnly`. O refresh token é salvo apenas como hash na tabela `auth_sessions` e pode ser revogado no logout.

Configure `DATABASE_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` e `FRONTEND_ORIGIN` usando valores reais. Gere os segredos com `openssl rand -base64 64` e mantenha os dois segredos JWT diferentes. Para um frontend hospedado em outro domínio, use HTTPS; o backend ajusta automaticamente `SameSite=None` para origens não locais.

Antes do primeiro uso:

```bash
cp .env.example .env
# edite .env com os valores do seu ambiente
pnpm db:migrate
pnpm dev
```

Endpoints disponíveis: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/refresh` e `POST /api/auth/logout`. Login possui limites por IP e por e-mail; cadastro possui limite por IP. Rotas tRPC que usam `protectedProcedure` aceitam tanto OAuth quanto login local.

Se o frontend for publicado no GitHub Pages e o backend em Railway/Render, defina `VITE_API_URL` no ambiente de build do frontend apontando para a URL HTTPS do backend. Em `FRONTEND_ORIGIN`, use somente a origem (esquema + domínio), sem o caminho do repositório, por exemplo `https://jesualdocruz-rgb.github.io`; o navegador não envia `/BeautyCare-Acess-vel-projeto-` no cabeçalho `Origin`.

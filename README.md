# Recados

CRUD de recados entre pessoas, estilo bloco de anotações de escritório. Fiz pra estudar NestJS no backend e acabei montando um frontend em React pra consumir a API.

A ideia é simples: pessoas se cadastram, fazem login e deixam recados umas pras outras. Quem recebe pode marcar como lido.

## Como o projeto tá organizado

```
crud/
├── backend/    API em NestJS + TypeORM + Postgres
└── frontend/   React + Vite + Tailwind
```

Não é monorepo de verdade (sem workspace, sem lerna, nada disso) — são dois projetos que vivem na mesma pasta. Cada um tem seu `package.json`.

## Backend

- **NestJS 11** com TypeORM e Postgres
- Autenticação com JWT (access + refresh token), senha com bcrypt
- Validação nos DTOs com class-validator — a API rejeita campos que não existem no DTO (`forbidNonWhitelisted`), então cuidado ao enviar payload com campo sobrando
- Documentação Swagger em `/api-doc`

### Rodando

Precisa de um Postgres rodando. Crie um `.env` na pasta `backend/` com base nessas variáveis:

```env
DATABASE_TYPE=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=sua_senha
DATABASE_NAME=recados

JWT_SECRET=um_segredo_qualquer
JWT_TOKEN_AUDIENCE=http://localhost:3000
JWT_TOKEN_ISSUER=http://localhost:3000
JWT_TTL=3600
JWT_REFRESH_TTL=86400
```

Depois:

```bash
cd backend
npm install
npm run start:dev
```

A API sobe em `http://localhost:3000`. O TypeORM está com `synchronize` ligado, então as tabelas são criadas sozinhas (não use assim em produção, obviamente).

### Principais rotas

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/pessoas` | Cadastro |
| POST | `/auth` | Login (retorna access + refresh token) |
| POST | `/auth/refresh` | Renova o token |
| GET | `/recados` | Lista recados (paginado com `limit` e `offset`) |
| POST | `/recados` | Cria recado |
| PATCH | `/recados/:id` | Edita texto / marca como lido |
| DELETE | `/recados/:id` | Apaga recado |

A lista completa com os DTOs está no Swagger. Tem também um `client.rest` na pasta do backend com requisições prontas pra quem usa a extensão REST Client do VS Code.

## Frontend

- **React 19** + Vite + TypeScript
- Tailwind 4 e componentes shadcn/ui
- TanStack Query pra cache e estado de servidor, React Hook Form + Zod nos formulários

O visual segue a ideia de um bloco de recado de papel: fundo rosa-papel, fonte manuscrita (Caveat) pro conteúdo dos recados e um carimbo de LIDO / NÃO LIDO em cada ficha.

### Rodando

```bash
cd frontend
npm install
npm run dev
```

Abre em `http://localhost:5173`. O backend não tem CORS habilitado, então o Vite faz proxy: toda chamada pra `/api` é reescrita pra `localhost:3000` (configurado no `vite.config.ts`). Ou seja, o backend precisa estar de pé antes.

## Detalhes que valem saber

- O `GET /recados` não tem ORDER BY, então recado recém-criado aparece no final da lista, não no começo.
- Recados criados antes da relação com pessoas podem vir com remetente/destinatário nulos — o frontend trata isso mostrando uma "ficha rasgada".
- O refresh de token é automático no frontend (interceptor do axios); se o refresh falhar, cai pro login.

## Licença

Projeto de estudo, sem licença definida. Use como quiser.

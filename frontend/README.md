# Recados — frontend

Interface web para a API de recados (NestJS em `../backend`). A cara do app
vem do bloquinho de recado de escritório: papel rosa, campos impressos em
caixa alta, o texto do recado escrito à mão sobre pauta e um carimbo de
**NÃO LIDO** que vira **LIDO ✓** com uma carimbada.

## Rodando

O backend precisa estar no ar na porta 3000 (com o Postgres do `.env` dele).

```bash
npm install
npm run dev        # http://localhost:5173
```

Não tem CORS habilitado no backend, então em desenvolvimento todas as
chamadas saem por `/api` e o proxy do Vite (`vite.config.ts`) encaminha para
`http://localhost:3000`. Em produção, aponte direto com a variável
`VITE_API_URL`.

## Stack

React 19 + Vite + TypeScript, Tailwind CSS 4, shadcn/ui (componentes
vendorizados em `src/components/ui`), TanStack Query, React Router 7,
React Hook Form + Zod, axios.

## Estrutura

```
src/
  api/          cliente HTTP + um repository por domínio
    http.ts             axios com Bearer token e refresh automático (single-flight)
    auth.repository.ts      POST /auth/login · POST /auth/refresh-token
    pessoas.repository.ts   POST/GET/GET:id/PUT/DELETE /pessoas
    recados.repository.ts   GET(paginado)/GET:id/POST/PUT/DELETE /recados
  contexts/     sessão (AuthContext: entrar, sair, usuário do JWT)
  hooks/        hooks de dados por domínio (React Query + invalidações)
  components/
    ui/         shadcn/ui adaptado ao tema
    layout/     casca autenticada (masthead + conteúdo)
    recados/    slip, carimbo, dialogs de criar/editar, skeleton
    pessoas/    ficha, editar ficha, excluir conta
  pages/        login, registro, mural, detalhe do recado, fichário, 404
  routes/       router + guarda de rota autenticada
  types/        contratos espelhando os DTOs do backend
  lib/          utilitários (datas pt-BR, decode de JWT, erros da API...)
```

## Como o frontend consome a API

- **Sessão** — o login guarda `{ accessToken, refreshToken }` no
  localStorage; o id/email do usuário saem do payload do JWT. Num 401, o
  interceptor renova via `/auth/refresh-token` (uma renovação por vez,
  requisições simultâneas esperam a mesma) e repete a chamada; se o refresh
  falhar, a sessão é encerrada e o app volta ao login.
- **Registro** — `POST /pessoas` é público; depois de criar, o app faz login
  automático.
- **Permissões espelhadas na UI** — o backend só deixa editar/excluir a
  própria pessoa, e editar/excluir recados dos quais se participa; a
  interface só mostra essas ações nesses casos (o servidor continua sendo a
  autoridade).
- **Paginação** — `GET /recados?limit=10&offset=N` com "anterior/próxima";
  como a API não devolve o total, o botão "próxima" desabilita quando a
  página vem incompleta. O backend lista sem `ORDER BY` (mais antigos
  primeiro), então criar um recado navega direto para a página dele.
- **Campos exatos** — o backend usa `forbidNonWhitelisted`, então os
  repositories enviam somente os campos dos DTOs (ex.: atualizar recado só
  manda `texto`/`lido`).
- **Dados antigos** — recados criados antes do vínculo obrigatório podem vir
  com `de`/`para` nulos; a UI mostra "ficha rasgada" nesses casos.

## Observação sobre o backend (não alterado)

O `tsconfig.json` do backend pede `"ignoreDeprecations": "6.0"`, mas o
TypeScript instalado lá é 5.9, que só aceita `"5.0"` — por isso
`npm run start:dev` falha hoje. Dá para rodar sem mudar nada com:

```bash
cd ../backend
npx tsc -p tsconfig.build.json --ignoreDeprecations 5.0
node dist/main.js
```

(ou, se quiser consertar de vez, troque o valor para `"5.0"` no
`tsconfig.json` do backend.)

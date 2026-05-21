# Financy

Aplicação fullstack para gerenciamento de finanças pessoais — permite cadastrar receitas e despesas, organizá-las por categorias e visualizar um resumo das movimentações em um dashboard.

Desafio da **Faculdade de Tecnologia Rocketseat** (Pós-Graduação em Desenvolvimento Full Stack).

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Executando o projeto localmente](#executando-o-projeto-localmente)
- [Scripts disponíveis](#scripts-disponíveis)

## Funcionalidades

- Cadastro e login de usuários com autenticação via JWT (access token + refresh token)
- Renovação automática do access token via refresh token (sem que o usuário precise refazer login)
- CRUD completo de **transações** (receitas e despesas) escopadas ao usuário autenticado
- CRUD completo de **categorias** escopadas ao usuário autenticado
- Dashboard com saldo total, receitas e despesas do mês, transações recentes e ranking de categorias por gasto
- Listagem de transações com filtros por descrição, tipo, categoria e período, com paginação
- Edição de perfil do usuário

## Tecnologias

### Backend (`/backend`)

- **TypeScript**
- **Node.js** + **Express 5**
- **GraphQL** via [Apollo Server 5](https://www.apollographql.com/docs/apollo-server)
- **type-graphql** — schema-first via decorators em TypeScript
- **Prisma ORM** com adapter **better-sqlite3**
- **SQLite** como banco de dados
- **jsonwebtoken** para JWT (access + refresh)
- **bcryptjs** para hash de senhas
- **CORS** habilitado

### Frontend (`/frontend`)

- **TypeScript**
- **React 19** + **Vite** (sem framework)
- **Apollo Client 4** para consultas GraphQL, com refresh-token automático via `ErrorLink`
- **React Router 7** para roteamento
- **Tailwind CSS 4** para estilização
- **shadcn/ui** (radix-ui) para o sistema de design e componentes (Dialog, Button, Card, etc.)
- **Zustand** (com `persist`) para estado de autenticação
- **date-fns** para formatação de datas em pt-BR
- **lucide-react** para ícones

## Estrutura do projeto

```
financy/
├── backend/          API GraphQL (Apollo Server + Prisma + SQLite)
│   ├── prisma/       schema, migrações, cliente gerado
│   ├── src/
│   │   ├── resolvers/      resolvers GraphQL
│   │   ├── services/       camada de negócio (sem GraphQL)
│   │   ├── models/         object types (CategoryModel, TransactionModel...)
│   │   ├── dtos/           inputs e outputs GraphQL
│   │   ├── middlewares/    middleware de autenticação
│   │   ├── graphql/        context, decorators
│   │   └── utils/          jwt, hash
│   └── .env.example
└── frontend/         Aplicação React (Vite + Apollo)
    ├── src/
    │   ├── pages/          rotas (Dashboard, Transações, Categorias, Perfil, Login, Sign Up)
    │   ├── components/     UI agrupado por feature (transactions/, categories/, dashboard/, ui/)
    │   ├── lib/
    │   │   ├── apollo.ts          client Apollo (auth link + error link + refresh)
    │   │   └── graphql/           queries e mutations
    │   ├── stores/         Zustand store de autenticação
    │   └── types/          tipos compartilhados
    └── .env.example
```

## Pré-requisitos

- **Node.js 20** ou superior
- **npm** (vem com o Node)

## Variáveis de ambiente

### Backend (`backend/.env`)

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | URL de conexão do Prisma com o SQLite | `file:./dev.db` |
| `JWT_SECRET` | Segredo usado para assinar os JWTs (access + refresh) | `troque-este-valor-em-producao` |
| `PORT` | Porta em que a API HTTP escuta | `4000` |

Copie o arquivo de exemplo:

```bash
cd backend
cp .env.example .env
```

Edite `.env` e troque o `JWT_SECRET` por um valor seguro antes de subir em produção.

### Frontend (`frontend/.env`)

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `VITE_BACKEND_URL` | URL completa do endpoint GraphQL do backend | `http://localhost:4000/graphql` |

> No Vite, somente variáveis com o prefixo `VITE_` são expostas ao cliente. Não coloque segredos aqui — qualquer coisa em `VITE_*` vai parar no bundle entregue ao navegador.

Copie o arquivo de exemplo:

```bash
cd frontend
cp .env.example .env
```

## Executando o projeto localmente

Você precisa de **dois terminais** — um para o backend, outro para o frontend.

### 1. Backend

```bash
cd backend
cp .env.example .env       # crie o arquivo se ainda não existir
npm run dev                # sobe a API em http://localhost:4000
```

O script `predev` é executado automaticamente pelo npm antes do `dev` e cuida de **instalar as dependências**, **aplicar as migrações** (`prisma migrate dev`) e **gerar o client Prisma** (`prisma generate`). Ou seja, um único comando (`npm run dev`) prepara todo o ambiente — o SQLite e suas tabelas são criados automaticamente na primeira execução.

A API GraphQL fica disponível em **`http://localhost:4000/graphql`** (Apollo Sandbox aberto neste endereço no navegador para explorar o schema).

### 2. Frontend

```bash
cd frontend
cp .env.example .env       # crie o arquivo se ainda não existir
npm install                # instala dependências
npm run dev                # sobe a aplicação em http://localhost:5173
```

Abra **`http://localhost:5173`** no navegador. Você será redirecionado para a tela de login (`/`). Cadastre-se em `/signup` para criar sua conta e começar a usar a aplicação.

## Scripts disponíveis

### Backend

| Script | O que faz |
|--------|-----------|
| `npm run dev` | Via hook `predev`, instala dependências, aplica migrações pendentes e regenera o client Prisma; em seguida sobe a API em modo watch |

### Frontend

| Script | O que faz |
|--------|-----------|
| `npm run dev` | Sobe a aplicação em modo desenvolvimento (HMR) |
| `npm run build` | Faz type-check com `tsc -b` e gera a build de produção do Vite |
| `npm run preview` | Serve a build de produção localmente |
| `npm run lint` | Roda o ESLint |

---

Feito com 💜 como parte da Pós-Graduação em Desenvolvimento Full Stack — Faculdade de Tecnologia Rocketseat.

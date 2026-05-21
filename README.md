# Zape Ecomm — Link-in-Bio

Página **link-in-bio** da Zape Ecomm: um hub curado de ofertas e produtos (Consultoria Ultra, Programa de Aceleração, Zape ADS, Otimify, Protocolo ROAS, Análise de Conta) com **painel administrativo** próprio para gerenciar os cards — sem depender de Linktree ou ferramentas de terceiros.

---

## Stack

- **Next.js 15.5.18** (App Router, Server Actions, Turbopack)
- **React 19.1.0**
- **Tailwind CSS v4**
- **TypeScript 5**
- Armazenamento **file-based** (JSON) — sem banco de dados

---

## Estrutura

```
link-in-bio/
├── app/
│   ├── page.tsx              # Página pública do link-in-bio
│   ├── pack-shopee-pro/      # Rota de produto (Pack Shopee Pro)
│   ├── admin/                # Painel administrativo (protegido)
│   │   ├── page.tsx          # Dashboard — listar / reordenar / excluir
│   │   ├── new/              # Criar novo card
│   │   ├── edit/[id]/        # Editar card
│   │   ├── login/            # Login do admin
│   │   └── actions.ts        # Server Actions do CRUD
│   ├── layout.tsx
│   └── globals.css
├── components/               # AdminShell, Logo, ProductCard, ProductForm
├── lib/
│   ├── auth.ts               # Sessão por cookie (SESSION_COOKIE, verifyToken)
│   ├── storage.ts            # CRUD file-based sobre data/products.json
│   └── types.ts              # Tipos Product / ProductInput
├── data/products.json        # Dados dos cards (gerado a partir do SEED — gitignored)
├── public/                   # Banners e logo
├── middleware.ts             # Protege /admin/* e /api/admin/*
└── .env.example              # Modelo das variáveis de ambiente
```

---

## Como rodar localmente

### 1. Pré-requisitos
- Node.js 18+

### 2. Variáveis de ambiente
Copie o modelo e preencha:

```bash
cp .env.example .env.local
```

| Variável | Descrição |
|----------|-----------|
| `ADMIN_PASSWORD` | Senha de acesso ao painel `/admin` |
| `SESSION_SECRET` | Segredo para assinar a sessão — gere com `openssl rand -hex 32` |

### 3. Instalar e rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

---

## Painel administrativo

- **Rota:** `/admin` (protegida por `middleware.ts` — redireciona para `/admin/login`)
- **Login:** senha definida em `ADMIN_PASSWORD`
- **O que faz:** criar, editar, reordenar e excluir os cards do link-in-bio

Cada card tem: `title`, `description`, `ctaLabel`, `href`, `badge` (opcional), `accent` (gradiente Tailwind), `glyph`, `image` e `order`.

---

## Dados & armazenamento

Os cards ficam em `data/products.json`, manipulado por `lib/storage.ts`. Na primeira execução, se o arquivo não existir, ele é criado a partir de um **SEED** embutido em `storage.ts`.

> ⚠️ A pasta `data/` é **gitignored** (`admin storage local-only`). Edições feitas pelo painel **não vão para o repositório** — quem clonar o projeto começa do SEED.

---

## Scripts

| Comando | Ação |
|---------|------|
| `npm run dev` | Servidor de desenvolvimento (Turbopack) |
| `npm run build` | Build de produção |
| `npm run start` | Servir o build |
| `npm run lint` | ESLint |

---

## Deploy

Pode ser publicado na [Vercel](https://vercel.com) (defina `ADMIN_PASSWORD` e `SESSION_SECRET` nas Environment Variables do projeto).

> ⚠️ **Limitação importante:** o armazenamento é **file-based** (`fs` gravando em `data/products.json`). Em hospedagem **serverless** (Vercel) o filesystem é efêmero/somente-leitura — o painel admin **não persiste alterações** em produção. Para edição persistente em produção, migrar `lib/storage.ts` para um banco real (ex: Vercel KV, Postgres, Supabase).

---

*Projeto interno Zape Ecomm.*

# SpecGuard

SpecGuard is a minimal SaaS for comparing two OpenAPI (Swagger) specifications and detecting breaking changes.

## Features
- Landing page and pricing
- Email/password authentication (NextAuth)
- Upload two OpenAPI files and detect changes
- Breaking change reporting (removed fields, type changes)
- Markdown export
- Stripe subscription gating (free: 1 comparison, Pro: unlimited)

## Tech stack
- Next.js (App Router) + TypeScript
- PostgreSQL + Prisma
- NextAuth credentials
- Stripe subscriptions
- TailwindCSS

## Local setup

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Copy `.env.example` to `.env` and fill in values:

```bash
cp .env.example .env
```

### 3) Set up the database

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 4) Run the app

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Stripe setup

1. Create a Stripe product + recurring price.
2. Set `STRIPE_PRICE_ID` to your price ID.
3. Create a webhook endpoint pointing to `/api/stripe/webhook`.
4. Add the webhook secret to `STRIPE_WEBHOOK_SECRET`.

## Deployment (Vercel-compatible)

1. Push the repo to GitHub.
2. Create a new Vercel project and import the repo.
3. Add the environment variables from `.env` in Vercel.
4. Connect a managed Postgres database and set `DATABASE_URL`.
5. Run migrations as part of the build step:

```bash
npx prisma migrate deploy
```

## Usage

1. Sign up for an account.
2. Upload a baseline OpenAPI file (A).
3. Upload an updated OpenAPI file (B).
4. Review the report and export Markdown.

## Notes
- Free plan includes 1 comparison.
- Pro plan provides unlimited comparisons.

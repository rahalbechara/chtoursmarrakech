# CH Tours Marrakech

Modern bilingual (French / English) website for CH Tours Marrakech — private airport transfers, day trips, multi-day circuits and activities.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · MySQL · Prisma 6

## Dependencies and why each is needed

| Package | Why |
|---|---|
| `next`, `react`, `react-dom` | SSG/SSR React framework, routing, image optimisation, metadata |
| `typescript`, `@types/*` | Type safety across content, API and admin |
| `tailwindcss`, `@tailwindcss/postcss` | Mobile-first design system |
| `prisma`, `@prisma/client` | MySQL schema, migrations and typed queries |
| `zod` | Server-side validation of booking and admin input |
| `nodemailer` | Booking notification email via Hostinger SMTP |
| `bcryptjs` | Admin password hashing |
| `jose` | Signed HttpOnly admin session cookies |
| `sharp` | One-time conversion of legacy photos to WebP/AVIF |
| `vitest` | Unit and redirect tests |
| `eslint`, `eslint-config-next`, `@eslint/eslintrc` | Linting |
| `tsx` | Running Prisma seed and image scripts |

## Setup

1. Copy `.env.example` to `.env.local` and fill in real values (never commit secrets).
2. `npm install`
3. `npm run db:generate`
4. `npm run db:migrate && npm run db:seed` (when the database is configured)
5. `npm run dev`

## Scripts

`dev`, `build`, `start`, `lint`, `typecheck`, `test`, `db:generate`, `db:migrate`, `db:seed`, `images:optimize`.

> Full deployment, editing, SEO and tracking documentation is added in Phase 2 and finalised before launch.

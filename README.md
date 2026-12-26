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

## Deployment notes

- Set all values in `.env.local` (never commit secrets). Rotate the database password that was shared during planning before going live.
- Booking emails go to `contact@chtoursmarrakech.com` via Hostinger SMTP (`smtp.hostinger.com`, port `465`, SSL). The sender mailbox must exist and the password must be set in `SMTP_PASS`.
- Run `npm run db:generate && npm run db:migrate && npm run db:seed` on first deploy.
- `npm run build` generates static FR/EN pages plus `sitemap.xml`, `robots.txt` and `/llms.txt`. Legacy URLs are redirected with permanent 301 rules in `src/lib/redirects.ts` / `src/middleware.ts`.
- Verify before launch: all 301s, Lighthouse mobile, structured data (Rich Results / Schema validator), Search Console + Bing Webmaster Tools sitemap submission, and consent-aware analytics.
## Admin panel

- URL: `/admin/login` (protected by signed HttpOnly cookie + rate-limited login).
- Set `ADMIN_JWT_SECRET` and either `ADMIN_EMAIL` + `ADMIN_PASSWORD_HASH`, or create an `AdminUser` row in DB.
- Generate a password hash: `node -e "require('bcryptjs').hash('YOUR_PASSWORD',12).then(console.log)"`
- Current admin features: booking request list, tour/price/content/SEO editor (FR/EN). Publish only owner-verified reviews.


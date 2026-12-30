# Deployment (Hostinger) — CH Tours Marrakech

This app is a Next.js (App Router) Node.js app with MySQL/Prisma. The live domain is `https://chtoursmarrakech.com` (server IP `147.93.93.196`).

## 1) Security first (do before deploy)
- **Rotate the MySQL password** that was shared in chat. Update it only in Hostinger and in `.env.local` on the server.
- Rotate the Hostinger MCP token that was shared in chat.
- Never commit `.env.local` / secrets.

## 2) Server environment variables
Copy `.env.example` to `.env.local` on the server and set real values:

- `SITE_URL=https://chtoursmarrakech.com`
- `DATABASE_URL="mysql://USER:ROTATED_PASSWORD@srv2056.hstgr.io:3306/u506937790_db"` (or the Hostinger-recommended local DB host if the app runs on the same Hostinger server)
- `ADMIN_JWT_SECRET=` long random secret
- `ADMIN_EMAIL=contact@chtoursmarrakech.com`
- `ADMIN_PASSWORD_HASH=` bcrypt hash (generate with `node -e "require('bcryptjs').hash('YOUR_PASSWORD',12).then(console.log)"`)
- `SMTP_HOST=smtp.hostinger.com`
- `SMTP_PORT=465`
- `SMTP_USER=contact@chtoursmarrakech.com`
- `SMTP_PASS=` real mailbox password
- `MAIL_FROM="CH Tours Marrakech <contact@chtoursmarrakech.com>"`
- `BOOKING_NOTIFY_TO=contact@chtoursmarrakech.com`

## 3) Build & run
```bash
npm ci
npm run db:generate
npm run db:migrate
npm run db:seed
npm run build
npm run start -- -p 3000
```

Health check: `GET /api/health` returns `{ ok: true }`.

For Hostinger Node.js hosting / VPS with PM2:
```bash
npm ci --omit=dev=false
npm run build
pm2 start npm --name chtours -- start -- -p 3000
pm2 save
```
If using the standalone build (`output: "standalone"`), run:
```bash
node .next/standalone/server.js
```
and ensure `public/` and `.next/static/` are available as Next standalone expects.

## 4) Reverse proxy / HTTPS
- Point the domain to the Node app (LiteSpeed/Nginx reverse proxy to `127.0.0.1:3000`).
- Generic Nginx config: `deploy/nginx.chtoursmarrakech.conf` (adjust cert paths and app root).
- Force HTTPS and HSTS.
- Keep a static backup of the old site for 30 days.

## 5) Post-deploy verification
- [ ] `https://chtoursmarrakech.com/` loads FR home; `/en` loads EN.
- [ ] Every legacy URL returns 301 to the correct new page (see `src/lib/redirects.ts`).
- [ ] `/sitemap.xml`, `/robots.txt`, `/llms.txt` return 200.
- [ ] Booking form submits, stores row (when DB configured), sends email to `contact@chtoursmarrakech.com`, returns WhatsApp link.
- [ ] Admin login works at `/admin/login`; tour price edits appear on public pages.
- [ ] Lighthouse mobile (home + one tour): target >= 90 Perf/SEO/Best Practices/Accessibility.
- [ ] Rich Results Test / Schema validator: no errors; no rating markup for unverified reviews.
- [ ] Google Search Console + Bing Webmaster Tools: submit sitemap, check indexation/redirect coverage.
- [ ] Confirm robots/WAF do not block Googlebot, Bingbot, OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot.

## 5b) Database troubleshooting
- `P1000: Authentication failed` can mean either a wrong password **or** the client IP is not allowed by the MySQL user's host setting on Hostinger. Check Hostinger → MySQL Databases → user host / Remote MySQL, and whitelist the machine running `npm run db:migrate` (running migrations on the Hostinger server itself avoids remote-IP issues).
- Special characters in the MySQL password (`/`, `?`, `#`, `@`, `:`) must be percent-encoded in `DATABASE_URL` (e.g. `/` → `%2F`, `?` → `%3F`). Verify parsing with `node -e "console.log(new URL(process.env.DATABASE_URL).username)"`.
- Prisma CLI reads `.env`; Next.js reads `.env.local` (and `.env`). Keep both in sync when changing `DATABASE_URL`, then restart the Node app.
- After connecting, run `npm run db:migrate` then `npm run db:seed` so the admin dashboard shows the 17 tours.

## 6) Rollback
- Restore old document root / previous PM2 process.
- Keep DB migrations backward-safe; take DB backup before `prisma migrate deploy`.

# Convive — Restaurant Reservations

A restaurant discovery and reservation app with a **Modern Dark / Premium** UI (ink + gold,
fully responsive). Browse restaurants, filter by city/cuisine/price, view menus and reviews,
check live table availability, and book a table.

## Tech stack

| Layer | Tech |
|---|---|
| Framework | **Next.js 13** (App Router) · React 18 · TypeScript 5 |
| Styling | **Tailwind CSS** (custom ink/gold design tokens) · MUI (modal + spinners) · Sora + Inter |
| Database | **PostgreSQL** via **Prisma** ORM |
| Auth | **Better Auth** — email/password **+ Google** OAuth |
| Hosting | **Vercel** + a hosted Postgres (e.g. Neon) |

Key directories: `app/` (App Router pages + components), `pages/api/` (availability &
reservation endpoints), `prisma/` (schema + seed), `lib/` (Prisma client + Better Auth),
`hooks/`, `data/`.

---

## Run it locally

### 1. Provision a PostgreSQL database
Create a free database (e.g. [Neon](https://neon.tech) or [Supabase](https://supabase.com))
and copy its connection string.

### 2. Configure environment
Copy the template and fill it in:
```bash
cp .env.example .env
```
```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"
BETTER_AUTH_SECRET="<run: openssl rand -base64 32>"
BETTER_AUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="<google oauth client id>"
GOOGLE_CLIENT_SECRET="<google oauth client secret>"
```

**Google OAuth:** in the [Google Cloud Console](https://console.cloud.google.com/) →
*APIs & Services → Credentials*, create an **OAuth 2.0 Client ID** (Web application) and add
the redirect URI `http://localhost:3000/api/auth/callback/google`. (Email/password sign-in
works without this; Google sign-in needs it.)

### 3. Install, migrate, seed
```bash
npm install
npm run db:push    # create tables from prisma/schema.prisma
npm run db:seed    # load demo restaurants, menus, reviews, tables
```

### 4. Start the dev server
```bash
npm run dev
```
Open http://localhost:3000.

---

## Build & deploy

### Production build (local)
```bash
npm run build
npm start
```
> `prisma generate` runs automatically via the `postinstall` script. DB-backed pages are
> `force-dynamic`, so the build itself does **not** need a database connection — but
> `BETTER_AUTH_SECRET` must be set in the environment.

### Deploy to Vercel
1. Push this repo to GitHub and **import it** at [vercel.com](https://vercel.com/new).
2. Add these **Environment Variables** in the Vercel project settings:
   `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` (your production URL, e.g.
   `https://your-app.vercel.app`), `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
3. In the Google Cloud Console, add the production redirect URI
   `https://your-app.vercel.app/api/auth/callback/google`.
4. Prepare the production database once (from your machine, with the production
   `DATABASE_URL` exported):
   ```bash
   npm run db:push && npm run db:seed
   ```
5. Deploy. Vercel runs `npm install` (→ `prisma generate`) then `next build`.

> Dependency note: an `.npmrc` sets `legacy-peer-deps=true` so Better Auth installs cleanly
> against Next 13 (it lists `next` as an optional peer for v14+).

---

## Notes
- Seed images use [Lorem Picsum](https://picsum.photos); swap `main_image` / `images` in
  `prisma/seed.ts` for real restaurant photos when you have them.
- Demo seed users exist only as review authors — create your own account via Sign up / Google
  to test the auth flow.

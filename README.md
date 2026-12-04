# Dr. Md. Nurullah — Official Website

Next.js 16 (App Router) site for Dr. Md. Nurullah Al-Madani. Design: "Classic Scholar" (navy, gold, Cormorant Garamond + Inter + Amiri).

## Pages
- `/` Home · `/about/` Biography · `/books/` all 38 books (filter + search) · `/books/[slug]/` page per book · `/research/` 37 articles · `/training/` experience, committees, training · `/contact/`

## Where content lives
- `content/*.ts` — all text from the CV (profile, books, articles, training). Edit here for now.
- `lib/content.ts` — the only place pages read data from. When the admin panel is added, these functions switch to MySQL and no page changes.
- Real book covers: put the image in `public/images/books/` and set `coverImage` on the book. Until then a designed cover is shown.
- Portrait: `public/images/portrait.png` (replace with a high-resolution photo).

## Database (prepared, not yet used by the pages)
- MySQL via Prisma 7: `prisma/schema.prisma` (Book, BookSamplePage, Profile, Article, Training, Education, Position, AdminUser).
- `DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/DBNAME"` in `.env` (never commit it).
- `npm run db:push` creates the tables, `npm run db:seed` copies everything from `content/` into the database.

## Run locally
```
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Deploy on Hostinger from GitHub (Node.js web app)
1. hPanel → **Websites** → **Add website** → **Node.js app**, choose to deploy from **GitHub**, connect your account and pick `alaminbd7598/drmdnurullah`, branch `main`.
2. Build settings (usually detected automatically):
   - Framework: **Next.js**
   - Node version: **22** (20–24 work)
   - Install: `npm install` (runs `prisma generate` automatically)
   - Build command: `npm run build` (uses `next build --webpack`, which avoids the Next.js 16 Turbopack build error on Hostinger). Hostinger servers with an older glibc cannot run Next's native SWC compiler; the project includes `@next/swc-wasm-nodejs` and a plain `next.config.mjs`, so the build falls back to the WebAssembly compiler automatically.
   - Output directory: `.next` (Hostinger applies `output: "standalone"` and starts the server itself)
3. **Database:** hPanel → Databases → MySQL Databases → create a database and user. Add the environment variable `DATABASE_URL` in the app's settings, in the format shown in `.env.example`. Not needed yet for the public pages; required once the admin panel is added.
4. Deploy. Every push to `main` can redeploy the site.
5. First time only, to fill the database (from your computer, with `DATABASE_URL` in `.env`, and Remote MySQL allowed for your IP in hPanel): `npm install && npm run db:push && npm run db:seed`.

## Auto-sync to Dr. Nurullah's own GitHub and Hostinger
Every push to `main` here is mirrored to his repository by `.github/workflows/mirror-to-client.yml` (needs the `TARGET_REPO` secret plus `TARGET_TOKEN`, a fine-grained token from his account with Contents and Workflows read-and-write on his repo; `TARGET_DEPLOY_KEY` also works; skips until set). His Hostinger app deploys from his repository. Step-by-step guide in Bangla: [docs/AUTO-DEPLOY-BN.md](docs/AUTO-DEPLOY-BN.md).

Never commit `.env` or real passwords; `.gitignore` already excludes them.

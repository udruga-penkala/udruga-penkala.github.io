# Udruga Penkala — website

Static, bilingual (HR/EN) website for Udruga Penkala, built with **Astro 7**, **Tailwind CSS 4** and **TypeScript**. No database, no server runtime, no authentication. Content lives in Git Markdown files and is editable through [Pages CMS](https://app.pagescms.org).

## Local setup

Requires Node.js **22.23.4+** (Astro 7 requirement).

```bash
npm install
cp .env.example .env      # then add your Web3Forms key
npm run dev               # http://localhost:4321
npm run build             # static output in dist/
npm run preview
npm run check             # TypeScript + Astro diagnostics
```

### Web3Forms

1. Create a free access key at <https://web3forms.com/>.
2. Set `PUBLIC_WEB3FORMS_KEY` in `.env` (or as a build environment variable).
3. Set `PUBLIC_SITE_URL` to the final domain so form redirects and canonical URLs are correct.

Until a real key is set, the Join page displays a clear notice and the form will not send data.

## Inspect changes locally

Use the dev server for quick iteration — it reloads the browser when you edit a file:

```bash
export PATH=/tmp/opencode/node/bin:$PATH   # only needed if npm is not on your PATH
npm install                                # once, after cloning
npm run dev
```

Open <http://localhost:4321> and check these pages:

- `/` — homepage with the mirrored navigation and official logo.
- `/o-nama/`, `/ukljuci-se/`, `/mutimir/`, `/mutimir-2026/`, `/podcast/`, `/dogadaji/` — representative structure pages.
- `/mutimir-2026/` — real dates, venue, registration link and fees.
- `/en/` — English version; the HR/EN switcher in the header should keep you on the same page.
- `/category/penkalin-blog/` and `/category/podcast/podcast-specijali/` — nested archive paths from the live site.

To inspect the exact production build (what would be deployed), run:

```bash
npm run check   # TypeScript + Astro diagnostics, expect 0 errors/warnings
npm run build   # writes static files to dist/
npm run preview # serves dist/ at http://localhost:4321
```

`npm run dev` and `npm run preview` both use port 4321, so stop one before starting the other. If a page is missing after an edit, run `npm run check` first to see the schema error.

## Content & languages

- Croatian is the default locale at `/`; English lives under `/en/`.
- Content collections are defined in `src/content/config.ts` and re-exported from `src/content.config.ts` (the filename Astro 7 reads).
- Entries are stored as `src/content/<collection>/<hr|en>/<slug>.md`. The `locale` field in frontmatter determines which site language displays an entry; matching slugs across locales keep language switching on the same page.
- Homepage, About and Join copy lives in `src/content/pages/<locale>/<section>.md`.
- Shared UI strings live in `src/i18n/ui.ts`.

The current live-site structure is mirrored in `src/data/site-structure.ts` with its original URLs (including Mutimir archives and `/category/...` pages). These skeleton pages are generated from that data for both locales; the English versions use the same stub notice. Their content will be filled in during the migration pass, so they are not yet editable in Pages CMS. Real contact details live in `src/data/contact.ts`, the official logo is `public/images/penlogo.png`, and the landing-page hero image is `public/images/hero.jpg`.

Mutimir 2026 is already published with the real dates (27–28 December 2026), venue (Stubičke Toplice), registration form and fees. Other sample images are SVG placeholders in `public/images/uploads/`; replace them with real photography through Pages CMS. Sample events and blog entries still use `example.com` links and placeholder YouTube IDs.

## Connect Pages CMS

1. Push this repository to GitHub.
2. Sign in at <https://app.pagescms.org> with GitHub and add the repository (install the GitHub App for it).
3. Pages CMS reads `.pages.yml` from the repository root: four editors (Blog posts, Events, Initiatives, Page copy) and one media folder (`public/images/uploads` → `/images/uploads`). The mirrored structure pages are code-defined for now and will be moved into a content collection when their content is migrated.
4. Editors can now create Markdown entries, choose HR or EN, upload images and change static page copy. Every save is a normal Git commit, which triggers a new deploy.

## Deploy to GitHub Pages

The repository includes `.github/workflows/deploy.yml`, which builds Astro with the Node version in `.nvmrc`, checks types, and publishes `dist/` as a Pages artifact.

1. In the repository, go to **Settings → Pages → Build and deployment**.
2. Set **Source** to **GitHub Actions** (not “Deploy from a branch” — that path runs Jekyll and fails for an Astro project).
3. Push to `main`, or re-run the latest **Deploy Astro site to GitHub Pages** workflow. The site will be available at <https://udruga-penkala.github.io>.
4. If you use a custom domain, add a repository variable `PUBLIC_SITE_URL` with the canonical URL so sitemap/canonical links are correct. Add `PUBLIC_WEB3FORMS_KEY` as a repository secret to enable the Join form.

## Deploy to Cloudflare Pages

1. In Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, then select the repository.
2. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`
3. Add environment variables: `PUBLIC_WEB3FORMS_KEY` (secret) and `PUBLIC_SITE_URL` (your canonical domain).
4. Add a custom domain if needed. Every push to the connected branch deploys automatically; Pages CMS commits therefore publish content without any manual step.

The site is fully static, so it runs entirely on Cloudflare's free tier.

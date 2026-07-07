# Dragonfly Contractors — Website

Angular 19 site for [Dragonfly Contractors](https://dragonflycontractors.com), built as a fully static,
SEO-optimised multi-page site (SSG) for hosting on GitHub Pages.

## Stack

- Angular 19 (standalone components, `@angular/ssr` for build-time prerendering)
- `outputMode: static` — every route is prerendered to plain HTML/CSS/JS at build time. No Node server
  runs in production; GitHub Pages just serves static files.
- Formspree for the contact form (no backend needed)

## Development

```bash
npm install
npm start        # ng serve on http://localhost:4200
```

## Production build

```bash
npm run build -- --configuration production
```

Output goes to `dist/dragonfly-contractors/browser` — this is the folder that gets deployed. All routes
(home, about, services + each service detail page, projects, contact) are prerendered to static HTML with
per-page `<title>`, meta description, canonical URL and JSON-LD.

## Deployment (GitHub Pages)

Handled automatically by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to
`main`. It builds the site and publishes `dist/dragonfly-contractors/browser` via GitHub Pages.

### If the deployed URL changes

Angular bakes the site's base path into every prerendered page at build time (every asset path and every
internal link), so it must exactly match where the site is actually served from. There is **one line to
edit** — the `BASE_HREF` value near the top of
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

```yaml
env:
  BASE_HREF: /dragonfly-contractors/
```

- Served from a GitHub Pages **project site** (`https://<user>.github.io/<repo>/`) → `/<repo>/`
  (e.g. `/dragonfly-contractors/`, matching the current `indomisa/dragonfly-contractors` repo).
- Served from the **custom domain at its root** (`https://dragonflycontractors.com/`) → `/`.

Change that one value, push to `main`, and the next deploy will rebuild with the correct base path — no
other file needs to change. (`public/404.html`'s "Back to Home" link auto-detects the right path at
runtime, so it doesn't need updating either.)

**One-time setup required in the GitHub repo:**

1. Go to **Settings → Pages** and set **Source** to "GitHub Actions".
2. Under **Settings → Pages → Custom domain**, add `dragonflycontractors.com` (the `public/CNAME` file
   also carries this through automatically on every deploy).
3. At your domain registrar, point DNS at GitHub Pages:
   - `A` records for the apex domain to GitHub's Pages IPs (`185.199.108.153`, `.109.153`, `.110.153`,
     `.111.153`), or an `ALIAS`/`ANAME` record if your DNS provider supports one.
   - A `CNAME` record for `www` → `<your-github-username>.github.io` if you also want `www` to work.
4. Enable **Enforce HTTPS** in the Pages settings once the DNS certificate has provisioned.

## Contact form (Formspree)

The contact form posts to a Formspree endpoint configured in
[`src/app/core/data/business.data.ts`](src/app/core/data/business.data.ts) (`formspreeEndpoint`). The first
real submission after creating/changing the form ID may need to be confirmed via a verification email from
Formspree — check the inbox at `dragonflycontractorssa@gmail.com`.

## Content & branding

- Business details, phone/WhatsApp numbers, email and client/partner list live in
  [`src/app/core/data/business.data.ts`](src/app/core/data/business.data.ts).
- Per-service copy (used for both the services list and each service's dedicated SEO landing page) lives in
  [`src/app/core/data/services.data.ts`](src/app/core/data/services.data.ts).
- The site currently uses a placeholder icon-based visual style (no photography). Swap in real project
  photos and a logo by updating `public/` assets and the relevant page templates whenever they're available.
- `public/og-image.png` is not yet included — add a 1200×630 image there and re-enable the `og:image` /
  `twitter:image` tags in [`seo.service.ts`](src/app/core/services/seo.service.ts) for richer social share
  previews.

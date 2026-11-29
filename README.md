<p align="center">
  <img src="https://raw.githubusercontent.com/actionplatform/action-platform/master/docs/assets/icon.svg" alt="Action Platform" width="120">
</p>

<h1 align="center">website</h1>

<p align="center">
  <strong>The landing page and docs of Action Platform — built from the platform's own components, statically exported.</strong>
</p>

<p align="center">
  <a href="https://github.com/actionplatform/website/actions/workflows/pages.yml"><img alt="pages" src="https://img.shields.io/github/actions/workflow/status/actionplatform/website/pages.yml?branch=master&style=flat-square&logo=githubactions&logoColor=white&label=pages"></a>
  <a href="https://actionplatform.io"><img alt="site" src="https://img.shields.io/badge/site-actionplatform.io-000000?style=flat-square&logo=googlechrome&logoColor=white"></a>
</p>

---

A platform that promises one-command projects and a governed release path has to explain itself in one page, with screens that do not lie. **website** is that page: the landing page and documentation site of [Action Platform](https://github.com/actionplatform/action-platform), at [actionplatform.io](https://actionplatform.io). The screens on it are built from the platform's own components, not screenshots, and the docs are the main repository's own Markdown.

## What you get

- **Landing page** (`app/page.tsx`, `features/landing`): the product story with mock screens — icon rail, app header, Security tab, deploy strategies — built as components.
- **Docs** (`/docs/`): rendered from the `docs/` folder of the main repository at build time (`lib/docs.ts` reads its `index.json` and pages from `raw.githubusercontent.com`), with Mermaid diagrams, a title, description and canonical URL per page from `index.json`, and `/docs/` opening the first page.
- **SEO:** `sitemap.xml` with every docs page, and `robots.txt`.
- **Same look as the web app** (`apps/web`): same tokens, components and tone — black, white and grey, no gradients.

## Run it

```bash
npm install
npm run dev      # http://localhost:3100
npm run build    # out/
```

`npm run lint` and `npm run typecheck` are what CI runs, then the build.

## Stack

Next.js 15 and React 19, statically exported (`out/`), Tailwind CSS 4, `react-markdown` with `remark-gfm`, Mermaid.

## How it deploys

A push to `master` runs `.github/workflows/pages.yml`: lint, typecheck, build, then publish `out/` to GitHub Pages under the custom domain in `public/CNAME` (`actionplatform.io`). Pull requests run the same checks in `code-quality.yml`. Docs changes in the main repository reach the site on its next build.

## How it fits in Action Platform

This is the public face of [Action Platform](https://github.com/actionplatform/action-platform): the docs it serves live in that repository's [`docs/`](https://github.com/actionplatform/action-platform/tree/master/docs), and its mock screens mirror the platform's web app.

## Contributing

Read [CONTRIBUTING.md](https://github.com/actionplatform/action-platform/blob/master/CONTRIBUTING.md) in the main repository first — git-flow branches, Conventional Commits, one pull request per change. Vulnerabilities go through [SECURITY.md](https://github.com/actionplatform/action-platform/blob/master/SECURITY.md), never through a public issue.

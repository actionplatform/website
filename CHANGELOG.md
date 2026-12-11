# Changelog

## v0.1.0 — 2026-12-11

### Features
- **landing:** show the new product screens and match platform 0.82.0 (#29)

## v0.0.3 — 2026-12-08

### Bug Fixes
- **legal:** let the privacy and terms content use the full width (#25) (#26)

## v0.0.2 — 2026-12-08

### Features
- **legal:** add /privacy and /terms pages (#23)

## v0.0.1 — 2026-12-08

### Features
- **landing:** open source IDP, big-tech standard, with mocks of the current screens (#17)
- **landing:** show security fixes, guided install, connection status and deploy targets (#13) (#14)
- **landing:** mock screens follow the icon rail, app header, Security tab and deploy strategies (#9) (#10)
- **seo:** sitemap.xml with every docs page, and robots.txt
- **docs:** title, description and canonical per page from index.json; /docs/ opens the first page
- **landing:** plugins bring access on their service
- **landing:** Docs and Get started link to /docs
- **docs:** /docs pages rendering the markdown guides from the action-platform repository at runtime
- no Sign in on the landing — Get started goes to the getting-started guide
- landing page — header, hero with the New project panel, feature strip, workflow, deploy and steps sections; static export for GitHub Pages

### Bug Fixes
- **landing:** drop "big-tech standard" from the headline (#19)
- **landing:** claims and mock screens match the platform (#6)
- **landing:** the Projects screen lists projects in rows — no truncated names or wrapped metadata inside the frame
- **pages:** basePath /website for GitHub Pages

### Docs
- **readme:** sellable README with verified badges and a quickstart (#11) (#12)

### CI
- **pages:** serve the site at actionplatform.io (#4)
- lint ignores the export directory

### Style
- **docs:** markdown, code, table and diagram styles

### Chores
- **assets:** square ad image for ChatGPT Ads (#15)
- **deps:** lock file resolved on linux so npm ci passes in CI
- **deps:** lock file in sync with linux optional deps
- **deps:** react-markdown, remark-gfm, rehype-slug, github-slugger, mermaid

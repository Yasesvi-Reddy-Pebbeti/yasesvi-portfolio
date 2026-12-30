# Yasesvi Portfolio

Personal software engineering portfolio for Yasesvi Reddy Pebbeti. Original editorial layouts present 12 project case studies, professional experience, publications, a patent application, and a printable public resume.

## Stack and architecture

Next.js App Router, React, strict TypeScript, Tailwind CSS, CSS custom properties, locally served Geist fonts, and Lucide icons. Server Components render content by default; only filters, theme controls, modal navigation, print controls, and technical demonstrations use client state. Static generation handles the project pages without runtime API requests.

ESLint uses supported ESLint 10 with official Next, TypeScript, and React Hooks rules directly, avoiding incompatible legacy plugin peers. Playwright and axe test the production site. CSS provides purposeful transitions without an animation dependency.

No database, account system, application secrets, paid API, tracking, or font CDN is required.

## Requirements and startup

Use Node.js 22 LTS, version 22.18.0 or later; Node 24 LTS is also in the declared engine range. Use npm and retain package-lock.json.

From the repository root in Windows PowerShell:

```powershell
npm.cmd ci
npx.cmd playwright install chromium firefox webkit
npm.cmd run dev
```

Open http://localhost:3000. Use npm.cmd/npx.cmd if PowerShell blocks script launchers. Do not change execution policy.

## Commands

| Command                        | Purpose                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------- |
| npm run dev                    | Development server                                                              |
| npm run build                  | Production build and static generation                                          |
| npm run start                  | Production server (build first)                                                 |
| npm run lint                   | ESLint validation                                                               |
| npm run typecheck              | Generate route types and validate strict TypeScript                             |
| npm run format                 | Apply Prettier                                                                  |
| npm run format:check           | Check formatting                                                                |
| npm run check                  | Lint, types, formatting, production build                                       |
| npm run test:e2e               | Chromium, Firefox, WebKit tests against production                              |
| node scripts/privacy-check.mjs | Public source/asset pattern review                                              |
| node scripts/visual-review.mjs | Capture private screenshots and print-review PDF with production server running |

Playwright starts a production server if needed. Reports, traces, and screenshots are ignored private outputs. The print-review PDF is not an approved public downloadable resume.

## Features and routes

- /: complete professional overview, four featured projects, experience, skills, research, education, contact.
- /projects: chronological archive, multi-category filters, accurate counts.
- /projects/[slug]: 12 static case studies with verified details and scope limits.
- /research: two paper links and a separately labeled published patent application.
- /resume: reusable content, responsive screen layout, US Letter print styles.
- /social-image: original generated sharing image.
- Custom 404, error boundary, sitemap, robots, original YRP SVG favicon.
- Interactive fictional tenant routing and a deterministic merge-sort teaching demonstration.
- Persistent system/light/dark themes, reduced motion, keyboard controls, native modal navigation.

## Structure

```text
src/
  app/            Routes, metadata, responsive and print CSS
  components/     Shared UI, navigation, diagrams, interactive controls
  content/        Public profile, projects, experience, education, research, skills
  lib/            Metadata, trusted origin selection, sorting algorithm
  types/          Strongly typed content model
scripts/          Privacy and visual review tools
tests/e2e/        Production browser/accessibility tests
.github/workflows/ci.yml
```

## Content management

Edit src/content. Project follows src/types/portfolio.ts. Use unique stable slugs and YYYY-MM dates. Archive order is completion month descending, then slug ascending. featuredProjects defines an independent curated order.

Only add verified githubUrl, liveUrl, and publicationUrl values when you have permission to share them. Missing optional links and technologies are not rendered. No source/demo URLs were invented. Sparse case studies remain short rather than imply unsupported responsibilities or results.

Theme tokens and layouts live in src/app/globals.css. Monogram geometry is shared visually between the navigation/footer, favicon, and social image. The application works without a downloadable PDF; add a PDF link only after approving a sanitized public document.

## Privacy and security

Contact uses LinkedIn and GitHub; location is exactly United States. No telephone, personal email, residential address, contact form, analytics, external embeds, or private resume is required. Do not add confidential employer material, private datasets, credentials, or identification documents.

.gitignore excludes environment files, build output, private documents, editor settings, test artifacts, and deployment configuration. Keep learning documentation outside this repository. The pattern scanner supplements manual review; it cannot prove all personal or secret information is absent.

next.config.ts sets CSP, frame protection, MIME protection, referrer/permissions policies, and HSTS. Static Next bootstrap scripts require inline execution here, so CSP permits inline script/style while excluding remote scripts, objects, framing, and form submission. This is a documented limitation rather than a nonce-based strict policy. There is no untrusted HTML input. Reassess the approach before adding user-authored content. HSTS takes effect over HTTPS.

Use npm.cmd audit to review dependency advisories; do not run force fixes blindly. Before publication, inspect generated HTML, client assets, public files, source maps, metadata, and staged Git files.

## Testing and quality

Build before running browser tests. The suite covers content, project ordering, filters, all case studies, unknown slugs, themes, mobile navigation, keyboard use, diagrams, sorting, responsive overflow, axe accessibility, headers, privacy patterns, and JavaScript-disabled content.

Responsive testing includes all 15 requested viewport sizes, from 320×568 to 2560×1440. Browser emulation is not physical-device testing. Automated accessibility results are not a claim of complete WCAG compliance.

Performance goals: Lighthouse performance 95+, LCP <2.5s, INP <200ms, CLS <0.1. Local Lighthouse is a laboratory measurement, not field Core Web Vitals. No tracking is installed to collect real-user data.

## GitHub preparation

The repository is intended to start private. Do not create a remote, push, or publish without explicit authorization. No license covering personal content has been added.

Before any first commit:

```powershell
git status --short
git diff --check
git ls-files
git config --get user.email
```

Inspect the email result privately. Use an approved GitHub no-reply identity; change only repository-local settings when authorized, never global settings automatically. Inspect git diff --cached and git diff --cached --stat before committing. Never stage private documents, notes, test recordings, build output, or environment files.

After authorization, sign into the intended GitHub account, create a private repository named yasesvi-portfolio, and use the exact remote URL supplied by GitHub. Push only reviewed changes. Never force-push or rewrite history.

CI uses read-only repository permissions and nonpersistent checkout credentials. It installs the lockfile, validates code/build, installs browser engines, and runs production browser tests. The hosted workflow remains unverified until an authorized push actually runs it.

## Vercel deployment

Publishing requires explicit authorization. Use a free plan only if eligible under Vercel's current terms; do not enable paid features or purchase a domain.

1. Authenticate with GitHub in the browser and create the authorized private repository.
2. Review files and author identity, commit reviewed content, connect the exact remote, and push.
3. Authenticate with Vercel and connect GitHub, granting access only to this repository.
4. Import yasesvi-portfolio. Confirm Next.js detection and package.json at the project root.
5. Choose Node 22 LTS. Keep npm ci, npm run build, and default Next.js output handling.
6. Leave SITE_URL unset initially. Enable Vercel's supported system environment variables.
7. Create a branch preview. Preview deployments are noindex and excluded from production sitemap entries.
8. Review every route, public asset, theme, filter, diagram, mobile menu, print view, and security header.
9. After publication authorization, deploy the production branch.
10. Copy the assigned production URL from Vercel. Never guess a hostname.
11. Production builds use VERCEL_PROJECT_PRODUCTION_URL only when VERCEL_ENV=production. Optional SITE_URL must be a verified HTTPS production origin.
12. Inspect page source for correct canonical and Open Graph URLs. Check /sitemap.xml, /robots.txt, /icon.svg, and /social-image.
13. Verify all 12 case studies, /projects, /research, /resume, and an invalid path over HTTPS.
14. Make an authorized reviewed update and confirm GitHub integration automatically creates a deployment.
15. If a regression occurs, select a previously verified deployment in Vercel's history and use rollback/promote. Repeat route and metadata checks afterward.

No database, personal access token in source, custom domain, or DNS setup is needed. No unnecessary vercel.json is supplied.

Without a verified origin, optional absolute metadata is omitted and sitemap entries are empty. Local development remains functional. Canonicals never derive from untrusted request headers or preview URLs. A future verified origin can be configured centrally through SITE_URL.

Official references: [Next installation](https://nextjs.org/docs/app/getting-started/installation), [Vercel system variables](https://vercel.com/docs/environment-variables/system-environment-variables), [deployment management](https://vercel.com/docs/deployments).

## Maintenance

Verify facts and permissions, edit centralized content, run npm run check and npm run test:e2e, inspect affected routes in both themes, review privacy, and inspect the diff before an authorized commit. Preserve stable slugs. Update patent status only with supporting evidence. Add repositories, demos, and a public resume PDF only when supplied and approved.

Review dependency updates deliberately with release notes, supported Node ranges, peer dependencies, and npm audit. Keep package-lock.json committed. Private learning guides and missing-information notes belong in the sibling learning directory, outside this repository and deployment.

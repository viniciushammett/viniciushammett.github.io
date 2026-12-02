# Vinicius Teixeira — Portfolio

Professional portfolio of Vinicius Teixeira, Principal DevSecOps Engineer.

Engineering secure and resilient platforms.

Bridging cloud architecture, site reliability, infrastructure automation and
cybersecurity to build secure, reliable and scalable systems.

Built with React, TypeScript and Vite, with automated deployment to GitHub Pages.

## Stack

- React
- TypeScript
- Vite
- GitHub Actions
- GitHub Pages

## Links

- Portfolio: https://viniciushammett.github.io/
- LinkedIn: https://www.linkedin.com/in/vin%C3%ADcius-teixeira-silva/
- GitHub: https://github.com/viniciushammett

## Local development

Use the existing dependencies with Node.js 22.12 or later in the Node 22 series.

```bash
npm run dev
```

The homepage presents the professional identity, verified metrics, engineering
work, capabilities, experience, About, engineering principles and contact, in
that order. Historical job titles, existing project summaries and professional
metrics are preserved.

The latest experience entry is Principal DevSecOps/SRE Engineer at CI&T,
December 2025 – August 2026, Remote, using details supplied directly by the
portfolio owner from LinkedIn. It is a completed employment period. The three
historical roles retain their descriptions and highlights, with metadata shown
only where verified details were supplied. The Hero remains Principal DevSecOps
Engineer, and Person structured data stays employer-neutral rather than implying
ongoing CI&T employment.

The security case is selected for the local production release candidate. Its
featured card and static article are included in both build modes. The unfinished
GKE case remains visible only in local development and the local build:

- `/case-studies/gke-modernization/` — Cloud Platform Modernization on GKE
- `/case-studies/enterprise-security-assessment/` — Enterprise Security Assessment & Remediation (original illustrative case inspired by HTB Academy training)

The GKE narrative remains an unfinished placeholder. The security article is an
original English illustrative case, promoted to `published` build status for the
local release candidate. This does not commit, upload or deploy the site.
It uses a fictional business-critical public application and overprivileged
service identity to explain proposed ownership, security/reliability acceptance,
controlled rollout and recovery decisions. The HTB Academy path completion is
explicitly labeled as December 2026; it is not a remediation completion date.
The scenario and architecture are independent of the laboratory topology and
are not observed findings. No implemented controls or remediation results are
claimed, and the article is not an official HTB assessment or client engagement.

Unknown document URLs return the custom 404 page. Navigation uses native anchors;
there is no client-side routing dependency or SPA fallback.

## Static builds and validation

```bash
npm run lint
npm run typecheck
npm run build
npm run validate
npm run preview
```

`npm run build` generates HTML in `dist/`, including the homepage, security case,
custom `404.html`, page metadata and a sitemap. It excludes the development-only
GKE case from HTML, client content and the sitemap. It validates the artifact before
finishing. The existing GitHub Pages workflow continues to build and deploy
only this production output.

For a separate, non-publishable build containing the development case studies:

```bash
npm run build:local
npm run validate:local
npm run preview:local
```

This writes `dist-local/`, leaving `dist/` untouched. Do not publish `dist-local/`.
Development pages are marked `noindex, nofollow` and excluded from the sitemap.
Both preview commands serve static files without a homepage fallback for missing
routes. A basic static server can also verify the generated directory structure:

```bash
python3 -m http.server 4173 --directory dist-local
```

Open each case URL directly and refresh it. Verify the mobile menu, links back to
homepage sections, and browser console for hydration errors. The Python server
returns a standard 404 for missing files; it does not load the custom document.

### Why preview originally displayed a generic HTTP 404

Vite's built-in preview middleware serves existing files, resolves HTML paths,
then ends unmatched requests with HTTP 404 and an empty body. It does not
automatically use `404.html`. With `appType: "mpa"`, there is deliberately no
fallback to the homepage. An empty error body can appear as the browser's generic
HTTP error screen; it does not mean the generated 404 document is missing.

The portfolio now adds a small preview-only middleware after Vite's static-file
resolution. Missing HTML document requests receive the generated `404.html`
with HTTP **404**, for both production and local preview. Valid pages continue
through Vite normally; missing assets retain Vite's standard 404 response. There
is no redirect, homepage rewrite or SPA fallback. Request the document with:

```bash
curl -i -H 'Accept: text/html' http://localhost:4173/missing-page/
```

GitHub Pages independently selects the uploaded root `404.html` for missing
paths; it does not execute the Vite middleware. Python's basic static server also
does not execute it. See [Vite preview documentation](https://vite.dev/guide/static-deploy.html)
and [GitHub Pages custom 404 documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

## Architecture

- `src/pages/HomePage.tsx` composes the homepage in the approved section order.
- `ApplicationLayout` shares the existing header, main landmark and footer.
- `src/routes.ts` defines paths and metadata for both rendering and hydration.
- `src/types/caseStudy.ts` defines the reusable case study content contract.
- `src/data/caseStudies.ts` separates publishable records from local placeholders.
- `src/data/caseStudies/enterpriseSecurityAssessment.ts` contains the typed
  security article, illustrative risks, proposed roadmap and reference diagram
  data. The approved security case is included in production; only the unfinished
  GKE case remains behind the development-only build gate.
- `src/components/CaseStudy/` provides reusable topic, acceptance-checklist,
  rollout-step, risk/remediation, roadmap and SVG figure renderers. Article
  navigation uses native fragment links.
- `src/entry-server.tsx` renders React with existing React DOM APIs at build time.
- `src/seo/metadata.ts` generates escaped document metadata.
- `src/config/site.ts` holds the approved professional identity and SEO defaults.
- The Hero and Contact expose LinkedIn and GitHub links. No CV or email address
  has been invented; these remain future content inputs.
- `scripts/build-site.mjs` builds browser and temporary rendering bundles, then
  writes the static documents and sitemap. `dist-ssr/` is never deployed.
- `scripts/verify-site.mjs` checks route files, rendered content, unique metadata,
  canonical URLs, sitemap membership, internal references and social image sizes.

The validator also checks the four-stage delivery lifecycle, six engineering
principles, security article sections, six risk/control/validation entries,
accessible SVG labeling, unique IDs and article navigation targets. It also
checks the five proposed ownership roles, six scenario acceptance criteria,
ten rollout steps, recovery safeguard and four roadmap phases. Required,
unnecessary and monitoring links use text plus solid, dashed and dotted lines.
Production checks require the security article, its public card, indexable
metadata and sitemap entry. They reject GKE case content and development notices
in emitted HTML and JavaScript. Audit-event acceptance permits policy-version
evidence from the event where supported, or from correlation with versioned
change records and the applicable deployment window and rollout scope.

The security case was explicitly selected for the local release candidate.
Future case promotions require explicit approval; committing, pushing and
deploying the candidate remain separate actions. Do not promote development
placeholders. The root base path remains `/` for the GitHub Pages user site.

Pull requests targeting `main` run lint, type checks, both builds and artifact
validation. The PR workflow has read-only repository permissions and no deployment
steps. The production deployment workflow is unchanged.

## Accessibility and social sharing

The shared layout includes a skip link to the focusable main landmark. The mobile
navigation uses a native disclosure button with `aria-expanded`, `aria-controls`
and a genuinely hidden closed state. Escape closes it and returns focus to the
button. Switching to desktop closes it and moves focus to desktop navigation if
needed. The menu is not a modal and does not trap focus.

Subtle text is brighter, purple action buttons use darker backgrounds for text
contrast, and reduced-motion preferences disable smooth scrolling and decorative
motion. The original dark surfaces and purple accent remain.

The Engineering System panel is explicitly a conceptual model: Developer →
Secure Delivery → Cloud Platform → Production, with Platform, Reliability, Cloud
and Security capability groups. Its lifecycle is an ordered list, and the
sixth principle makes security an engineering concern at every layer.

The security article uses a native, token-styled inline SVG with a title,
description, visible illustrative caption and a full text alternative. The
diagram scrolls within a keyboard-focusable region on narrow screens to retain
readable labels without widening the page. No diagramming dependency or public
diagram asset was introduced; the approved security case's inline diagram is
included in its production HTML and browser bundle.

Homepage metadata, Person structured data and the manifest use the approved
Principal DevSecOps identity. The social preview uses `public/social/portfolio-v2.png`
(1200 × 630), with its original editable SVG source beside it. All Open Graph
and Twitter image references use this active PNG. The unused legacy artwork was
removed during release candidate asset cleanup.
The PNG can be re-exported from the SVG with an SVG editor; it is a checked-in
asset and does not add a build dependency. The export used here was:

```bash
gdk-pixbuf-thumbnailer -s 1200 public/social/portfolio-v2.svg public/social/portfolio-v2.png
```

## Release candidate content and asset audit

The complete production inventory contains 12 files: three HTML documents, the
JavaScript and CSS bundles, sitemap, robots file, manifest, `.nojekyll`, favicon,
and the active social SVG/PNG pair.

The article, inline SVG, metadata, browser bundle and source-backed graphics
were reviewed for restricted HTB material and sensitive content. No HTB flags,
laboratory credentials, module solutions, exploitation commands or payloads,
laboratory topology, proprietary training screenshots or sensitive organizational
data were found. Public identity and profile links are the intended portfolio
content. Automated scans found no matching flags, private keys, AWS access-key
identifiers, credential-bearing URLs, private addresses or embedded image/data
payloads. The active PNG has no text/EXIF metadata chunks or appended data. These
checks supplement source and visual review; they do not establish third-party
asset provenance.

The active `social/portfolio-v2.svg` was authored for this portfolio, and its PNG
was exported from that source during this work. The favicon is a small geometric
monogram in the repository. The inline architecture diagram is original typed
data and SVG, independent of HTB laboratory material.

**Provenance blocker resolved:** the legacy `public/og-image.png` had no runtime
source, metadata, generated-page or active documentation references; only the
audit history named it. Its original source and usage-rights record could not
be established, so the unused file was removed rather than assumed authorized.
Clean production and local builds no longer contain it. The active PNG and its
original SVG are unchanged. Artifact validation rejects reintroduction of the
legacy file and verifies that Open Graph, secure image URL and Twitter image
references all use `social/portfolio-v2.png`.

For local production review:

```bash
npm run build
npm run validate
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173/` and
`http://127.0.0.1:4173/case-studies/enterprise-security-assessment/`.
The GKE case URL and unknown document URLs should return the custom HTTP 404.
`npm run preview:local` serves the separate build with the GKE placeholder.

---

Built by Vinicius Teixeira.

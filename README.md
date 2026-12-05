# Akanksha Sharma — Developer Portfolio

An editorial portfolio built around real project evidence: MarketPulse, AI Agent Platform, Occasio, and TaskFlow. Ink surfaces, lime accents, contrasting sans/serif typography, and a layered product workspace give the site a distinct identity. The page moves through selected work, toolkit, about/education, and direct contact.

## Run

Use Node.js 22.13+ within the 22.x release line and npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run typecheck
npm start
```

The production build statically exports to `out/`. `npm start` serves that output with correct image/font/PDF MIME types and real 404 responses. The build explicitly uses webpack to avoid the environment's Turbopack worker/port failure. Both Geist fonts are local, licensed under the bundled SIL OFL, so builds do not fetch Google Fonts.

## Content and architecture

- `src/app/page.tsx`: server-rendered hero, work, toolkit, education/about, and contact sections.
- `src/data/portfolio.ts`: identity, verified project descriptions, stacks, demo/source URLs, and toolkit groups.
- `src/types/index.ts`: project content contract, including screenshot provenance.
- `src/components/project-card.tsx`: actual interface capture, source/demo actions, and native expandable engineering notes.
- `src/components/navigation.tsx`: responsive disclosure navigation, active-section tracking, outside-click closing, and Escape focus return.
- `src/components/experience.tsx`: progressive reveal enhancement, frame-coalesced scroll progress, persisted motion controls, and accessible copy-email feedback.
- `src/components/ui.tsx`: shared links, résumé viewing/downloading, headings, and social actions.
- `src/app/globals.css`: design tokens, responsive layouts, hover/focus states, and reduced-motion rules.
- `public/resume.pdf`: the existing `Akanksha-Resume.pdf` supplied in the local Downloads folder, preserved unchanged.

Static content remains server rendered. Animation uses CSS transforms/opacity and IntersectionObserver rather than a scrolling/animation library. Offscreen content is visible without JavaScript; mobile navigation has a no-JavaScript fallback. System reduced-motion settings override animation, and a persistent footer control pauses motion. Clipboard failure leaves a direct mail link and manual-copy instructions.

The résumé is an existing document, not a newly audited technical specification. Current repository evidence takes precedence for portfolio project stacks and scope; review the PDF separately when updating résumé claims.

## Project evidence

See [project evidence](docs/project-evidence.md) for exact repositories, deployment URLs, capture provenance, and verification limits. Screenshots are real application renders, not generated mockups. AI Agent Platform and TaskFlow use isolated local/test workspaces, labeled beside their captures. MarketPulse and Occasio were captured from the live deployments. All images are compressed local WebP files; project screenshots total approximately 303 KiB.

## Production origin

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS production origin before building. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used as a fallback. This enables canonical metadata, social preview URLs, Person URL, and sitemap entries. No production origin is invented when neither value exists; local builds omit absolute social images and return an empty sitemap. The social preview asset is included at `public/images/social-preview.png`.

Deploy `out/` to a static host and configure unknown routes to return `404.html` with a 404 status. GitHub Actions runs lint, build, and typecheck on pushes and pull requests. A GitHub push alone does not prove deployment success.

## Browser QA

A repeatable integration runner uses the installed Google Chrome and an isolated profile, serves the real production export on loopback, and saves artifacts under `/tmp/portfolio-qa-*`:

```sh
npm run build
npm run test:browser
# Optional automated accessibility audit; provide a local axe-core script:
PORTFOLIO_AXE_PATH=/tmp/portfolio-axe.min.js npm run test:browser
```

Use `CHROME_BIN` if Chrome is installed elsewhere. The runner checks 320, 375, 390, 768, 1024, and 1440 pixel widths; horizontal overflow; internal destinations; project disclosures; mobile navigation; Escape focus return; persisted pause/reduced-motion behavior; clipboard; reflow; server-rendered content without JavaScript; asset MIME types; and a real missing-route 404. It captures desktop/mobile sections and reports browser exceptions. When axe-core is supplied, it audits the full page at mobile/desktop widths with all reveal content visible through reduced-motion mode.

Local timing measurements are lab observations, not field Core Web Vitals or a guaranteed Lighthouse score. Physical-device, exhaustive screen-reader, and authenticated project backend audits are separate from this portfolio QA.

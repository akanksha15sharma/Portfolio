# Akanksha Sharma — Developer Portfolio

A light/dark editorial portfolio built around real project evidence: FlowCraft, TaskFlow, Occasio, and Job Portal. Ink surfaces, lime accents, contrasting sans/serif typography, and an interactive developer canvas give the site a distinct identity. Light mode uses mineral-white surfaces and forest-green text accents; dark mode retains the ink-and-lime palette. The page moves through selected work, toolkit, about/education, and direct contact.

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
- `src/components/project-card.tsx`: featured-project styling, key features, source/demo actions, and native engineering disclosures.
- `src/components/project-preview.tsx`: screenshot selection and accessible full-size native dialog.
- `src/components/navigation.tsx`: responsive disclosure navigation, active-section tracking, outside-click closing, and Escape focus return.
- `src/components/hero-studio.tsx`: interactive Interface/Blueprint views, code-native circuit illustration, and bounded pointer depth.
- `src/components/theme-toggle.tsx` and `src/lib/theme.ts`: system-aware light/dark preferences, local persistence, cross-tab updates, and an inline pre-paint bootstrap.
- `src/components/skill-icon.tsx`: real technology icons with one-time reveals and hover reactions.
- `src/components/experience.tsx`: progressive reveal enhancement, frame-coalesced scroll progress and subtle desktop parallax, persisted motion controls, and accessible copy-email feedback.
- `src/components/ui.tsx`: shared links, résumé viewing/downloading, headings, and social actions.
- `src/app/globals.css`: design tokens, responsive layouts, hover/focus states, and reduced-motion rules.
- `public/resume.pdf`: the latest owner-supplied root `Resume.pdf` (8 December 2026), copied byte-for-byte; the source stays local and Git-ignored.

Static content remains server rendered. Animation uses CSS transforms/opacity and IntersectionObserver rather than a scrolling/animation library. Offscreen content is visible without JavaScript; mobile navigation has a no-JavaScript fallback. System reduced-motion settings override animation, and a persistent footer control pauses motion. Clipboard failure leaves a direct mail link and manual-copy instructions.

The owner-supplied résumé is authoritative. Both View Resume and Download Resume serve `/resume.pdf`. Replace that public file with the latest supplied PDF without regenerating or editing it. The optional legacy `scripts/generate-resume.mjs` creates a separate draft under `/tmp/` by default and does not overwrite the supplied PDF.

## Project evidence

See [project evidence](docs/project-evidence.md) for repositories, verified deployment URLs, screenshot provenance, and current limits. FlowCraft leads the four-project collection with a **Completed** badge, a larger layout, and overview/editor/execution views. Every card includes its confirmed stack and key frontend features.

Project previews use real compressed WebP captures, including genuine mobile views of FlowCraft and TaskFlow. Device framing follows the capture’s actual dimensions; desktop images are not presented as responsive phone captures. The next image is decoded before selection changes, with stale-request protection and readable error feedback. Screenshot selection, animated transitions, original-size zoom, and a native dialog support mouse, touch, and keyboard; Escape closes the dialog and returns focus. No remote iframe is loaded. The hero and toolkit also focus on the frontend collection.

FlowCraft, TaskFlow, and Occasio have verified live demos. FlowCraft’s source and production URL are confirmed by GitHub metadata and HTTP/browser checks. Its refreshed screenshots show actual template runs on the published application. Job Portal’s published GitHub homepage is now verified at `https://job-portal-eta-pied-67.vercel.app/`; its card includes Live and GitHub actions.

## Appearance and portrait

The header toggle selects light/dark appearance. With no saved choice, the system color scheme applies; explicit choices persist and take precedence. An inline script sets the root theme before the first frame, with hydration suppression limited to that expected root-attribute difference. Storage failures preserve usable session behavior. Theme colors use shared semantic roles across cards, dialogs, controls, and text.

The supplied portrait is served from `public/images/akanksha-profile.webp`, configured through `portfolio.photo`. It is resized and WebP-compressed for the existing 62 × 72 portrait frame. The original `Ak.png` remains local and is Git-ignored; only the optimized, metadata-free asset is published.

Pointer depth is limited to 5px horizontally/4px vertically and scroll depth to 22px, updated only on input frames. Coarse pointers and reduced-motion preferences suppress parallax. Skill icons reveal once and react on hover; no continuous icon spinning or background animation is introduced. Native dialogs retain keyboard focus, Escape closure, focus return, and original-size image scrolling.

## Production origin

The verified production origin is https://portfolio-inky-two-10.vercel.app. It is the default for canonical metadata, social preview URLs, Person URL, robots, and sitemap entries in every build. `NEXT_PUBLIC_SITE_URL` can override it when moving to a new production domain; preview deployment aliases are deliberately not used as the fallback.

The 1200 × 630 PNG at `public/images/akanksha-social-preview.png` includes the owner's portrait, name, role, and current projects. Open Graph and large-image Twitter cards use absolute image URLs. Next.js file conventions provide an SVG icon, a multi-size ICO favicon, and a 180 × 180 Apple icon. Regenerate these static assets with `node scripts/generate-brand-assets.mjs` (Chrome required). Sharing platforms cache previews; previously shared messages may retain older cards.

Deploy `out/` to a static host and configure unknown routes to return `404.html` with a 404 status. GitHub Actions runs lint, build, and typecheck on pushes and pull requests. A GitHub push alone does not prove deployment success.

## Browser QA

A repeatable Playwright Core integration runner uses the installed Google Chrome and isolated desktop/touch contexts, serves the real production export on loopback, and saves artifacts under `/tmp/portfolio-qa-*`:

```sh
npm run build
npm run test:browser
# Optional automated accessibility audit; provide a local axe-core script:
PORTFOLIO_AXE_PATH=/tmp/portfolio-axe.min.js npm run test:browser
```

Playwright Core is a development-only dependency and does not download or bundle a browser with the site. Use `CHROME_BIN` if Chrome is installed elsewhere. The runner checks saved/system themes and first-frame theme restoration; Interface/Blueprint switching; bounded parallax; actual mobile device mockups; decoded screenshot switching, native dialog focus/closure, original-size zoom, and 320, 375, 390, 768, 1024, and 1440 pixel widths; horizontal overflow; internal destinations; project disclosures and gallery/modal interaction; mobile navigation; Escape focus return; persisted pause/reduced-motion behavior; clipboard; reflow; server-rendered content without JavaScript; asset MIME types; and a real missing-route 404. It captures desktop/mobile sections and reports browser exceptions. When axe-core is supplied, it audits both themes, the hero blueprint, and expanded dialogs at mobile/desktop widths, with all reveal content visible through reduced-motion mode. Audits wait for entrance/theme transitions to settle.

Local timing measurements are lab observations, not field Core Web Vitals or a guaranteed Lighthouse score. Physical-device, exhaustive screen-reader, and authenticated project backend audits are separate from this portfolio QA.

## Dependency verification

The current toolchain includes compatible transitive patches for cross-spawn 7.1.2 and minimatch 11.0.10. The final npm audit reports zero vulnerabilities for this portfolio dependency tree. This is dependency evidence, not a penetration-test claim for the showcased projects.

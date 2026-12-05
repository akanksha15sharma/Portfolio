# Redesign verification

6 December 2026, local production export (`next build --webpack`).

| Check | Result |
| --- | --- |
| ESLint | Pass, zero errors/warnings |
| Strict TypeScript | Pass |
| Production build/static export | Pass |
| Diff whitespace validation | Pass |
| Chrome at 320, 375, 390, 768, 1024, 1440 px | Pass, no document-wide horizontal overflow |
| Internal links, single H1, four project cards | Pass |
| Mobile disclosure, link selection, Escape and focus return | Pass |
| Project engineering disclosures | Pass |
| Pause preference and reload persistence | Pass |
| System reduced motion and reveal visibility | Pass |
| Email clipboard and live feedback | Pass |
| Reflow at 720 × 480 | Pass |
| No-JavaScript server-rendered project visibility | Pass |
| Résumé, local font, WebP delivery and MIME types | Pass |
| Missing-route HTTP status | 404 |
| Axe-core 4.10.3, mobile + desktop, WCAG A/AA and best practices | Zero detected violations |
| Browser exceptions/console errors | None detected |
| Four demos + four GitHub repositories | All eight checked endpoints returned HTTP 200 |

The browser runner blocked external HTTPS resources while testing the portfolio, verifying that its local assets and fonts do not require third-party requests. Project demos were checked separately with network access. The automated accessibility audit exposed all reveal content using reduced-motion mode; it is not a substitute for an exhaustive screen-reader audit.

The isolated local Chrome run observed CLS 0 at 390 and 1440 px and LCP at 248 ms and 348 ms respectively. These are unthrottled local lab observations, not representative mobile-network measurements, Lighthouse scores, or field Core Web Vitals. No performance score is claimed.

Temporary screenshots and results: `/tmp/portfolio-qa-P6y7kp`. Run `npm run test:browser` after a successful build to generate fresh artifacts. Supply `PORTFOLIO_AXE_PATH` to a local axe-core script to repeat the accessibility scans.

No authenticated AI generation, production account creation, deployment of the portfolio, or physical-device testing was performed. The final production origin must be supplied at build time for canonical/social URLs and sitemap entries (Vercel's production-domain environment value is also supported).

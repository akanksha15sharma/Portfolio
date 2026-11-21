# Akanksha Sharma — Frontend Portfolio

A complete responsive portfolio built with Next.js App Router, strict TypeScript, Tailwind CSS, Manrope via next/font, and Lucide. Server Components render the content; only the navigation requires client JavaScript. Native details elements provide the accessible FAQ. CSS handles motion and respects reduced-motion preferences.

## Run locally

Requires Node.js 20.9+ and npm.

```sh
npm install
cp .env.example .env.local
npm run dev
npm run typecheck
npm run lint
npm run build
npm start
```

The project exports static production files to `out/`. For static preview use `npx serve out`. `npm start` uses the included dependency-free Node static server with correct MIME types, path validation, and a real 404 response. It requires a successful production build first.

## Content and verification

Edit `src/data/portfolio.ts` to update identity, skills, project descriptions, FAQ, and learning milestones. Add verified email and LinkedIn URLs to enable their links. Add a real resume to `public/resume.pdf` and set `portfolio.resume` to `/resume.pdf`; resume controls appear automatically. No resume is fabricated or included.

Projects have optional `github`, `demo`, and `image` fields; unavailable links are hidden. Add actual screenshots under `public/images/`, then set the image path to render with next/image. Existing covers are CSS illustrations explicitly labeled as placeholders. Project summaries and technology suggestions came from the brief and have not been checked against project code. Verify the code before updating `verified` or adding detailed implementation claims. The featured case study clearly describes design intent and review goals. Education dates are learning-stage labels until real dates are supplied. Availability is false and not displayed. No form, employment, metrics, testimonials, or achievements are invented.

Set `NEXT_PUBLIC_SITE_URL` to your HTTPS production origin (without trailing slash) before building. This enables canonical metadata, Person URL, robots sitemap reference, and sitemap entries. Open Graph and Twitter text metadata are included; add a real social preview image if desired.

## Architecture

- `src/app`: page, layout, global tokens, metadata routes, favicon, 404
- `src/components`: navigation, reusable heading/actions/socials, project cards
- `src/data/portfolio.ts`: typed editable content
- `src/types`: shared Project type
- `public/images`: actual project screenshots when available

The static host must serve `out/404.html` for unmatched routes. Images are rendered using next/image with static-export-compatible unoptimized mode; supply appropriately compressed local screenshots. The Google font is optimized at build time. No animation dependency is required.

## Validation

Run typecheck, ESLint, and build after editing. Check keyboard focus, mobile navigation, Escape handling, FAQ toggles, real downloads, and external URLs before public launch. Lighthouse targets require measurements on the final deployment and are not guaranteed.

## Current environment verification

Source checks passed for internal anchor destinations, required navigation section IDs, one H1, strict TypeScript configuration, and static-server JavaScript syntax. Dependency installation failed because registry.npmjs.org could not be resolved (EAI_AGAIN). TypeScript, project ESLint, production build, visual browser QA, external-link reachability, and Lighthouse remain unverified. Source synchronization/publication also failed because git.chatgpt-team.site could not be resolved. No deployment is claimed. Supplied GitHub and LeetCode URLs are used verbatim.

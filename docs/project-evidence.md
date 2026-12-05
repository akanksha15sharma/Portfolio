# Featured project evidence

Reviewed on 6 December 2026 (Asia/Kolkata). Local source manifests and implementation documentation were inspected. The public GitHub API's repository metadata corroborated deployment URLs. All four demo endpoints and all four source repositories returned HTTP 200 during final link verification.

| Project | Source | Live demo | Stack confirmed from source |
| --- | --- | --- | --- |
| MarketPulse | [Market-pulse](https://github.com/akanksha15sharma/Market-pulse) | [Open](https://market-pulse-five-sand.vercel.app/) | React, TypeScript, Express, Prisma, PostgreSQL, shared Zod contracts |
| AI Agent Platform | [AI-Agent-Platform](https://github.com/akanksha15sharma/AI-Agent-Platform) | [Open](https://ai-agent-platform-eta-red.vercel.app/) | React, JavaScript, Express, Mongoose/MongoDB, Gemini |
| Occasio | [AI-Events-Organiser](https://github.com/akanksha15sharma/AI-Events-Organiser) | [Open](https://ai-events-organiser-six.vercel.app/) | Next.js, TypeScript, React, Tailwind CSS |
| TaskFlow | [TaskFlow](https://github.com/akanksha15sharma/TaskFlow) | [Open](https://taskflow-iota-two-78.vercel.app/) | React, TypeScript, Zustand, dnd-kit, Recharts |

## Screenshot provenance

- **MarketPulse:** live public market overview captured at 1440 × 960 in isolated Chrome. The actual TradingView chart rendered. No invented price series was added.
- **AI Agent Platform:** the deployed sign-in screen rendered after its session check. The dashboard screenshot comes from the real project's existing `client/src/tests/browser/harness.jsx`, compiled from a temporary copy of the source and rendered at 1440 × 960 with its existing isolated test agents. Its data and API status are test fixtures, not evidence of production backend health. The visible portfolio caption identifies this as a local test workspace.
- **Occasio:** live public landing page captured at 1440 × 960. Existing project photographs are part of the deployed interface; the portfolio does not present them as original portfolio photography.
- **TaskFlow:** `docs/screenshots/dashboard-dark.png` from the project's documented local production-build browser verification. Its records were created for verification rather than preloaded into new users' workspaces. The visible caption identifies the local production/test workspace.

Screenshots were compressed as WebP without changing interface content. Source PNGs and live-capture logs are kept in temporary QA artifacts rather than committed as duplicate assets.

## Scope and limits

HTTP availability verifies a reachable deployment, not every authenticated flow. AI Agent Platform generation requires an account and an available backend/model provider. No production account was created for this review. Free services can cold-start.

MarketPulse's native feeds and alerts are disabled pending provider permissions; it uses official TradingView displays. Occasio is a frontend/browser-local planning demo, with a template planner rather than real model generation. TaskFlow is a browser-local personal workspace, without server synchronization or real-time collaboration. These distinctions are stated in each card's engineering disclosure.

Email, LinkedIn, institution, degree, and education dates were read from the user's existing local résumé. The PDF was copied unchanged. Its older project claims were not used to override the current repositories.

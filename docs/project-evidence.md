# Featured frontend project evidence

Reviewed on 6 December 2026 (Asia/Kolkata). The showcase contains FlowCraft, TaskFlow, Occasio, and Job Portal. Features and stacks come from the actual source and package manifests; screenshots are application renders.

| Project | Source | Live demo | Confirmed stack |
| --- | --- | --- | --- |
| FlowCraft · Completed · Main feature | [FlowCraft](https://github.com/akanksha15sharma/FlowCraft) | [Open](https://flow-craft-two.vercel.app/) | React, TypeScript, React Flow, Zustand, native IndexedDB, Zod, Tailwind CSS, Vite |
| TaskFlow | [TaskFlow](https://github.com/akanksha15sharma/TaskFlow) | [Open](https://taskflow-iota-two-78.vercel.app/) | React, TypeScript, Zustand, dnd-kit, Recharts |
| Occasio | [AI-Events-Organiser](https://github.com/akanksha15sharma/AI-Events-Organiser) | [Open](https://ai-events-organiser-six.vercel.app/) | Next.js, TypeScript, React, Tailwind CSS |
| Job Portal | [Job-Portal](https://github.com/akanksha15sharma/Job-Portal) | [Open](https://job-portal-eta-pied-67.vercel.app/) | React, JavaScript, React Router, Tailwind CSS, Vite |

## FlowCraft implementation review

The latest package manifest and source confirm React Flow for graph editing, Zustand for editor commands/history, Zod for validated domain and clipboard contracts, and native IndexedDB repositories for transactional persistence. The framework-independent runner validates immutable workflow snapshots, emits ordered node events, accepts cancellation, and delegates typed node execution. Revision checks detect conflicting writes. Execution records, templates, searchable history, snapshot reruns, autosave, import/export and reviewed backup/restore are implemented.

The Completed badge reflects the owner's completion instruction. Featuring is a separate boolean, so completion state does not control card layout or hero selection. Browser-local execution is presented accurately: workflows require the open tab, HTTP nodes follow browser CORS policies, and no backend, hosted scheduler, or cloud synchronization is claimed.

## Live verification and new captures

GitHub's public repository metadata now lists `https://flow-craft-two.vercel.app` as the homepage, matching the configured Git remote. Both the repository and demo returned HTTP 200.

An isolated Chrome context opened the actual production demo. It created a copy of the lead-routing template, arranged and saved its graph, executed its JSON sample, and inspected recorded node output containing the expected sales route. It then created and ran the order-total template and verified the dashboard showed two workflows and two saved executions. No page exceptions occurred. These actions used only the disposable browser's IndexedDB; no server account, external HTTP action, or existing user workspace was used.

Fresh dashboard, editor and execution PNGs were captured from that session and converted to local WebP assets without modifying interface content. Dashboard capture: 1440 × 1000. Editor: 1440 × 2396. Execution: 1440 × 1986. Full-height views can be scrolled or inspected at original size in the portfolio's keyboard-accessible preview dialog. Raw captures were stored temporarily at `/tmp/portfolio-flowcraft-live`; temporary artifacts can expire. Compressed product captures are retained in `public/images/`.

## Other capture provenance

- **FlowCraft mobile:** the genuine 390 × 3008 mobile-editor capture from the project’s documented local product gallery. It is shown inside a phone frame; it is not a resized desktop render.
- **TaskFlow:** documented local production-build dashboard, Kanban, and 375 × 3416 mobile captures with records created for browser verification. Captions identify the local test workspace.
- **Occasio:** the verified live public homepage capture retained from the prior redesign. Photography is part of the deployed application's interface.
- **Job Portal:** genuine local production-build homepage and job-search captures. Listings are illustrative; browser-local applications are not submissions to employers. On 10 December 2026, its GitHub homepage was confirmed as `https://job-portal-eta-pied-67.vercel.app/` and checked live; the earlier screenshots remain local-build captures.

No remote iframe is loaded by the portfolio. The downloadable résumé is the latest owner-supplied `Resume.pdf` (8 December 2026), published unchanged. The optional résumé generator creates a separate draft and does not replace it.

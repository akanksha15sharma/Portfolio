import type { Project } from "@/types";

export const portfolio = {
  name: "Akanksha Sharma",
  role: "Frontend Developer",
  photo: "/images/akanksha-profile.webp",
  email: "akankshasharma15082005@gmail.com",
  linkedin: "https://www.linkedin.com/in/akanksha-sharma-40a185303/",
  github: "https://github.com/akanksha15sharma",
  leetcode: "https://leetcode.com/u/Akanksha1508/",
  resume: "/resume.pdf",
  education: "B.Tech in Computer Science and Engineering",
  college: "JSS Academy of Technical Education, Noida",
  educationDates: "2023 — 2027",
  location: "Noida, India",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "")
  ).replace(/\/$/, ""),
};

export const projects: Project[] = [
  {
    id: "flowcraft",
    title: "FlowCraft",
    status: "Completed",
    featured: true,
    category: "FEATURED PROJECT / VISUAL WORKFLOW BUILDER",
    description:
      "A visual workflow builder that turns connected nodes into real JSON processing. Design a graph, run it in the browser, and inspect the data at every step.",
    tags: [
      "React",
      "TypeScript",
      "React Flow",
      "Zustand",
      "IndexedDB",
      "Zod",
      "Tailwind CSS",
      "Vite",
    ],
    features: [
      "Visual editing with branching, graph validation, undo/redo, and auto-layout",
      "Client-side JSON processing, cancellation, and inspectable node outputs",
      "Reusable templates, autosave, and conflict-aware IndexedDB storage",
      "Execution history, snapshot reruns, and reviewed backup/restore",
    ],
    accent: "#c0ef82",
    accentLight: "#426a17",
    github: "https://github.com/akanksha15sharma/FlowCraft",
    demo: "https://flow-craft-two.vercel.app/",
    screenshots: [
      {
        src: "/images/flowcraft-dashboard.webp",
        alt: "FlowCraft overview showing two locally created workflows and their successful executions",
        label: "Overview",
        width: 1440,
        height: 1000,
      },
      {
        src: "/images/flowcraft-editor.webp",
        alt: "FlowCraft visual editor with a lead-qualification workflow, conditional branches, and typed node settings",
        label: "Editor",
        width: 1440,
        height: 2396,
        position: "center 43%",
      },
      {
        src: "/images/flowcraft-execution.webp",
        alt: "FlowCraft execution timeline with recorded node statuses and JSON output from a real local run",
        label: "Execution",
        width: 1440,
        height: 1986,
        position: "center 30%",
      },
      {
        src: "/images/flowcraft-mobile.webp",
        alt: "FlowCraft visual workflow editor captured at a real 390-pixel mobile viewport",
        label: "Mobile",
        width: 390,
        height: 3008,
      },
    ],
    capture: "Application captures · real browser-local runs",
    detail:
      "React Flow provides the canvas; Zustand graph commands own edit history. A separate client-side engine validates and executes the graph, while revision-checked IndexedDB repositories retain workflow definitions and immutable run snapshots.",
    scope:
      "A completed frontend application. Workflows execute in the open tab, and HTTP nodes follow browser CORS rules. No backend, hosted scheduler, or cloud synchronization is required or provided.",
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    category: "PRODUCTIVITY / FRONTEND",
    description:
      "A little structure. A lot more focus. A personal workspace with Kanban boards, task tracking, and a dashboard built around your own work.",
    tags: ["React", "TypeScript", "Zustand", "dnd-kit", "Recharts"],
    features: [
      "Project and task management with Kanban interaction",
      "Progress charts, filters, and deadline tracking",
      "Versioned browser storage and validated JSON backups",
    ],
    accent: "#91c6ff",
    accentLight: "#215f96",
    github: "https://github.com/akanksha15sharma/TaskFlow",
    demo: "https://taskflow-iota-two-78.vercel.app/",
    screenshots: [
      {
        src: "/images/taskflow.webp",
        alt: "TaskFlow dark dashboard from the real production build, with records created for browser verification",
        label: "Dashboard",
        width: 1440,
        height: 1771,
      },
      {
        src: "/images/taskflow-kanban.webp",
        alt: "TaskFlow Kanban board showing user-created tasks organized by status",
        label: "Kanban",
        width: 1440,
        height: 1233,
      },
      {
        src: "/images/taskflow-mobile.webp",
        alt: "TaskFlow personal dashboard captured from the real application on a mobile viewport",
        label: "Mobile",
        width: 375,
        height: 3416,
      },
    ],
    capture: "Local production build · test workspace",
    detail:
      "Zustand owns validated workspace state, dnd-kit powers Kanban interactions, and Recharts visualizes progress. Versioned storage and validated JSON backups support recovery and transfer.",
    scope:
      "A personal, browser-local workspace. No server accounts, cloud synchronization, or real-time collaboration.",
  },
  {
    id: "occasio",
    title: "Occasio",
    category: "EVENT PLANNING / FRONTEND",
    description:
      "Every occasion, thoughtfully organized. An event planning interface bringing schedules, attendees, tasks, and budgets into one cohesive workspace.",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    features: [
      "Event creation and editing with calendar navigation",
      "Attendee, task, and budget management screens",
      "Light/dark themes and browser-local workspace state",
    ],
    accent: "#f0b18e",
    accentLight: "#9b4b22",
    github: "https://github.com/akanksha15sharma/AI-Events-Organiser",
    demo: "https://ai-events-organiser-six.vercel.app/",
    screenshots: [
      {
        src: "/images/occasio.webp",
        alt: "Occasio event planning homepage with its workspace preview and event photography",
        label: "Homepage",
        width: 1440,
        height: 960,
      },
    ],
    capture: "Live application capture",
    detail:
      "Next.js App Router separates the public landing page from the workspace. Typed client state supports event editing, calendar navigation, task management, and browser-local persistence.",
    scope:
      "A frontend demo with a browser-local session. The planner uses local templates; no real AI, payments, or email services are connected.",
  },
  {
    id: "job-portal",
    title: "Job Portal",
    category: "CAREER WORKSPACE / FRONTEND",
    description:
      "Find the next move. Keep the search organized. A job discovery interface with useful filters, saved roles, and a personal application tracker.",
    tags: ["React", "JavaScript", "React Router", "Tailwind CSS", "Vite"],
    features: [
      "Keyword, location, salary, and remote-work filters",
      "Saved jobs and application status tracking",
      "Local profiles, job alerts, and employer draft forms",
    ],
    accent: "#b4a3ff",
    accentLight: "#6750a4",
    github: "https://github.com/akanksha15sharma/Job-Portal",
    screenshots: [
      {
        src: "/images/job-portal-home.webp",
        alt: "Job Portal homepage with job search and sample opportunity cards",
        label: "Homepage",
        width: 1440,
        height: 1000,
      },
      {
        src: "/images/job-portal-jobs.webp",
        alt: "Job Portal search interface with job type, experience, salary, and remote-work filters",
        label: "Job search",
        width: 1440,
        height: 1000,
      },
    ],
    capture: "Local production build · illustrative job listings",
    detail:
      "React Router separates discovery, saved jobs, applications, profiles, and employer tools. URL-backed filters make search state shareable, while browser-local storage retains personal activity and drafts.",
    scope:
      "A frontend demonstration using sample vacancies. Application tracking and employer drafts stay in the browser; they are not submissions to employers.",
  },
];

export const featuredProject = projects.find((project) => project.featured)!;

export const skillGroups = [
  {
    title: "Interface engineering",
    description: "From a responsive layout to a stateful application.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML & CSS",
      "Tailwind CSS",
    ],
    evidence: "Interfaces built across the four featured projects.",
  },
  {
    title: "State & interaction",
    description: "Making complex screens feel clear and predictable.",
    skills: [
      "Zustand",
      "React Flow",
      "dnd-kit",
      "React Router",
      "Recharts",
      "IndexedDB",
      "localStorage",
    ],
    evidence:
      "Visual workflows, Kanban boards, filters, and local persistence.",
  },
  {
    title: "Foundations & workflow",
    description: "The tools and thinking that keep a project moving.",
    skills: [
      "C++",
      "Data Structures & Algorithms",
      "Git & GitHub",
      "Vite",
      "Vercel",
      "Responsive design",
    ],
    evidence: "Code, documentation, and problem-solving practice.",
  },
];

import type { Project } from "@/types";

export const portfolio = {
  name: "Akanksha Sharma",
  role: "Frontend Developer",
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
    id: "marketpulse",
    title: "MarketPulse",
    category: "FINANCE / FULL STACK",
    description:
      "A calmer view of the markets. Stock and crypto discovery, private watchlists, and a personal trade ledger in one research workspace.",
    tags: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL"],
    accent: "#b9f276",
    github: "https://github.com/akanksha15sharma/Market-pulse",
    demo: "https://market-pulse-five-sand.vercel.app/",
    image: "/images/marketpulse.webp",
    capture: "Live application capture",
    imageAlt:
      "MarketPulse live market dashboard with asset search and TradingView market displays",
    detail:
      "Shared Zod contracts connect a React frontend to an Express API. Account-owned watchlists and a trade ledger use Prisma and PostgreSQL; the public interface embeds official TradingView charts.",
    scope:
      "Native price feeds and price alerts are disabled in production. Chart availability depends on TradingView.",
  },
  {
    id: "ai-agent",
    title: "AI Agent Platform",
    category: "AI / FULL STACK",
    description:
      "From a prompt to a workflow. A workspace to configure private AI agents, keep conversations organized, and connect agents into sequential workflows.",
    tags: ["React", "JavaScript", "Express", "MongoDB", "Gemini API"],
    accent: "#b4a3ff",
    github: "https://github.com/akanksha15sharma/AI-Agent-Platform",
    demo: "https://ai-agent-platform-eta-red.vercel.app/",
    image: "/images/ai-agent.webp",
    capture: "Local application · test workspace",
    imageAlt:
      "AI Agent Platform dashboard rendered from the real application with isolated test agents",
    detail:
      "A React/Vite client pairs with authenticated Express APIs and Mongoose models. Gemini powers generation, with per-user agents, conversation history, and sequential workflow execution.",
    scope:
      "Agent creation and generation require an account and an available backend/model provider.",
  },
  {
    id: "occasio",
    title: "Occasio",
    category: "EVENT PLANNING / FRONTEND",
    description:
      "Every occasion, thoughtfully organized. An event planning interface bringing schedules, attendees, tasks, and budgets into a cohesive workspace.",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    accent: "#f0b18e",
    github: "https://github.com/akanksha15sharma/AI-Events-Organiser",
    demo: "https://ai-events-organiser-six.vercel.app/",
    image: "/images/occasio.webp",
    capture: "Live application capture",
    imageAlt: "Occasio live event planning homepage and workspace preview",
    detail:
      "Next.js App Router separates the public landing page from the workspace. Typed client state supports event editing, calendar navigation, task management, and browser-local persistence.",
    scope:
      "A frontend demo with a browser-local session. The planner uses local templates; no real AI, payments, or email services are connected.",
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    category: "PRODUCTIVITY / FRONTEND",
    description:
      "A little structure. A lot more focus. A personal project workspace with Kanban boards, task tracking, and a dashboard built around your own work.",
    tags: ["React", "TypeScript", "Zustand", "dnd-kit", "Recharts"],
    accent: "#91c6ff",
    github: "https://github.com/akanksha15sharma/TaskFlow",
    demo: "https://taskflow-iota-two-78.vercel.app/",
    image: "/images/taskflow.webp",
    capture: "Local production build · test workspace",
    imageAlt:
      "TaskFlow project dashboard from a real production build, showing records created for browser verification",
    detail:
      "Zustand owns validated workspace state, dnd-kit powers Kanban interactions, and Recharts visualizes task progress. Versioned storage and validated JSON backups support recovery and transfer.",
    scope:
      "A personal, browser-local workspace. No server accounts, cloud synchronization, or real-time collaboration.",
  },
];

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
      "Zustand",
    ],
    evidence: "Used across all four featured projects.",
  },
  {
    title: "Beyond the browser",
    description: "Connecting the interface to the data behind it.",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "MongoDB",
      "PostgreSQL",
      "Prisma",
      "Gemini API",
    ],
    evidence: "Explore MarketPulse and AI Agent Platform.",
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

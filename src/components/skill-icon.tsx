import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiReactrouter,
  SiCplusplus,
  SiGit,
  SiVite,
  SiVercel,
} from "react-icons/si";
import {
  Braces,
  ChartNoAxesCombined,
  Database,
  GitBranch,
  Grip,
  Layers,
  MonitorSmartphone,
} from "lucide-react";

const icons = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "HTML & CSS": SiHtml5,
  "Tailwind CSS": SiTailwindcss,
  Zustand: Layers,
  "React Flow": GitBranch,
  "dnd-kit": Grip,
  "React Router": SiReactrouter,
  Recharts: ChartNoAxesCombined,
  IndexedDB: Database,
  localStorage: Database,
  "C++": SiCplusplus,
  "Data Structures & Algorithms": Braces,
  "Git & GitHub": SiGit,
  Vite: SiVite,
  Vercel: SiVercel,
  "Responsive design": MonitorSmartphone,
};
export default function SkillIcon({ name }: { name: string }) {
  const Icon = icons[name as keyof typeof icons] ?? Braces;
  return <Icon aria-hidden="true" className="technology-icon" />;
}

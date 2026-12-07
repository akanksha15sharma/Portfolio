export type ProjectScreenshot = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  position?: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  features: string[];
  accent: string;
  accentLight: string;
  github?: string;
  demo?: string;
  status?: "Completed";
  featured?: boolean;
  screenshots: ProjectScreenshot[];
  capture: string;
  detail: string;
  scope: string;
};

import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import type { ReactNode } from "react";
import { Download, FileText, Code2 } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function External({
  href,
  children,
  className = "",
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Resume({
  download = false,
  className = "",
}: {
  download?: boolean;
  className?: string;
}) {
  return download ? (
    <a
      href={portfolio.resume}
      download="Akanksha-Sharma-Resume.pdf"
      className={`button secondary ${className}`}
    >
      <Download size={17} />
      Download résumé
    </a>
  ) : (
    <External
      href={portfolio.resume}
      className={`button secondary ${className}`}
    >
      <FileText size={17} />
      View résumé
    </External>
  );
}

export function Socials() {
  return (
    <div className="socials">
      <External href={portfolio.github}>
        <Github size={17} />
        GitHub
      </External>
      <External href={portfolio.linkedin}>
        <Linkedin size={17} />
        LinkedIn
      </External>
      <External href={portfolio.leetcode}>
        <Code2 size={17} />
        LeetCode
      </External>
    </div>
  );
}

export function SectionHeading({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow">
        <span />
        {label}
      </p>
      <h2>{title}</h2>
      {children && <p className="section-description">{children}</p>}
    </div>
  );
}

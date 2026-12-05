import { FaGithub as Github } from "react-icons/fa";
import Image from "next/image";
import { Globe, Plus } from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/types";
import { External } from "./ui";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article
      className="project-card"
      data-reveal
      style={
        {
          "--project-accent": project.accent,
          "--reveal-delay": `${(index % 2) * 100}ms`,
        } as CSSProperties
      }
    >
      <External
        href={project.demo}
        className="project-preview"
        label={`Open ${project.title} live demo`}
      >
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span>{new URL(project.demo).hostname}</span>
          <Globe size={13} />
        </div>
        <div className="project-image">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1440}
            height={960}
            sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1240px) 46vw, 560px"
          />
        </div>
        <span className="preview-action">
          Explore live project
          <Globe size={16} />
        </span>
      </External>
      <p className="capture-note">{project.capture}</p>
      <div className="project-copy">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tags" aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project-links">
          <External href={project.demo}>
            <Globe size={16} />
            Live demo<span className="sr-only">: {project.title}</span>
          </External>
          <External href={project.github}>
            <Github size={16} />
            Source code<span className="sr-only">: {project.title}</span>
          </External>
        </div>
        <details className="project-details">
          <summary>
            Under the hood
            <Plus size={17} aria-hidden="true" />
          </summary>
          <div>
            <p>{project.detail}</p>
            <p className="project-scope">{project.scope}</p>
          </div>
        </details>
      </div>
    </article>
  );
}

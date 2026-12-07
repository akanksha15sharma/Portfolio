import { FaGithub as Github } from "react-icons/fa";
import { Globe, Plus, Check } from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/types";
import ProjectPreview from "./project-preview";
import { External } from "./ui";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const featured = project.featured === true;
  return (
    <article
      id={`project-${project.id}`}
      className={`project-card ${featured ? "project-card-featured" : ""}`}
      data-reveal
      style={
        {
          "--project-accent": project.accent,
          "--project-accent-light": project.accentLight,
          "--reveal-delay": `${(index % 2) * 100}ms`,
        } as CSSProperties
      }
    >
      <div className="project-media">
        <ProjectPreview
          title={project.title}
          screenshots={project.screenshots}
          featured={featured}
        />
        <p className="capture-note">{project.capture}</p>
      </div>
      <div className="project-copy">
        <div className="project-heading">
          <p className="project-category">{project.category}</p>
          {project.status && (
            <span className="project-status">
              <span aria-hidden="true" />
              {project.status}
            </span>
          )}
        </div>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul
          className="project-features"
          aria-label={`${project.title} key features`}
        >
          {project.features.map((feature) => (
            <li key={feature}>
              <Check size={15} aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <ul className="tags" aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.demo ? (
            <External href={project.demo}>
              <Globe size={16} />
              Live demo<span className="sr-only">: {project.title}</span>
            </External>
          ) : (
            <span className="unavailable-link">
              <Globe size={16} />
              Demo coming soon
            </span>
          )}
          {project.github ? (
            <External href={project.github}>
              <Github size={16} />
              Source code<span className="sr-only">: {project.title}</span>
            </External>
          ) : (
            <span className="unavailable-link">
              <Github size={16} />
              Source not published
            </span>
          )}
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

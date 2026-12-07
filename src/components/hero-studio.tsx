"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Braces,
  Code2,
  Component,
  GitBranch,
  Layers,
  MousePointer2,
} from "lucide-react";
import type { ProjectScreenshot } from "@/types";

export default function HeroStudio({
  screenshot,
  demo,
}: {
  screenshot: ProjectScreenshot;
  demo: string;
}) {
  const [view, setView] = useState<"interface" | "blueprint">("interface");
  const studio = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const reset = () => {
    cancelAnimationFrame(frame.current);
    studio.current?.style.setProperty("--pointer-x", "0px");
    studio.current?.style.setProperty("--pointer-y", "0px");
  };
  return (
    <div
      className="hero-studio hero-enter"
      ref={studio}
      onPointerMove={(event) => {
        if (
          !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
          document.documentElement.dataset.motion === "paused"
        )
          return;
        const { clientX, clientY } = event;
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(() => {
          const element = studio.current;
          if (!element) return;
          const bounds = element.getBoundingClientRect();
          element.style.setProperty(
            "--pointer-x",
            `${Math.max(-0.5, Math.min(0.5, (clientX - bounds.left) / bounds.width - 0.5)) * 10}px`,
          );
          element.style.setProperty(
            "--pointer-y",
            `${Math.max(-0.5, Math.min(0.5, (clientY - bounds.top) / bounds.height - 0.5)) * 8}px`,
          );
        });
      }}
      onPointerLeave={reset}
    >
      <div className="studio-coordinate" aria-hidden="true">
        <span>DESIGN / DEVELOP / REFINE</span>
        <span>AS — STUDIO</span>
      </div>
      <div className="studio-depth">
        <div className="studio-circuit" aria-hidden="true">
          <svg viewBox="0 0 560 500" fill="none">
            <path d="M30 330V100H180V40H490V170H530V440H200V480H50" />
            <path d="M5 400H100V230H450V80H555" />
            <circle cx="180" cy="100" r="4" />
            <circle cx="490" cy="170" r="4" />
            <circle cx="100" cy="400" r="4" />
          </svg>
        </div>
        <div className="studio-canvas">
          <div className="studio-titlebar">
            <span>
              <Component size={17} />
              interface.studio
            </span>
            <span className="studio-file">a little logic, made visible</span>
          </div>
          <div
            className="studio-tabs"
            role="group"
            aria-label="Developer canvas view"
          >
            <button
              type="button"
              aria-pressed={view === "interface"}
              aria-controls="studio-view"
              onClick={() => setView("interface")}
            >
              <Layers size={15} />
              Interface
            </button>
            <button
              type="button"
              aria-pressed={view === "blueprint"}
              aria-controls="studio-view"
              onClick={() => setView("blueprint")}
            >
              <Braces size={15} />
              Blueprint
            </button>
          </div>
          <div id="studio-view" className="studio-viewport" key={view}>
            {view === "interface" ? (
              <div className="studio-live-view">
                <Image
                  src={screenshot.src}
                  alt="FlowCraft: a real interface I designed and built, with local workflows and execution history"
                  width={screenshot.width}
                  height={screenshot.height}
                  sizes="(max-width:760px) 90vw, 550px"
                  preload
                />
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-project-link"
                >
                  <GitBranch size={15} />
                  FlowCraft
                  <span>
                    Completed · Open project
                    <span className="sr-only"> in a new tab</span>
                  </span>
                </a>
              </div>
            ) : (
              <div className="studio-blueprint">
                <p className="blueprint-label">HOW I THINK ABOUT INTERFACES</p>
                <div className="blueprint-flow">
                  <span>
                    <Braces size={19} />
                    Understand
                  </span>
                  <i aria-hidden="true" />
                  <span>
                    <Component size={19} />
                    Compose
                  </span>
                  <i aria-hidden="true" />
                  <span>
                    <MousePointer2 size={19} />
                    Refine
                  </span>
                </div>
                <code>
                  <span>function</span> buildExperience() {"{"}
                  <br />
                  &nbsp; return ideas
                  <br />
                  &nbsp;&nbsp; .map(toComponents)
                  <br />
                  &nbsp;&nbsp; .refine(withCare);
                  <br />
                  {"}"}
                </code>
                <p className="blueprint-caption">
                  Clear structure. Useful interactions.
                  <br />
                  Room for a little delight.
                </p>
              </div>
            )}
          </div>
          <div className="studio-statusbar">
            <span>
              <Code2 size={13} />
              React + TypeScript
            </span>
            <span>Made with intention.</span>
          </div>
        </div>
        <div className="studio-inspector" aria-hidden="true">
          <span className="inspector-heading">
            <MousePointer2 size={14} />
            THE DETAILS MATTER
          </span>
          <div>
            <span>clarity</span>
            <i />
            <strong>essential</strong>
          </div>
          <div>
            <span>curiosity</span>
            <i />
            <strong>always</strong>
          </div>
          <div>
            <span>craft</span>
            <i />
            <strong>intentional</strong>
          </div>
        </div>
        <span className="studio-cursor" aria-hidden="true">
          <MousePointer2 size={20} />
          Akanksha
        </span>
      </div>
      <div className="studio-footnote">
        <span>COMPLEXITY → CLARITY</span>
        <span>Try the blueprint view.</span>
      </div>
    </div>
  );
}

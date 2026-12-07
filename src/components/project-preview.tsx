"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Maximize2, X, Images, ZoomIn } from "lucide-react";
import type { ProjectScreenshot } from "@/types";

export default function ProjectPreview({
  title,
  screenshots,
  featured = false,
}: {
  title: string;
  screenshots: ProjectScreenshot[];
  featured?: boolean;
}) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [pending, setPending] = useState<number | null>(null);
  const [imageError, setImageError] = useState(false);
  const selectionRequest = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const screenshot = screenshots[selected];

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [expanded]);

  const open = () => {
    setZoomed(false);
    dialog.current?.showModal();
    setExpanded(true);
  };
  const select = async (index: number) => {
    const request = ++selectionRequest.current;
    setPending(index);
    setImageError(false);
    const image = new window.Image();
    image.src = screenshots[index].src;
    try {
      await image.decode();
      if (request !== selectionRequest.current) return;
      setSelected(index);
      setZoomed(false);
    } catch {
      if (request === selectionRequest.current) setImageError(true);
    } finally {
      if (request === selectionRequest.current) setPending(null);
    }
  };
  const controls = (location: "card" | "dialog") => (
    <div
      className="screenshot-controls"
      role="group"
      aria-label={`${title} ${location === "dialog" ? "expanded " : ""}screenshots`}
    >
      {screenshots.map((item, index) => (
        <button
          type="button"
          key={item.src}
          aria-pressed={index === selected}
          aria-controls={`${id}-${location}-image`}
          onClick={() => select(index)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="project-gallery">
      <div
        className="project-preview"
        data-device={screenshot.width < 600 ? "mobile" : "desktop"}
      >
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span>
            {title} / {screenshot.label}
          </span>
          <Images size={14} />
        </div>
        <button
          type="button"
          className="preview-image-trigger"
          onClick={open}
          aria-label={`Expand ${title} ${screenshot.label.toLowerCase()} screenshot`}
        >
          <span className="mockup-stage" aria-busy={pending !== null}>
            <span className="mockup-device">
              <span className="mockup-camera" aria-hidden="true" />
              <span className="project-image" id={`${id}-card-image`}>
                <Image
                  key={screenshot.src}
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={screenshot.width}
                  height={screenshot.height}
                  style={{ objectPosition: screenshot.position ?? "top" }}
                  sizes={
                    featured
                      ? "(max-width: 900px) 92vw, 700px"
                      : "(max-width: 760px) 92vw, 560px"
                  }
                />
              </span>
            </span>
          </span>
          <span className="preview-action">
            <Maximize2 size={16} />
            Inspect interface
          </span>
        </button>
      </div>
      <div className="gallery-toolbar">
        {controls("card")}
        <button
          type="button"
          className="expand-preview"
          onClick={open}
          aria-label={`Expand ${title} preview`}
        >
          <Maximize2 size={17} />
        </button>
      </div>
      <span className="sr-only" role="status">
        {imageError
          ? "This image could not load. Please try another view."
          : pending !== null
            ? `Loading ${screenshots[pending].label} screenshot`
            : `${title}: ${screenshot.label} screenshot selected`}
      </span>
      <dialog
        ref={dialog}
        className="preview-dialog"
        aria-labelledby={`${id}-title`}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="preview-dialog-panel">
          <div className="preview-dialog-header">
            <div>
              <p>APPLICATION SCREENSHOT</p>
              <h4 id={`${id}-title`}>
                {title} — {screenshot.label}
              </h4>
            </div>
            <div className="preview-dialog-actions">
              <button
                type="button"
                className="zoom-preview"
                aria-pressed={zoomed}
                aria-controls={`${id}-dialog-image`}
                onClick={() => setZoomed(!zoomed)}
              >
                <ZoomIn size={17} />
                <span>Original size</span>
              </button>
              <button
                type="button"
                className="close-preview"
                onClick={() => dialog.current?.close()}
                aria-label={`Close ${title} preview`}
              >
                <X size={22} />
              </button>
            </div>
          </div>
          {controls("dialog")}
          <div
            className="preview-dialog-scroll"
            id={`${id}-dialog-image`}
            tabIndex={0}
            role="region"
            aria-label={`${title} screenshot, scroll to explore the interface`}
          >
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              width={screenshot.width}
              height={screenshot.height}
              sizes="(max-width: 760px) 96vw, 1200px"
              style={
                zoomed
                  ? { width: screenshot.width, maxWidth: "none" }
                  : undefined
              }
            />
          </div>
          <p className="preview-dialog-caption">
            Actual application capture. Select Original size to inspect the
            details.
          </p>
        </div>
      </dialog>
    </div>
  );
}

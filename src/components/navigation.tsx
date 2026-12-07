"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import ThemeToggle from "./theme-toggle";

const links = [
  ["work", "Work"],
  ["skills", "Toolkit"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const current = links
        .filter(
          ([id]) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <= 180,
        )
        .at(-1);
      setActive(current?.[0] ?? "");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 761px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header
      className="header"
      ref={header}
      onBlur={(event) => {
        if (
          open &&
          !event.currentTarget.contains(event.relatedTarget as Node | null)
        )
          setOpen(false);
      }}
    >
      <nav className="nav container" aria-label="Main navigation">
        <a
          href="#home"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label="Akanksha Sharma, home"
        >
          <span className="brand-mark" aria-hidden="true">
            a<span>.</span>
          </span>
          <span>
            Akanksha Sharma
            <span className="brand-sub">DEVELOPER & PROBLEM SOLVER</span>
          </span>
        </a>
        <div id="main-links" className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href={portfolio.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume"
            onClick={() => setOpen(false)}
          >
            <FileText size={15} />
            Résumé<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <button
            ref={trigger}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-links"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}

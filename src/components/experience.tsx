"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Check, Copy, Pause, Play } from "lucide-react";
import { portfolio } from "@/data/portfolio";

let sessionPaused: boolean | null = null;

function motionSnapshot() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return "reduced";
  try {
    return (sessionPaused ??
      localStorage.getItem("portfolio-motion") === "paused")
      ? "paused"
      : "playing";
  } catch {
    return sessionPaused ? "paused" : "playing";
  }
}

function subscribeMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const storage = () => {
    sessionPaused = null;
    callback();
  };
  media.addEventListener("change", callback);
  window.addEventListener("storage", storage);
  window.addEventListener("portfolio-motion", callback);
  return () => {
    media.removeEventListener("change", callback);
    window.removeEventListener("storage", storage);
    window.removeEventListener("portfolio-motion", callback);
  };
}

export function Experience() {
  const preference = useSyncExternalStore(
    subscribeMotion,
    motionSnapshot,
    () => "playing",
  );
  const reduced = preference === "reduced";
  const paused = preference !== "playing";

  useEffect(() => {
    const root = document.documentElement;
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    items.forEach((item) => observer.observe(item));
    root.classList.add("motion-ready");

    let frame = 0;
    const studio = document.querySelector<HTMLElement>(".hero-studio");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      frame = 0;
      const distance = root.scrollHeight - window.innerHeight;
      root.style.setProperty(
        "--scroll-progress",
        String(distance > 0 ? Math.min(1, window.scrollY / distance) : 0),
      );
      if (studio && studio.getBoundingClientRect().bottom > 0) {
        const offset =
          root.dataset.motion !== "paused" && finePointer.matches
            ? Math.max(0, Math.min(window.scrollY * 0.035, 22))
            : 0;
        studio.style.setProperty("--parallax-y", `${offset}px`);
      }
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion =
      paused || reduced ? "paused" : "playing";
  }, [paused, reduced]);

  const toggle = () => {
    const next = !paused;
    sessionPaused = next;
    window.dispatchEvent(new Event("portfolio-motion"));
    try {
      localStorage.setItem("portfolio-motion", next ? "paused" : "playing");
    } catch {
      /* Optional preference. */
    }
  };

  return (
    <button
      className="motion-toggle"
      onClick={toggle}
      aria-pressed={paused || reduced}
      disabled={reduced}
      title={reduced ? "Motion reduced by your device preference" : undefined}
    >
      {paused || reduced ? <Play size={14} /> : <Pause size={14} />}
      <span>
        {reduced ? "Reduced motion" : paused ? "Motion paused" : "Pause motion"}
      </span>
    </button>
  );
}

export function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(timer);
  }, [status]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  };
  return (
    <div className="copy-email-wrap">
      <button
        className="copy-email"
        onClick={copy}
        aria-label="Copy email address"
      >
        {status === "copied" ? <Check size={17} /> : <Copy size={17} />}
      </button>
      <span className="copy-status" role="status">
        {status === "copied"
          ? "Email copied"
          : status === "error"
            ? "Select the email to copy it manually."
            : ""}
      </span>
    </div>
  );
}

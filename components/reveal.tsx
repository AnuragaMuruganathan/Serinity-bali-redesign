"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "rise" | "slide" | "shutter";
};

export function Reveal({ children, className, delay = 0, variant = "rise" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      element.dataset.visible = "true";
      return;
    }

    const bounds = element.getBoundingClientRect();
    if (bounds.top < window.innerHeight * 0.94 && bounds.bottom > 0) {
      element.dataset.visible = "true";
      return;
    }

    if (!("IntersectionObserver" in window)) {
      element.dataset.visible = "true";
      return;
    }

    element.dataset.pending = "true";
    const reveal = () => {
      element.dataset.visible = "true";
      observer.unobserve(element);
      window.clearTimeout(failsafe);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    const failsafe = window.setTimeout(() => {
      const current = element.getBoundingClientRect();
      if (current.top < window.innerHeight * 1.1 && current.bottom > 0) reveal();
    }, 1800);

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  const style = { "--reveal-delay": `${delay * 1000}ms` } as CSSProperties;

  return (
    <div ref={ref} className={className} data-reveal={variant} style={style}>
      {children}
    </div>
  );
}

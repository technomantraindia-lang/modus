"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  delayMs?: number;
  variant?: "up" | "scale" | "left" | "right";
  className?: string;
}

const HIDDEN_CLASSES: Record<NonNullable<RevealOnScrollProps["variant"]>, string> = {
  up: "translate-y-12 scale-[0.96] opacity-0",
  scale: "scale-[0.93] opacity-0",
  left: "-translate-x-12 opacity-0",
  right: "translate-x-12 opacity-0",
};

export function RevealOnScroll({
  children,
  delayMs = 0,
  variant = "up",
  className = "",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px -10px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transform-gpu transition-all duration-700 will-change-transform ${
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : HIDDEN_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}

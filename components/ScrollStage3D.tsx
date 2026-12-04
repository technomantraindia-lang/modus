"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollStage3DProps {
  children: ReactNode;
  className?: string;
}

export default function ScrollStage3D({
  children,
  className = "",
}: ScrollStage3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Progress 0 when top is at bottom of viewport -> 1 when top reaches 45% of viewport
      const raw = (vh - rect.top) / (vh * 0.62);
      const p = Math.max(0, Math.min(1, raw));
      // Smooth easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);

      const scale = 0.93 + 0.07 * eased;
      const translateY = (1 - eased) * 44;
      const rotateX = (1 - eased) * 5.5;
      const opacity = 0.25 + 0.75 * eased;

      el.style.transform = `perspective(1200px) translate3d(0, ${translateY.toFixed(
        2
      )}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotateX.toFixed(2)}deg)`;
      el.style.opacity = opacity.toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transform-gpu will-change-transform ${className}`}
      style={{ transformOrigin: "center top" }}
    >
      {children}
    </div>
  );
}

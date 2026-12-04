"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
}

export default function SpotlightTiltCard({
  children,
  className = "",
}: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((px - 50) / 50) * 4.5;
    const rx = -((py - 50) / 50) * 4.5;
    setSpot({ x: px, y: py, active: true });
    setTilt({ rx, ry });
  }

  function handleMouseLeave() {
    setSpot((s) => ({ ...s, active: false }));
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transform-gpu transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${
          spot.active ? "translateY(-6px)" : "translateY(0)"
        }`,
      }}
    >
      {/* Dynamic Gold-Yellow Pointer Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(251, 191, 36, 0.16), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

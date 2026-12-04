"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function TurbineCanvas3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    "perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px)"
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    const rotateY = (nx * 14).toFixed(2);
    const rotateX = (-ny * 12).toFixed(2);
    const tx = (nx * 10).toFixed(1);
    const ty = (ny * 8).toFixed(1);

    setTransform(
      `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${tx}px, ${ty}px, 0px)`
    );
  };

  const handlePointerLeave = () => {
    setTransform(
      "perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px)"
    );
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex h-[400px] w-full items-center justify-center sm:h-[500px] lg:h-[580px]"
    >
      <div
        style={{ transform }}
        className="relative h-[360px] w-[400px] transition-transform duration-300 ease-out will-change-transform sm:h-[460px] sm:w-[560px] lg:h-[540px] lg:w-[680px]"
      >
        <Image
          src="/images/turbine.png"
          alt="Multi-stage axial gas turbine rotor shaft assembly"
          fill
          priority
          sizes="(max-width: 640px) 400px, (max-width: 1024px) 560px, 680px"
          className="object-contain drop-shadow-[0_28px_36px_rgba(28,27,24,0.18)]"
        />
      </div>
    </div>
  );
}

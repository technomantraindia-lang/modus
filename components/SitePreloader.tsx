"use client";

import { useEffect, useState, useCallback, useRef } from "react";

const SESSION_KEY = "modus_preloader_seen";
const DURATION_MS = 1850;
const EXIT_MS = 680;

const BOOT_PHASES = [
  { threshold: 0, label: "ENGAGING DRIVE TRAIN" },
  { threshold: 25, label: "LOCKING GEAR MESH" },
  { threshold: 52, label: "SYNCING 1.60:1 RATIO" },
  { threshold: 78, label: "LOADING 119,767 OEM PARTS" },
  { threshold: 96, label: "TORQUE LOCKED · ONLINE" },
];

function buildGearPath(
  teeth: number,
  rootR: number,
  tipR: number,
  toothRatio = 0.44
): string {
  const step = (Math.PI * 2) / teeth;
  const halfBase = step * 0.33;
  const halfTip = step * (toothRatio * 0.4);
  let d = "";

  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const a0 = a - halfBase;
    const a1 = a - halfTip;
    const a2 = a + halfTip;
    const a3 = a + halfBase;

    const p0x = rootR * Math.cos(a0);
    const p0y = rootR * Math.sin(a0);
    const p1x = tipR * Math.cos(a1);
    const p1y = tipR * Math.sin(a1);
    const p2x = tipR * Math.cos(a2);
    const p2y = tipR * Math.sin(a2);
    const p3x = rootR * Math.cos(a3);
    const p3y = rootR * Math.sin(a3);

    d +=
      i === 0
        ? `M ${p0x.toFixed(2)} ${p0y.toFixed(2)} `
        : `L ${p0x.toFixed(2)} ${p0y.toFixed(2)} `;
    d += `L ${p1x.toFixed(2)} ${p1y.toFixed(2)} `;
    d += `L ${p2x.toFixed(2)} ${p2y.toFixed(2)} `;
    d += `L ${p3x.toFixed(2)} ${p3y.toFixed(2)} `;
  }
  return d + "Z";
}

const MAIN_GEAR_PATH = buildGearPath(16, 49.5, 62.5);
const SMALL_GEAR_PATH = buildGearPath(10, 28.5, 41.5);
const PITCH_DIST = 92;
const MESH_X = 56;

const RING_TICKS = Array.from({ length: 48 }, (_, i) => i * 7.5);
const BOLT_ANGLES = Array.from({ length: 6 }, (_, i) => i * 60);
const SPOKE_ANGLES = Array.from({ length: 5 }, (_, i) => i * 72);

const ARC_RADIUS = 142;
const ARC_CIRC = 2 * Math.PI * ARC_RADIUS;

const SPARKS = [
  { left: "16%", top: "64%", delay: "0s", dur: "2.3s", size: 2.5 },
  { left: "24%", top: "44%", delay: "0.6s", dur: "2.7s", size: 2 },
  { left: "32%", top: "72%", delay: "1.1s", dur: "2.1s", size: 3 },
  { left: "58%", top: "74%", delay: "0.9s", dur: "2.4s", size: 2.5 },
  { left: "77%", top: "42%", delay: "1.3s", dur: "2.2s", size: 3 },
  { left: "84%", top: "60%", delay: "1.7s", dur: "2.8s", size: 2 },
];

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export default function SitePreloader() {
  const [phase, setPhase] = useState<"loading" | "splitting" | "done">(
    "loading"
  );
  const [progress, setProgress] = useState(0);
  const [locked, setLocked] = useState(false);

  // Direct DOM refs so 60fps rotation never triggers React re-renders
  const stageRef = useRef<HTMLDivElement | null>(null);
  const outerRingRef = useRef<SVGGElement | null>(null);
  const centerGearRef = useRef<SVGGElement | null>(null);
  const rightPosRef = useRef<SVGGElement | null>(null);
  const rightRotRef = useRef<SVGGElement | null>(null);
  const leftPosRef = useRef<SVGGElement | null>(null);
  const leftRotRef = useRef<SVGGElement | null>(null);
  const arcRef = useRef<SVGCircleElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const rpmRef = useRef<HTMLSpanElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);

  const rafRef = useRef<number | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitedRef = useRef(false);

  const triggerExit = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setProgress(100);
    setLocked(true);
    if (pctRef.current) pctRef.current.textContent = "100%";
    if (rpmRef.current) rpmRef.current.textContent = "RPM: 4800";
    if (barRef.current) barRef.current.style.width = "100%";
    if (arcRef.current) arcRef.current.setAttribute("stroke-dashoffset", "0");
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setPhase("splitting");
    exitTimerRef.current = setTimeout(() => {
      document.body.style.overflow = "";
      setPhase("done");
    }, EXIT_MS);
  }, []);

  useEffect(() => {
    let cancelled = false;
    exitedRef.current = false;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        setPhase("done");
        return;
      }
    } catch {
      // ignore storage errors
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      triggerExit();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const startTime = performance.now();
    let currentAngle = 0;
    let lastTime = startTime;
    let lastPhaseBucket = -1;
    let wasLocked = false;

    const tick = (now: number) => {
      if (cancelled || exitedRef.current) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const elapsed = now - startTime;
      const t = Math.min(elapsed / DURATION_MS, 1);

      const eased =
        t < 0.4 ? 2.2 * t * t : 1 - Math.pow(-2 * t + 2, 2.3) / 2;
      const clampedEased = Math.max(0, Math.min(1, eased));
      const pct = Math.min(100, Math.round(clampedEased * 100));

      const speedDegPerSec =
        t < 0.2 ? 22 : 55 + Math.pow(clampedEased, 1.1) * 280;
      currentAngle += speedDegPerSec * dt;

      const lockT = Math.min(1, t / 0.26);
      const centerScale = 0.55 + 0.45 * easeOutBack(Math.min(1, t / 0.2));
      const slideOffset = (1 - easeOutBack(lockT)) * 50;
      const activeDist = PITCH_DIST + Math.max(-2, slideOffset);
      const smallAngle = -currentAngle * (16 / 10) + 18;
      const cameraScale = 0.96 + clampedEased * 0.06;

      // Update GPU/SVG DOM directly — zero React re-renders per frame
      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `rotate(${(currentAngle * 0.2).toFixed(2)}deg)`;
      }
      if (centerGearRef.current) {
        centerGearRef.current.style.transform = `scale(${centerScale.toFixed(3)}) rotate(${currentAngle.toFixed(2)}deg)`;
      }
      if (rightPosRef.current) {
        rightPosRef.current.setAttribute(
          "transform",
          `translate(${activeDist.toFixed(2)}, 0)`
        );
      }
      if (rightRotRef.current) {
        rightRotRef.current.style.transform = `rotate(${smallAngle.toFixed(2)}deg)`;
      }
      if (leftPosRef.current) {
        leftPosRef.current.setAttribute(
          "transform",
          `translate(${(-activeDist).toFixed(2)}, 0)`
        );
      }
      if (leftRotRef.current) {
        leftRotRef.current.style.transform = `rotate(${smallAngle.toFixed(2)}deg)`;
      }
      if (arcRef.current) {
        arcRef.current.setAttribute(
          "stroke-dashoffset",
          (ARC_CIRC * (1 - clampedEased)).toFixed(2)
        );
      }
      if (barRef.current) {
        barRef.current.style.width = `${pct}%`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${String(pct).padStart(3, "0")}%`;
      }
      if (rpmRef.current) {
        rpmRef.current.textContent = `RPM: ${String(Math.round(clampedEased * 4800)).padStart(4, "0")}`;
      }
      if (stageRef.current) {
        stageRef.current.style.transform = `scale(${cameraScale.toFixed(3)})`;
      }

      // Only notify React when phase text or lock state actually changes (~5 times total)
      const phaseBucket = BOOT_PHASES.reduce(
        (acc, p, idx) => (pct >= p.threshold ? idx : acc),
        0
      );
      if (phaseBucket !== lastPhaseBucket) {
        lastPhaseBucket = phaseBucket;
        setProgress(pct);
      }
      if (!wasLocked && lockT >= 0.96) {
        wasLocked = true;
        setLocked(true);
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          if (!cancelled) triggerExit();
        }, 120);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      document.body.style.overflow = prevOverflow;
    };
  }, [triggerExit]);

  if (phase === "done") return null;

  const isSplitting = phase === "splitting";
  const currentStatus =
    [...BOOT_PHASES].reverse().find((p) => progress >= p.threshold)?.label ??
    BOOT_PHASES[0].label;

  return (
    <div
      className={`fixed inset-0 z-[9999] overflow-hidden ${
        isSplitting ? "pointer-events-none" : ""
      }`}
      aria-label="Loading Modus Turbo Machineering"
      role="status"
    >
      {/* Top Metallic Shutter */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 transition-transform duration-[650ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting
            ? "border-b-2 border-[#FBBF24] shadow-[0_8px_32px_rgba(251,191,36,0.55)]"
            : ""
        }`}
        style={{
          transform: isSplitting ? "translateY(-102%)" : "translateY(0%)",
          background:
            "radial-gradient(ellipse 68% 100% at 50% 100%, #0E3460 0%, #061527 60%, #020811 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(251,191,36,0.11) 1px, transparent 1px), linear-gradient(90deg, rgba(251,191,36,0.11) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "radial-gradient(ellipse 72% 90% at 50% 100%, black 15%, transparent 100%)",
          }}
        />
      </div>

      {/* Bottom Metallic Shutter */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 transition-transform duration-[650ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting
            ? "border-t-2 border-[#FBBF24] shadow-[0_-8px_32px_rgba(251,191,36,0.55)]"
            : ""
        }`}
        style={{
          transform: isSplitting ? "translateY(102%)" : "translateY(0%)",
          background:
            "radial-gradient(ellipse 68% 100% at 50% 0%, #0E3460 0%, #061527 60%, #020811 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(56,189,248,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.1) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "radial-gradient(ellipse 72% 90% at 50% 0%, black 15%, transparent 100%)",
          }}
        />
      </div>

      {/* Drifting Metallic Sparks */}
      {!isSplitting &&
        SPARKS.map((sp, i) => (
          <span
            key={i}
            className="pointer-events-none absolute rounded-full bg-[#FBBF24]"
            style={{
              left: sp.left,
              top: sp.top,
              width: sp.size,
              height: sp.size,
              boxShadow: "0 0 10px 2px rgba(251,191,36,0.8)",
              animation: `modusFloatParticle ${sp.dur} ease-in-out ${sp.delay} infinite`,
            }}
          />
        ))}

      {/* Sweeping Laser Scanline */}
      {!isSplitting && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.75) 28%, rgba(251,191,36,0.95) 50%, rgba(56,189,248,0.75) 72%, transparent 100%)",
            boxShadow: "0 0 20px 3px rgba(251,191,36,0.35)",
            animation: "modusScanline 2.2s linear infinite",
          }}
        />
      )}

      {/* Expanding Shockwave Ring on Exit */}
      {isSplitting && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 rounded-full border-2 border-[#FBBF24]"
          style={{
            boxShadow:
              "0 0 54px rgba(251,191,36,0.9), inset 0 0 38px rgba(56,189,248,0.55)",
            animation:
              "modusShockwave 0.68s cubic-bezier(0.16,1,0.3,1) forwards",
          }}
        />
      )}

      {/* Center Stage Content */}
      <div
        ref={stageRef}
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-6 ${
          isSplitting ? "opacity-0" : "opacity-100"
        }`}
        style={{
          transform: isSplitting ? "scale(1.12)" : "scale(0.96)",
          transition: isSplitting
            ? "opacity 360ms ease, transform 520ms cubic-bezier(0.16,1,0.3,1)"
            : "none",
          willChange: "transform, opacity",
        }}
      >
        {/* Animated HUD Corner Brackets */}
        <div
          className="pointer-events-none fixed inset-5 sm:inset-8"
          style={{
            animation: "modusBracketIn 0.6s cubic-bezier(0.16,1,0.3,1) both",
          }}
        >
          <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[#FBBF24]/55" />
          <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[#FBBF24]/55" />
          <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#38BDF8]/55" />
        </div>

        {/* Top Telemetry Bar */}
        <div className="pointer-events-none fixed inset-x-8 top-8 flex items-center justify-between font-mono text-[10px] tracking-[0.24em] text-[#94A3B8] sm:inset-x-12 sm:top-10">
          <div className="flex items-center gap-2.5">
            <span
              className="h-2 w-2 rounded-full bg-[#FBBF24]"
              style={{ animation: "modusBlink 0.85s infinite" }}
            />
            <span>MODUS // GEAR-DRIVE v5.0</span>
          </div>
          <span className="hidden text-[#38BDF8] sm:inline">
            {locked ? "MESH: LOCKED · 1.60:1" : "MESH: ENGAGING..."}
          </span>
        </div>

        {/* Interlocking Precision Gear Stage */}
        <div className="relative flex h-[270px] w-[320px] items-center justify-center sm:h-[300px] sm:w-[360px]">
          <div
            className="pointer-events-none absolute h-56 w-56 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(251,191,36,0.42) 0%, rgba(56,189,248,0.18) 55%, transparent 78%)",
            }}
          />

          <svg
            viewBox="-175 -155 350 310"
            className="relative h-full w-full overflow-visible"
            style={{
              filter: "drop-shadow(0 20px 38px rgba(0, 0, 0, 0.65))",
            }}
          >
            <defs>
              <linearGradient
                id="modusGoldGear"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FEF9C3" />
                <stop offset="32%" stopColor="#FBBF24" />
                <stop offset="68%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>

              <linearGradient
                id="modusSteelGear"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#F1F5F9" />
                <stop offset="38%" stopColor="#94A3B8" />
                <stop offset="72%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>

              <radialGradient id="modusHubGrad" cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#1E3A5F" />
                <stop offset="100%" stopColor="#040C17" />
              </radialGradient>

              <radialGradient id="modusSparkGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="40%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="rgba(251,191,36,0)" />
              </radialGradient>
            </defs>

            {/* Outer Degree Bezel Ring */}
            <g ref={outerRingRef} style={{ transformOrigin: "0px 0px" }}>
              <circle
                cx="0"
                cy="0"
                r="148"
                fill="none"
                stroke="rgba(148,163,184,0.14)"
                strokeWidth="1"
              />
              {RING_TICKS.map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1={deg % 30 === 0 ? -150 : -146}
                  x2="0"
                  y2="-140"
                  stroke={
                    deg % 30 === 0
                      ? "rgba(251,191,36,0.75)"
                      : "rgba(148,163,184,0.25)"
                  }
                  strokeWidth={deg % 30 === 0 ? 1.8 : 1}
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>

            {/* Live Progress Arc */}
            <circle
              cx="0"
              cy="0"
              r={ARC_RADIUS}
              fill="none"
              stroke="rgba(56,189,248,0.14)"
              strokeWidth="2"
            />
            <circle
              ref={arcRef}
              cx="0"
              cy="0"
              r={ARC_RADIUS}
              fill="none"
              stroke="#FBBF24"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray={ARC_CIRC}
              strokeDashoffset={ARC_CIRC}
              transform="rotate(-90)"
              style={{
                filter: "drop-shadow(0 0 8px rgba(251,191,36,0.7))",
              }}
            />

            {/* Rotated Gear-Train Axis (-30°) for Exact Mathematical Tooth Locking */}
            <g transform="rotate(-30)">
              {/* Right Satellite Gear (Brushed Titanium, 10T, CCW) */}
              <g ref={rightPosRef} transform={`translate(${PITCH_DIST + 50}, 0)`}>
                <g ref={rightRotRef} style={{ transformOrigin: "0px 0px" }}>
                  <path
                    d={SMALL_GEAR_PATH}
                    fill="url(#modusSteelGear)"
                    stroke="#061527"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="22.5"
                    fill="url(#modusHubGrad)"
                    stroke="#CBD5E1"
                    strokeWidth="1.4"
                  />
                  {[0, 90, 180, 270].map((deg) => (
                    <circle
                      key={deg}
                      cx="13"
                      cy="0"
                      r="4"
                      fill="#030A14"
                      stroke="rgba(251,191,36,0.5)"
                      strokeWidth="0.9"
                      transform={`rotate(${deg})`}
                    />
                  ))}
                  <circle
                    cx="0"
                    cy="0"
                    r="6"
                    fill="#061527"
                    stroke="#38BDF8"
                    strokeWidth="1.8"
                  />
                </g>
              </g>

              {/* Left Satellite Gear (Brushed Titanium, 10T, CCW) */}
              <g ref={leftPosRef} transform={`translate(${-(PITCH_DIST + 50)}, 0)`}>
                <g ref={leftRotRef} style={{ transformOrigin: "0px 0px" }}>
                  <path
                    d={SMALL_GEAR_PATH}
                    fill="url(#modusSteelGear)"
                    stroke="#061527"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="22.5"
                    fill="url(#modusHubGrad)"
                    stroke="#CBD5E1"
                    strokeWidth="1.4"
                  />
                  {[0, 90, 180, 270].map((deg) => (
                    <circle
                      key={deg}
                      cx="13"
                      cy="0"
                      r="4"
                      fill="#030A14"
                      stroke="rgba(251,191,36,0.5)"
                      strokeWidth="0.9"
                      transform={`rotate(${deg})`}
                    />
                  ))}
                  <circle
                    cx="0"
                    cy="0"
                    r="6"
                    fill="#061527"
                    stroke="#38BDF8"
                    strokeWidth="1.8"
                  />
                </g>
              </g>

              {/* Center Main Drive Gear (Forged Gold, 16T, CW) */}
              <g
                ref={centerGearRef}
                style={{
                  transform: "scale(0.55) rotate(0deg)",
                  transformOrigin: "0px 0px",
                }}
              >
                <path
                  d={MAIN_GEAR_PATH}
                  fill="url(#modusGoldGear)"
                  stroke="#061527"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="43"
                  fill="url(#modusHubGrad)"
                  stroke="#FEF08A"
                  strokeWidth="1.6"
                />
                {SPOKE_ANGLES.map((deg) => (
                  <path
                    key={deg}
                    d="M -6 -19 L 6 -19 L 10.5 -35 A 36 36 0 0 0 -10.5 -35 Z"
                    fill="#030A14"
                    stroke="rgba(251,191,36,0.55)"
                    strokeWidth="1"
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle
                  cx="0"
                  cy="0"
                  r="16.5"
                  fill="#0A1E33"
                  stroke="#FBBF24"
                  strokeWidth="2"
                />
                {BOLT_ANGLES.map((deg) => (
                  <circle
                    key={deg}
                    cx="12"
                    cy="0"
                    r="1.7"
                    fill="#FEF08A"
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle
                  cx="0"
                  cy="0"
                  r="7"
                  fill="#061527"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                />
                <circle cx="0" cy="0" r="2.6" fill="#FBBF24" />
              </g>

              {/* Glowing Torque Sparks at the Two Exact Mesh Points */}
              {locked && (
                <>
                  <circle
                    cx={MESH_X}
                    cy="0"
                    r="10"
                    fill="url(#modusSparkGrad)"
                    style={{
                      transformOrigin: `${MESH_X}px 0px`,
                      animation: "modusMeshSpark 0.45s ease-in-out infinite",
                    }}
                  />
                  <circle
                    cx={-MESH_X}
                    cy="0"
                    r="10"
                    fill="url(#modusSparkGrad)"
                    style={{
                      transformOrigin: `${-MESH_X}px 0px`,
                      animation:
                        "modusMeshSpark 0.45s ease-in-out 0.22s infinite",
                    }}
                  />
                </>
              )}
            </g>
          </svg>
        </div>

        {/* Kinetic Metallic Title */}
        <div className="mt-3 text-center">
          <h1
            className="bg-clip-text font-mono text-4xl font-bold text-transparent sm:text-5xl"
            style={{
              paddingLeft: "0.44em",
              backgroundImage:
                "linear-gradient(100deg, #E2E8F0 0%, #FFFFFF 32%, #FBBF24 50%, #FFFFFF 68%, #94A3B8 100%)",
              backgroundSize: "200% auto",
              animation:
                "modusTitleTrack 0.75s cubic-bezier(0.16,1,0.3,1) both, modusTextSheen 2.4s linear infinite",
            }}
          >
            MODUS
          </h1>
          <p
            className="mt-2 font-mono text-[11px] uppercase tracking-[0.4em] text-[#FBBF24] sm:text-xs"
            style={{
              animation:
                "modusFadeUp 0.65s 0.15s cubic-bezier(0.16,1,0.3,1) both",
            }}
          >
            Turbo Machineering
          </p>
        </div>

        {/* Laser Progress Bar & Live Telemetry */}
        <div
          className="mt-7 w-full max-w-sm"
          style={{
            animation:
              "modusFadeUp 0.65s 0.24s cubic-bezier(0.16,1,0.3,1) both",
          }}
        >
          <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
            <span className="flex items-center gap-2 tracking-[0.15em] text-[#CBD5E1]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
                style={{ animation: "modusBlink 0.65s infinite" }}
              />
              {currentStatus}
            </span>
            <span ref={pctRef} className="font-semibold text-[#FBBF24]">
              000%
            </span>
          </div>

          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              ref={barRef}
              className="relative h-full w-0 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, #38BDF8 0%, #FBBF24 65%, #FEF08A 100%)",
                boxShadow: "0 0 18px rgba(251,191,36,0.85)",
              }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#64748B]">
            <span ref={rpmRef}>RPM: 0000</span>
            <span>RATIO: 1.60:1</span>
            <span>PARTS: 119.7K</span>
          </div>
        </div>

        {/* Skip Intro Button */}
        <button
          type="button"
          onClick={triggerExit}
          className="fixed bottom-8 right-8 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#CBD5E1] backdrop-blur-sm transition hover:border-[#FBBF24] hover:bg-[#FBBF24] hover:text-[#061527] sm:bottom-10 sm:right-12"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const STATUS = [
  { at: 0, text: "Initializing" },
  { at: 35, text: "Loading assets" },
  { at: 65, text: "Crafting your experience" },
  { at: 92, text: "Almost there" },
];

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setProgress((p) => (p < 90 ? p + (90 - p) * 0.04 + 0.4 : p));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = () => {
      cancelAnimationFrame(raf);
      setProgress(100);
      setTimeout(() => setDone(true), 650);
    };

    if (document.readyState === "complete") setTimeout(finish, 800);
    else window.addEventListener("load", finish);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", finish);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  const status = [...STATUS].reverse().find((s) => progress >= s.at)?.text ?? "";

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] grid place-items-center bg-background transition-all duration-700 ${
        done ? "pointer-events-none opacity-0 [transform:scale(1.05)]" : "opacity-100"
      }`}
    >
      <div className="aurora absolute inset-0" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 flex flex-col items-center gap-9">
        {/* logo with spinning ring + counter-rotating orbit of dots */}
        <div className="relative grid h-32 w-32 place-items-center">
          {/* conic spinner ring */}
          <span className="absolute inset-0 animate-spin rounded-full [animation-duration:2.4s] [background:conic-gradient(from_0deg,transparent,var(--brand),var(--brand-2),transparent)] [mask:radial-gradient(farthest-side,transparent_calc(100%-3px),#000_0)]" />
          {/* orbiting dots */}
          <span className="absolute inset-0 animate-spin [animation-duration:6s]">
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-500 shadow-[0_0_12px] shadow-emerald-500" />
          </span>
          <span className="absolute inset-0 animate-spin [animation-direction:reverse] [animation-duration:8s]">
            <span className="absolute left-1/2 bottom-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_10px] shadow-cyan-400" />
          </span>
          {/* soft glow */}
          <span className="absolute inset-4 rounded-full bg-emerald-500/15 blur-xl animate-pulse" />
          <img
            src="https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434259/zekrion_logo_mluaaf.png"
            alt="Zekrion"
            className="relative h-16 w-16 animate-float drop-shadow-lg"
          />
        </div>

        <div className="flex flex-col items-center gap-3">
          <span className="text-xl font-semibold tracking-wide">
            <span className="gradient-text">Zekrion</span> Technologies
          </span>

          <div className="relative h-1.5 w-60 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-cyan-400 shadow-[0_0_12px] shadow-emerald-500/50 transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex w-60 items-center justify-between text-xs text-muted-foreground">
            <span className="transition-opacity duration-300">{status}…</span>
            <span className="tabular-nums font-medium text-foreground">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

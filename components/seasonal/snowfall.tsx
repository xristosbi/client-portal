"use client";

import { useEffect, useMemo, useState } from "react";
import { useSeasonal } from "./seasonal-provider";

const FLAKE_COUNT = 50;

interface Flake {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

function buildFlakes(): Flake[] {
  return Array.from({ length: FLAKE_COUNT }, () => ({
    left: Math.random() * 100,
    size: 2 + Math.random() * 4,
    duration: 11 + Math.random() * 15,
    // Negative delays start the animation mid-flight, so the screen isn't
    // empty on load.
    delay: -Math.random() * 20,
    drift: -40 + Math.random() * 80,
    opacity: 0.35 + Math.random() * 0.45,
  }));
}

/**
 * Fixed, click-through snow overlay. Pure CSS transforms (one animated
 * property pair per flake), so it stays on the compositor. Flakes are built
 * on the client only, which also keeps the random values out of SSR markup.
 */
export function Snowfall() {
  const { decorationsOn } = useSeasonal();
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const flakes = useMemo(() => (decorationsOn ? buildFlakes() : []), [
    decorationsOn,
  ]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);

    const onPreferenceChange = (event: MediaQueryListEvent) =>
      setReducedMotion(event.matches);
    query.addEventListener("change", onPreferenceChange);

    // Stop burning frames while the tab is in the background.
    const onVisibilityChange = () =>
      setPaused(document.visibilityState === "hidden");
    setPaused(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      query.removeEventListener("change", onPreferenceChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (!decorationsOn || reducedMotion) return null;

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-40 overflow-hidden ${
        paused ? "snow-paused" : ""
      }`}
    >
      {flakes.map((flake, index) => (
        <span
          key={index}
          className="snow-flake bg-slate-400/70 dark:bg-white"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            // Consumed by the snow-fall keyframes.
            ["--snow-drift" as string]: `${flake.drift}px`,
            ["--snow-opacity" as string]: flake.opacity,
          }}
        />
      ))}
    </div>
  );
}

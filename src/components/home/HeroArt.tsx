"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import StaticBottleArt from "@/components/home/StaticBottleArt";
import SceneErrorBoundary from "@/components/home/SceneErrorBoundary";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

/**
 * three.js + React Three Fiber are browser-only and heavy, so the scene
 * loads in its own client bundle, never during SSR (Next 16: `ssr:false`
 * must live inside a client component). While it loads — and whenever it
 * fails or motion is reduced — the static composition stands in.
 *
 * The stage layers (radial glow + hairline rings) sit behind both the 3D
 * scene and the fallback, so the composition is identical either way.
 */
const PerfumeScene = dynamic(() => import("@/components/three/PerfumeScene"), {
  ssr: false,
  loading: () => <StaticBottleArt className="absolute inset-0" />,
});

export default function HeroArt() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(true);

  // Pause the render loop whenever the hero is scrolled out of view.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setRunning(entry.isIntersecting),
      { rootMargin: "120px", threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallback = <StaticBottleArt className="absolute inset-0" />;

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-[4/5] w-full max-w-sm sm:max-w-md lg:max-w-none"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(closest-side,rgba(201,165,92,0.14),transparent_72%)]"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/25"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[106%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15"
      />
      {reducedMotion ? (
        fallback
      ) : (
        <SceneErrorBoundary fallback={fallback}>
          <PerfumeScene reducedMotion={reducedMotion} running={running} />
        </SceneErrorBoundary>
      )}
    </div>
  );
}

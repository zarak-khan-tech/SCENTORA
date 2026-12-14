"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { Box, ImageIcon } from "lucide-react";
import SceneErrorBoundary from "@/components/home/SceneErrorBoundary";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

// three.js only downloads when the visitor presses "3D".
const PerfumeScene = dynamic(() => import("@/components/three/PerfumeScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center text-[11px] uppercase tracking-[0.3em] text-gold">
      Loading 3D…
    </div>
  ),
});

type Mode = "photo" | "3d";

export default function ProductViewer({
  image,
  imageAlt,
  liquidColor,
  name,
}: {
  image: string;
  imageAlt: string;
  liquidColor: string;
  name: string;
}) {
  const [mode, setMode] = useState<Mode>("photo");
  const reducedMotion = usePrefersReducedMotion();

  const tab = (m: Mode, label: string, icon: React.ReactNode) => (
    <button
      type="button"
      onClick={() => setMode(m)}
      aria-pressed={mode === m}
      className={cn(
        "inline-flex items-center gap-2 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-300",
        mode === m ? "bg-espresso text-ivory" : "text-espresso/70 hover:text-espresso",
      )}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div>
      <div
        className={cn(
          "relative aspect-[4/5] overflow-hidden border border-espresso/10",
          mode === "3d" ? "bg-espresso" : "bg-cream",
        )}
      >
        {mode === "photo" ? (
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 touch-pan-y bg-[radial-gradient(60%_60%_at_50%_45%,rgba(201,165,92,0.22),transparent_70%),radial-gradient(50%_50%_at_50%_100%,rgba(91,26,46,0.55),transparent_70%)]"
            role="img"
            aria-label={`Interactive 3D bottle of ${name}. Drag to rotate.`}
          >
            <SceneErrorBoundary
              fallback={
                <p className="p-8 text-center text-sm text-ivory/70">
                  3D view is not available on this device.
                </p>
              }
            >
              <PerfumeScene
                reducedMotion={reducedMotion}
                running
                liquidColor={liquidColor}
                interactive
              />
            </SceneErrorBoundary>
            <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-[10px] uppercase tracking-[0.3em] text-ivory/60">
              Drag to rotate
            </p>
          </div>
        )}
      </div>
      <div className="mt-4 inline-flex border border-espresso/20">
        {tab("photo", "Photo", <ImageIcon aria-hidden className="size-3.5" />)}
        {tab("3d", "View in 3D", <Box aria-hidden className="size-3.5" />)}
      </div>
    </div>
  );
}

import Image from "next/image";
import { cn } from "@/lib/utils/cn";

/**
 * Static hero poster — a photograph of the same SCENTORA signature
 * flacon the 3D scene renders (same slab silhouette, gold cap, cream
 * label, champagne liquid, ivory studio ground). It serves as (1) the
 * 3D loading placeholder, (2) the reduced-motion hero, and (3) the
 * no-WebGL fallback (NFR-PERF-004, NFR-A11Y-004), so the bottle's
 * identity never changes when WebGL loads or fails (V4 brief §8).
 * Decorative: the hero text carries the meaning, so the image is
 * hidden from assistive technology.
 */
export default function StaticBottleArt({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[2rem] ring-1 ring-gold/30", className)} aria-hidden>
      <Image
        src="/images/products/hero-fallback.webp"
        alt=""
        fill
        sizes="(max-width: 640px) 88vw, (max-width: 1024px) 60vw, 45vw"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

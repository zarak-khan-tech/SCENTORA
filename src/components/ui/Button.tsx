import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "ghost" | "onDark" | "gold";

const base =
  "inline-flex items-center justify-center gap-2 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ease-luxe";

const variants: Record<Variant, string> = {
  primary: "bg-espresso text-ivory hover:bg-burgundy",
  ghost:
    "border border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory",
  gold: "bg-gold text-espresso hover:bg-ivory",
  onDark:
    "border border-ivory/40 text-ivory hover:bg-ivory hover:text-espresso",
};

/**
 * Editorial call-to-action rendered as an anchor. Phase 1 CTAs navigate
 * to in-page sections; the same component moves to real routes later.
 */
export default function Button({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}

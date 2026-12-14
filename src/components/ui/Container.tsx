import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** Shared page-width container — the single source of horizontal rhythm. */
export default function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

import Link from "next/link";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";

/**
 * Typography-led SCENTORA wordmark: letterspaced Playfair with a single
 * gold full stop as the brand's signature mark.
 */
export default function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "font-display text-xl tracking-[0.3em] text-espresso sm:text-2xl",
        className,
      )}
    >
      SCENTORA<span aria-hidden className="text-gold-dark">.</span>
    </Link>
  );
}

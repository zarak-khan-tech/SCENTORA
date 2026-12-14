import { cn } from "@/lib/utils/cn";

/**
 * Shared section heading: small-caps eyebrow with a gold hairline,
 * Playfair display title, optional lede. `titleId` lets each section
 * wire aria-labelledby to the heading for accessible landmarks.
 */
export default function SectionHeading({
  eyebrow,
  title,
  titleId,
  lede,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  titleId?: string;
  lede?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em]",
          align === "center" && "justify-center",
          dark ? "text-gold" : "text-gold-dark",
        )}
      >
        <span
          aria-hidden
          className={cn("h-px w-8", dark ? "bg-gold/60" : "bg-gold-mid/60")}
        />
        {eyebrow}
        {align === "center" && (
          <span aria-hidden className={cn("h-px w-8", dark ? "bg-gold/60" : "bg-gold-mid/60")} />
        )}
      </p>
      <h2
        id={titleId}
        className={cn(
          "mt-4 text-balance font-display text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-ivory" : "text-espresso",
        )}
      >
        {title}
      </h2>
      {lede && (
        <p className={cn("mt-4 text-pretty text-base leading-relaxed", dark ? "text-ivory/70" : "text-taupe-deep")}>
          {lede}
        </p>
      )}
    </div>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import HeroArt from "@/components/home/HeroArt";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils/format-price";

/**
 * Hero — highest visual priority (PRD §5.1). Campaign-first editorial
 * composition: one message, one primary CTA, a quiet secondary link and
 * a factual micro-facts strip. The 3D bottle is decorative, with static
 * fallbacks, so the section is complete without WebGL (NFR-A11Y-004).
 */
export default function Hero() {
  const fromPrice = formatPrice(Math.min(...products.map((p) => p.price)));

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-espresso text-ivory"
    >
      {/* cinematic backdrop: burgundy + champagne light pools on espresso */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_75%_45%,rgba(201,165,92,0.20),transparent_70%),radial-gradient(50%_60%_at_85%_90%,rgba(91,26,46,0.55),transparent_70%),radial-gradient(40%_50%_at_5%_0%,rgba(91,26,46,0.35),transparent_70%)]"
      />
      <Container className="relative grid items-center gap-14 py-16 sm:py-20 lg:min-h-[640px] lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:py-24">
        <div className="max-w-xl">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium uppercase tracking-[0.22em] text-gold sm:text-[11px] sm:tracking-[0.3em]">
            <span aria-hidden className="h-px w-8 bg-gold/60" />
            Eau de Parfum · Crafted for Pakistan
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-balance font-display text-[2.5rem] leading-[1.06] tracking-[-0.01em] text-ivory sm:text-6xl sm:leading-[1.04] lg:text-[4.6rem]"
          >
            Discover Your{" "}
            <span className="italic text-gold">Signature Scent.</span>
          </h1>
          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-ivory/70 sm:text-lg">
            Six compositions across three tiers — from bright daytime
            florals to deep evening ouds — every one an eau de parfum,
            payable on delivery.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href="/#featured" variant="gold">Explore the Collection</Button>
            <Link
              href="/#story"
              className="link-underline -my-2.5 inline-flex items-center gap-2 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory/80 transition-colors hover:text-ivory"
            >
              Our Story
              <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          </div>
          <dl className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-ivory/15 pt-5 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory/60">
            <div className="flex gap-2">
              <dt className="sr-only">Format</dt>
              <dd>50 ml · Eau de Parfum</dd>
            </div>
            <div className="flex gap-2">
              <dt className="sr-only">Entry price</dt>
              <dd>From {fromPrice}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="sr-only">Payment</dt>
              <dd>Cash on Delivery</dd>
            </div>
          </dl>
        </div>

        <HeroArt />
      </Container>

      <p
        aria-hidden
        className="absolute right-8 top-1/2 hidden -translate-y-1/2 text-[10px] uppercase tracking-[0.42em] text-ivory/40 xl:block"
        style={{ writingMode: "vertical-rl" }}
      >
        The Opening Range · Six Scents
      </p>
    </section>
  );
}

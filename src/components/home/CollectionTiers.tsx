import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { formatPrice } from "@/lib/utils/format-price";
import { products } from "@/data/products";
import type { CollectionTier, TierInfo } from "@/types";

/** Static tier tiles — the PRD's affordable / premium / luxury presentation. */
const tiers: TierInfo[] = [
  {
    tier: "Affordable",
    index: "01",
    title: "Everyday Elegance",
    description:
      "Approachable eau de parfum for daily wear — bright, clean and easy to love.",
  },
  {
    tier: "Premium",
    index: "02",
    title: "The Signature Step",
    description:
      "Deeper compositions with richer raw materials, made for signatures in the making.",
  },
  {
    tier: "Luxury",
    index: "03",
    title: "Evening Statements",
    description:
      "Our most opulent blends — amber, oud and cashmere woods with lasting depth.",
  },
];

function minPriceFor(tier: CollectionTier): string {
  const prices = products.filter((p) => p.tier === tier).map((p) => p.price);
  return formatPrice(Math.min(...prices));
}

/** The mock scents that belong to each tier — factual cross-reference. */
function scentsFor(tier: CollectionTier): string {
  return products
    .filter((p) => p.tier === tier)
    .map((p) => p.name)
    .join(" · ");
}

export default function CollectionTiers() {
  return (
    <section
      id="collections"
      aria-labelledby="collections-title"
      className="bg-cream py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="The Range"
          title="Three Ways to Wear SCENTORA"
          titleId="collections-title"
          lede="Pick the tier that fits the moment — your first signature and your statement piece can come from the same house."
        />
        <div className="mt-12 grid gap-4 sm:gap-6 md:grid-cols-3">
          {tiers.map((tier) => {
            const dark = tier.tier === "Luxury";
            return (
              <article
                key={tier.tier}
                className={
                  dark
                    ? "flex h-full flex-col bg-espresso p-6 text-ivory ring-1 ring-inset ring-gold/20 sm:p-8"
                    : "flex h-full flex-col border border-espresso/10 bg-ivory p-6 ring-1 ring-inset ring-gold-mid/10 sm:p-8"
                }
              >
                <p
                  className={
                    dark
                      ? "font-display text-base italic text-gold"
                      : "font-display text-base italic text-gold-dark"
                  }
                >
                  {tier.index}
                </p>
                <h3
                  className={
                    dark
                      ? "mt-7 font-display text-2xl"
                      : "mt-7 font-display text-2xl text-espresso"
                  }
                >
                  {tier.title}
                </h3>
                <p
                  className={
                    dark
                      ? "mt-3 text-sm leading-relaxed text-ivory/70"
                      : "mt-3 text-sm leading-relaxed text-taupe-deep"
                  }
                >
                  {tier.description}
                </p>
                <div
                  className={
                    dark
                      ? "mt-auto border-t border-ivory/15 pt-5"
                      : "mt-auto border-t border-espresso/10 pt-5"
                  }
                >
                  <p
                    className={
                      dark
                        ? "text-[11px] font-medium uppercase tracking-[0.25em] text-gold"
                        : "text-[11px] font-medium uppercase tracking-[0.25em] text-gold-dark"
                    }
                  >
                    {tier.tier} · From {minPriceFor(tier.tier)}
                  </p>
                  <p
                    className={
                      dark
                        ? "mt-2 text-[10px] uppercase tracking-[0.18em] text-ivory/70"
                        : "mt-2 text-[10px] uppercase tracking-[0.18em] text-taupe-deep"
                    }
                  >
                    {scentsFor(tier.tier)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Brand introduction (PRD §5.1). Aspirational but honest — no invented
 * company history, manufacturing origin, ingredients or certifications.
 */
export default function BrandStory() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="bg-espresso py-20 text-ivory sm:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <SectionHeading
          dark
          eyebrow="Our Story"
          title="Luxury Is a Feeling, Not a Price."
          titleId="story-title"
        />
        <div className="space-y-6 text-base leading-relaxed text-ivory/80">
            <p>
              SCENTORA began with a simple belief: an unforgettable scent
              should never be reserved for a few. We compose eau de parfum
              across three tiers, so your first signature and your statement
              piece can come from the same house.
            </p>
            <blockquote className="border-l-2 border-gold/50 pl-6 font-display text-2xl italic leading-snug text-gold">
              Worn often beats saved for best.
            </blockquote>
            <p>
              We design for Pakistan — for warm evenings, layered occasions
              and the way fragrance blooms on skin in our climate. Every
              composition is built to be worn often, not saved for someday.
            </p>
        </div>
      </Container>
    </section>
  );
}

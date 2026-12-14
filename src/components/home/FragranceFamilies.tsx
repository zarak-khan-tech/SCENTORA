import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import type { FamilyInfo, FragranceFamily } from "@/types";

/** Fragrance discovery section (PRD §5.1) — static, text-forward family guide. */
const families: FamilyInfo[] = [
  {
    family: "Floral",
    description: "Petals in bloom — romantic, bright, timeless.",
  },
  {
    family: "Fresh",
    description: "Citrus and air — clean energy for every day.",
  },
  {
    family: "Woody",
    description: "Woods and resin — warm, grounded, assured.",
  },
  {
    family: "Oriental",
    description: "Spice and amber — magnetic after-dark depth.",
  },
];

/** The mock scents that belong to each family — factual cross-reference. */
function scentsIn(family: FragranceFamily): string {
  return products
    .filter((p) => p.family === family)
    .map((p) => p.name)
    .join(" · ");
}

export default function FragranceFamilies() {
  return (
    <section
      id="families"
      aria-labelledby="families-title"
      className="bg-ivory py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Fragrance Discovery"
          title="Find Your Family"
          titleId="families-title"
          lede="Not sure where to begin? Every scent in the collection belongs to one of four families — start with the mood you want to wear."
        />
        <ul
          role="list"
          className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {families.map((family) => (
            <li key={family.family}>
              <div className="flex h-full flex-col items-center border border-espresso/10 bg-cream/50 px-5 py-9 text-center transition-colors duration-500 ease-luxe hover:border-gold-mid/50 sm:px-6">
                <h3 className="font-display text-xl italic text-espresso sm:text-2xl">
                  {family.family}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-taupe-deep sm:text-sm">
                  {family.description}
                </p>
                <p className="mt-auto pt-6 text-[10px] font-medium uppercase tracking-[0.18em] text-gold-dark/90">
                  {scentsIn(family.family)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

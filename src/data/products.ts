import type { Product } from "@/types";

/**
 * SAMPLE MOCK DATA — Phase 1 only.
 *
 * These products, names, notes and prices are illustrative placeholders
 * that demonstrate the design. They are not real products or real prices.
 * The real catalogue arrives in Phase 2 from the Supabase `products` /
 * `product_variants` tables (PRD §9); this file is replaced then, not
 * extended. Prices span the affordable → luxury positioning from PRD §2.1.
 *
 * Product imagery: original AI-generated concept photographs (one per
 * product, local under /images/products/), each reference-edited from
 * the ONE approved signature SCENTORA flacon (V5) — same slab
 * silhouette, gold cap and single cream label in every shot; only
 * liquid tint, props and background warmth vary. Labels carry no
 * generator text; the wordmark is overlaid locally with real type.
 * They represent art direction, not real inventory — replaceable with
 * studio photography later.
 */
export const products: Product[] = [
  {
    id: "p-ivory-jasmine",
    slug: "ivory-jasmine",
    name: "Ivory Jasmine",
    family: "Floral",
    tier: "Affordable",
    concentration: "Eau de Parfum",
    size: "50 ml",
    price: 4900,
    notes: {
      top: ["Bergamot", "Green Mandarin"],
      heart: ["Night Jasmine", "Sambac"],
      base: ["Soft Musk", "Sandalwood"],
    },
    description:
      "A luminous white-floral for warm evenings — jasmine petals over a clean, musky base.",
    image: "/images/products/ivory-jasmine.webp",
    liquidColor: "#E6D09A",
    imageAlt:
      "Ivory Jasmine eau de parfum — the SCENTORA rectangular glass flacon with a gold cap and pale champagne liquid, white jasmine flowers resting at its base, on a warm ivory studio backdrop.",
  },
  {
    id: "p-neroli-dawn",
    slug: "neroli-dawn",
    name: "Neroli Dawn",
    family: "Fresh",
    tier: "Affordable",
    concentration: "Eau de Parfum",
    size: "50 ml",
    price: 5600,
    notes: {
      top: ["Neroli", "Lemon Zest"],
      heart: ["Orange Blossom", "Petitgrain"],
      base: ["White Musk", "Cedar"],
    },
    description:
      "The first bright hour of the morning, bottled — sparkling citrus over calm woods.",
    image: "/images/products/neroli-dawn.webp",
    liquidColor: "#E8B648",
    imageAlt:
      "Neroli Dawn eau de parfum — the SCENTORA rectangular glass flacon with a gold cap, light golden liquid and a white orange blossom sprig, on a soft peach-cream studio backdrop.",
  },
  {
    id: "p-rose-attar",
    slug: "rose-attar",
    name: "Rose Attar",
    family: "Floral",
    tier: "Premium",
    concentration: "Eau de Parfum",
    size: "50 ml",
    price: 8400,
    notes: {
      top: ["Rose Petals", "Pink Pepper"],
      heart: ["Rose Absolute", "Cardamom"],
      base: ["Oud Accord", "Amber"],
    },
    description:
      "A classic attar reimagined — deep rose warmed by spice and a whisper of oud.",
    image: "/images/products/rose-attar.webp",
    liquidColor: "#B22A35",
    imageAlt:
      "Rose Attar eau de parfum — the SCENTORA rectangular glass flacon with a gold cap, deep rose-red liquid and red rose petals scattered at its base, on a deep rose-red studio backdrop.",
  },
  {
    id: "p-velvet-oud",
    slug: "velvet-oud",
    name: "Velvet Oud",
    family: "Woody",
    tier: "Premium",
    concentration: "Eau de Parfum",
    size: "50 ml",
    price: 9800,
    notes: {
      top: ["Saffron", "Bergamot"],
      heart: ["Smoked Oud", "Rose"],
      base: ["Patchouli", "Leather"],
    },
    description:
      "Smouldering and refined — smoked oud wrapped in saffron and soft leather.",
    image: "/images/products/velvet-oud.webp",
    liquidColor: "#8E4B14",
    imageAlt:
      "Velvet Oud eau de parfum — the SCENTORA rectangular glass flacon with a gold cap, deep amber liquid and dark agarwood chunks at its base, on a warm dark-tan studio backdrop.",
  },
  {
    id: "p-amber-noir",
    slug: "amber-noir",
    name: "Amber Noir",
    family: "Oriental",
    tier: "Luxury",
    concentration: "Eau de Parfum",
    size: "50 ml",
    price: 14500,
    notes: {
      top: ["Plum", "Cinnamon"],
      heart: ["Labdanum", "Jasmine"],
      base: ["Amber", "Vanilla", "Musk"],
    },
    description:
      "An after-dark oriental — dark amber and vanilla with a lingering, magnetic warmth.",
    image: "/images/products/amber-noir.webp",
    liquidColor: "#6E2412",
    imageAlt:
      "Amber Noir eau de parfum — the SCENTORA rectangular glass flacon with a gold cap, rich amber liquid glowing warmly against a soft dark-brown gradient backdrop.",
  },
  {
    id: "p-santal-veil",
    slug: "santal-veil",
    name: "Santal Veil",
    family: "Woody",
    tier: "Luxury",
    concentration: "Eau de Parfum",
    size: "50 ml",
    price: 15900,
    notes: {
      top: ["Cardamom", "Iris"],
      heart: ["Sandalwood", "Violet"],
      base: ["Tonka Bean", "Cashmere Wood"],
    },
    description:
      "Creamy sandalwood drawn in soft focus — quiet luxury that stays close to the skin.",
    image: "/images/products/santal-veil.webp",
    liquidColor: "#D8BC84",
    imageAlt:
      "Santal Veil eau de parfum — the SCENTORA rectangular glass flacon with a gold cap, pale champagne liquid resting on blond sandalwood blocks, on a warm sand-beige backdrop.",
  },
];

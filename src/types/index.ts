/** Fragrance families presented on the homepage (PRD §3.1 subset used in Phase 1). */
export type FragranceFamily = "Floral" | "Fresh" | "Woody" | "Oriental";

/** Collection tiers spanning the business's price positioning (PRD §2.1). */
export type CollectionTier = "Affordable" | "Premium" | "Luxury";

export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  family: FragranceFamily;
  tier: CollectionTier;
  concentration: "Eau de Parfum";
  /** Representative presentation size for the Phase 1 mock catalogue. */
  size: string;
  /** Price in PKR (whole rupees). */
  price: number;
  notes: FragranceNotes;
  description: string;
  /**
   * Local concept photograph (AI-generated for Phase 1, stored under
   * /images/products/). Real product photography replaces it when the
   * owner provides assets.
   */
  image: string;
  imageAlt: string;
  /** Colour of the perfume in the 3D bottle viewer (hex). */
  liquidColor: string;
}

export interface FamilyInfo {
  family: FragranceFamily;
  description: string;
}

export interface TierInfo {
  tier: CollectionTier;
  /** Editorial ordinals for the tiles ("01"…"03"). */
  index: string;
  title: string;
  description: string;
}

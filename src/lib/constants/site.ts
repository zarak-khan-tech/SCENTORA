/**
 * Central site configuration for Phase 1.
 *
 * Values marked SAMPLE are replaceable placeholders: no real contact
 * details, addresses or phone numbers exist for the business yet, and
 * inventing them is prohibited (DEPLOYMENT.md §9-G). Replace them with
 * real values when the store owner provides them.
 */
export const siteConfig = {
  name: "SCENTORA",
  tagline: "Discover Your Signature Scent.",
  /**
   * Phase 1 has no delivery network yet: nationwide courier coverage is
   * NOT established (PRD §3.2 keeps coverage a configurable store
   * setting for a later phase), and guest checkout / order tracking are
   * Phase 2+ features, not implemented. The metadata therefore makes
   * only the two claims Phase 1 can stand behind: the brand promise and
   * cash on delivery (COD remains the established payment method).
   */
  metaTitle: "Discover Your Signature Scent",
  description:
    "SCENTORA is a luxury editorial perfume storefront for Pakistan, launching with cash on delivery. Phase 1 foundation build.",
  /**
   * PRD §3.2: the MVP promises no nationwide courier coverage (city list
   * is configurable store settings in a later phase), so the strip makes
   * only the COD claim — no "across Pakistan" delivery promise.
   */
  /**
   * PRD §3.2: the MVP promises no nationwide courier coverage (city list
   * is configurable store settings in a later phase), so the strip makes
   * only the COD claim — no "across Pakistan" delivery promise. Post-
   * finalization audit: "at launch", not "available" — Phase 1 has no
   * checkout yet, so the copy must not imply ordering is operational.
   */
  announcement: "Cash on Delivery at launch",
  codNote: "Cash on Delivery at launch",

  /**
   * Phase 1 navigation. Shop, Collections, About and Contact are in-page
   * anchors on the Phase 1 homepage; they move to their real routes
   * (/shop, /collections, /about, /contact) when those phases begin.
   */
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Collections", href: "/#collections" },
    { label: "About", href: "/#story" },
    { label: "Contact", href: "/#contact" },
  ],

  contactEmail: "zkyousafzai@gmail.com",
  contactNote: "Questions or orders? Email us and we will reply personally.",

  /**
   * Static copyright year: `new Date()` is an unstable value during
   * prerendering under cacheComponents, and the year does not need to
   * be computed at runtime. Bump when the year turns.
   */
  launchYear: 2026,
} as const;

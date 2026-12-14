/**
 * Formats a whole-rupee PKR price as "Rs 4,900" (SRS display convention).
 *
 * The prefix is built manually (instead of relying on ICU currency
 * rendering) so the output is identical across browsers and Node ICU
 * builds — the storefront always shows prices in PKR (PRD §1), displayed
 * with the "Rs" prefix the SRS specifies, never "PKR".
 */
export function formatPrice(amount: number): string {
  return `Rs ${new Intl.NumberFormat("en-PK").format(amount)}`;
}

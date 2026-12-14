import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils/format-price";
import Image from "next/image";
import Link from "next/link";
import { QuickAdd } from "@/components/shop/AddToCart";

/**
 * Featured product card (PRD §5.1), built around the campaign
 * photography: media on a 4:5 canvas, tiny-caps tier eyebrow, serif
 * name, one-line vignette, plain rupee price ("Rs", SRS convention). Phase 1 has no product
 * pages yet, so cards are intentionally non-interactive articles —
 * no fake links, no add-to-cart — and hover states are purely visual.
 *
 * Mobile (≤640px) the grid is two columns per luxury editorial
 * practice, so the card drops the vignette and tightens type; the
 * full detail returns from `sm` up. `sizes` matches the actual
 * rendered widths (50vw two-up, 33vw three-up) per the bundled
 * Next 16 image docs.
 */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col border border-espresso/10 bg-ivory transition-colors duration-500 ease-luxe hover:border-gold-mid/40">
      <Link href={`/products/${product.slug}`} className="block" aria-label={`${product.name} — view details`}>
      <div className="relative aspect-[4/5] overflow-hidden border-b border-espresso/10 bg-cream">
        <span className="absolute left-2.5 top-2.5 z-10 border border-espresso/15 bg-ivory/85 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-espresso/70 backdrop-blur-sm sm:left-3 sm:top-3 sm:px-2.5 sm:text-[10px] sm:tracking-[0.24em]">
          {product.tier}
        </span>
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={864}
          height={1080}
          sizes="(max-width: 1023px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.03]"
        />
      </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <p className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.18em] text-gold-dark sm:text-[10px] sm:tracking-[0.26em]">
          {product.family} · {product.concentration}
        </p>
        <h3 className="mt-1.5 font-display text-lg leading-snug text-espresso sm:mt-2 sm:text-xl">
          <Link href={`/products/${product.slug}`} className="hover:text-burgundy">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 hidden text-sm leading-relaxed text-taupe-deep sm:block">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-espresso/10 pt-3 sm:pt-4">
          <div>
            <span className="block text-[15px] font-medium text-espresso sm:text-base">
              {formatPrice(product.price)}
            </span>
            <span className="text-[11px] text-taupe sm:text-xs">{product.size}</span>
          </div>
          <QuickAdd slug={product.slug} name={product.name} />
        </div>
      </div>
    </article>
  );
}

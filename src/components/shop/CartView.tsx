"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import QuantityStepper from "@/components/shop/QuantityStepper";
import { useCart } from "@/lib/cart/useCart";
import { formatPrice } from "@/lib/utils/format-price";

export function OrderSummary({ showCheckout }: { showCheckout?: boolean }) {
  const { subtotal, count } = useCart();
  return (
    <aside className="h-fit border border-espresso/15 bg-cream p-6 sm:p-8">
      <h2 className="text-[11px] font-medium uppercase tracking-[0.3em] text-espresso">Order summary</h2>
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-taupe-deep">Items ({count})</dt>
          <dd className="tabular-nums text-espresso">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-taupe-deep">Delivery</dt>
          <dd className="text-right text-espresso">Confirmed when we call you</dd>
        </div>
        <div className="flex justify-between border-t border-espresso/15 pt-4 font-display text-xl text-espresso">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-taupe-deep">Payment: cash on delivery.</p>
      {showCheckout && (
        <Link
          href="/checkout"
          className="mt-6 block bg-espresso px-6 py-4 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-burgundy"
        >
          Proceed to checkout
        </Link>
      )}
    </aside>
  );
}

export default function CartView() {
  const { lines, setQty, remove } = useCart();

  if (lines.length === 0) {
    return (
      <div className="mt-10 border border-dashed border-espresso/20 px-6 py-20 text-center">
        <p className="font-display text-2xl text-espresso">Your cart is empty.</p>
        <p className="mt-2 text-sm text-taupe-deep">Find a scent you love and it will wait for you here.</p>
        <Link href="/shop" className="mt-8 inline-block bg-espresso px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ivory hover:bg-burgundy">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
      <ul role="list" className="divide-y divide-espresso/10 border-y border-espresso/10">
        {lines.map(({ product, qty, lineTotal }) => (
          <li key={product.slug} className="flex gap-4 py-6 sm:gap-6">
            <Link href={`/products/${product.slug}`} className="relative block aspect-[4/5] w-24 shrink-0 overflow-hidden border border-espresso/10 bg-cream sm:w-32">
              <Image src={product.image} alt={product.imageAlt} fill sizes="128px" className="object-cover" />
            </Link>
            <div className="flex flex-1 flex-col">
              <div className="flex justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl text-espresso">
                    <Link href={`/products/${product.slug}`} className="hover:text-burgundy">{product.name}</Link>
                  </h2>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-taupe">
                    {product.size} · {product.family}
                  </p>
                </div>
                <p className="tabular-nums text-espresso">{formatPrice(lineTotal)}</p>
              </div>
              <p className="mt-1 text-sm text-taupe-deep">{formatPrice(product.price)} each</p>
              <div className="mt-auto flex items-center justify-between pt-4">
                <QuantityStepper value={qty} onChange={(n) => setQty(product.slug, n)} label={`Quantity of ${product.name}`} />
                <button
                  type="button"
                  onClick={() => remove(product.slug)}
                  className="inline-flex items-center gap-1.5 text-xs text-taupe-deep underline-offset-4 hover:text-burgundy hover:underline"
                >
                  <Trash2 aria-hidden className="size-3.5" /> Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <OrderSummary showCheckout />
    </div>
  );
}

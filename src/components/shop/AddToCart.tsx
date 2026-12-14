"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import QuantityStepper from "@/components/shop/QuantityStepper";
import { useCart } from "@/lib/cart/useCart";
import { cn } from "@/lib/utils/cn";

/** Product-page purchase block: quantity + add to cart + confirmation. */
export function AddToCartPanel({ slug, name }: { slug: string; name: string }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <QuantityStepper value={qty} onChange={setQty} label={`Quantity of ${name}`} />
        <button
          type="button"
          onClick={() => {
            add(slug, qty);
            setAdded(true);
          }}
          className="inline-flex flex-1 items-center justify-center gap-2.5 bg-espresso px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:bg-burgundy sm:flex-none"
        >
          <ShoppingBag aria-hidden className="size-4" />
          Add to Cart
        </button>
      </div>
      <p aria-live="polite" className="mt-4 min-h-5 text-sm text-taupe-deep">
        {added && (
          <span className="inline-flex items-center gap-2">
            <Check aria-hidden className="size-4 text-gold-dark" />
            Added to your cart.{" "}
            <Link href="/cart" className="underline underline-offset-4 hover:text-espresso">
              View cart
            </Link>
          </span>
        )}
      </p>
    </div>
  );
}

/** Small "Add" button used on product cards. */
export function QuickAdd({ slug, name }: { slug: string; name: string }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        add(slug, 1);
        setDone(true);
        window.setTimeout(() => setDone(false), 1600);
      }}
      aria-label={`Add ${name} to cart`}
      className={cn(
        "inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
        done
          ? "border-gold-dark bg-gold-dark text-ivory"
          : "border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory",
      )}
    >
      {done ? <Check aria-hidden className="size-3" /> : <ShoppingBag aria-hidden className="size-3" />}
      {done ? "Added" : "Add"}
    </button>
  );
}

"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart/useCart";

export default function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center justify-center p-2 text-espresso transition-colors hover:text-burgundy"
    >
      <ShoppingBag aria-hidden className="size-6 md:size-5" />
      <span className="sr-only">Cart, {count} {count === 1 ? "item" : "items"}</span>
      {count > 0 && (
        <span
          aria-hidden
          className="absolute -right-0.5 -top-0.5 flex size-4.5 items-center justify-center rounded-full bg-burgundy text-[10px] font-medium text-ivory"
        >
          {count}
        </span>
      )}
    </Link>
  );
}

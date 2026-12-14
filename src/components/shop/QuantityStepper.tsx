"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/lib/cart/store";

export default function QuantityStepper({
  value,
  onChange,
  label,
  min = 1,
}: {
  value: number;
  onChange: (next: number) => void;
  label: string;
  min?: number;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-stretch border border-espresso/25"
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="px-3 text-espresso transition-colors hover:bg-espresso hover:text-ivory disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-espresso"
      >
        <Minus aria-hidden className="size-3.5" />
        <span className="sr-only">Decrease quantity</span>
      </button>
      <span
        aria-live="polite"
        className="flex min-w-10 items-center justify-center text-sm font-medium tabular-nums text-espresso"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(MAX_QTY, value + 1))}
        disabled={value >= MAX_QTY}
        className="px-3 text-espresso transition-colors hover:bg-espresso hover:text-ivory disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-espresso"
      >
        <Plus aria-hidden className="size-3.5" />
        <span className="sr-only">Increase quantity</span>
      </button>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import ProductCard from "@/components/home/ProductCard";
import { products } from "@/data/products";
import { cn } from "@/lib/utils/cn";
import type { CollectionTier, FragranceFamily } from "@/types";

const families: FragranceFamily[] = ["Floral", "Fresh", "Woody", "Oriental"];
const tiers: CollectionTier[] = ["Affordable", "Premium", "Luxury"];
type Sort = "featured" | "price-asc" | "price-desc" | "name";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "border px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-300",
        active
          ? "border-espresso bg-espresso text-ivory"
          : "border-espresso/20 text-espresso/80 hover:border-espresso",
      )}
    >
      {children}
    </button>
  );
}

/** Real search + family/tier filters + sorting over the catalogue. */
export default function ShopBrowser() {
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState<FragranceFamily | null>(null);
  const [tier, setTier] = useState<CollectionTier | null>(null);
  const [sort, setSort] = useState<Sort>("featured");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (family && p.family !== family) return false;
      if (tier && p.tier !== tier) return false;
      if (!q) return true;
      const haystack = [p.name, p.family, p.tier, p.description, ...p.notes.top, ...p.notes.heart, ...p.notes.base]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, family, tier, sort]);

  const filtered = query || family || tier;
  const reset = () => {
    setQuery("");
    setFamily(null);
    setTier(null);
  };

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-espresso/10 py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search perfumes or notes</span>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-taupe" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or note — rose, oud, jasmine…"
              className="w-full border border-espresso/20 bg-ivory py-3 pl-11 pr-4 text-sm text-espresso placeholder:text-taupe focus:border-espresso focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-taupe-deep">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="border border-espresso/20 bg-ivory px-3 py-3 text-xs normal-case tracking-normal text-espresso focus:border-espresso focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Fragrance family">
            <span className="mr-1 text-[10px] uppercase tracking-[0.24em] text-taupe">Family</span>
            {families.map((f) => (
              <Chip key={f} active={family === f} onClick={() => setFamily(family === f ? null : f)}>{f}</Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Collection tier">
            <span className="mr-1 text-[10px] uppercase tracking-[0.24em] text-taupe">Tier</span>
            {tiers.map((t) => (
              <Chip key={t} active={tier === t} onClick={() => setTier(tier === t ? null : t)}>{t}</Chip>
            ))}
          </div>
        </div>
      </div>

      <p aria-live="polite" className="mt-6 flex items-center gap-4 text-sm text-taupe-deep">
        Showing {results.length} of {products.length} perfumes
        {filtered && (
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 text-espresso underline underline-offset-4">
            <X aria-hidden className="size-3.5" /> Clear filters
          </button>
        )}
      </p>

      {results.length > 0 ? (
        <ul role="list" className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8">
          {results.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-12 border border-dashed border-espresso/20 px-6 py-16 text-center">
          <p className="font-display text-2xl text-espresso">No perfumes match that search.</p>
          <p className="mt-2 text-sm text-taupe-deep">Try a different note, or clear the filters.</p>
          <button type="button" onClick={reset} className="mt-6 bg-espresso px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory hover:bg-burgundy">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

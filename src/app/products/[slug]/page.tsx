import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import ProductCard from "@/components/home/ProductCard";
import { AddToCartPanel } from "@/components/shop/AddToCart";
import ProductViewer from "@/components/shop/ProductViewer";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils/format-price";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return { title: product.name, description: product.description };
}

const noteLayers = [
  { key: "top", label: "Top notes", hint: "The first impression" },
  { key: "heart", label: "Heart notes", hint: "The character" },
  { key: "base", label: "Base notes", hint: "What lingers on skin" },
] as const;

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // params is read inside Suspense so unknown slugs still render (then 404).
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug)
    .sort(
      (a, b) =>
        Number(b.family === product.family) + Number(b.tier === product.tier) * 0.5 -
        (Number(a.family === product.family) + Number(a.tier === product.tier) * 0.5),
    )
    .slice(0, 3);

  return (
    <>
      <section className="bg-ivory pb-20 pt-8 sm:pb-24 sm:pt-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-taupe">
            <Link href="/" className="hover:text-espresso">Home</Link>
            <ChevronRight aria-hidden className="size-3" />
            <Link href="/shop" className="hover:text-espresso">Shop</Link>
            <ChevronRight aria-hidden className="size-3" />
            <span className="text-espresso">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <ProductViewer
              image={product.image}
              imageAlt={product.imageAlt}
              liquidColor={product.liquidColor}
              name={product.name}
            />

            <div className="flex flex-col">
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-dark">
                {product.family} · {product.tier} tier
              </p>
              <h1 className="mt-3 font-display text-4xl leading-tight text-espresso sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-taupe-deep">{product.description}</p>

              <p className="mt-8 font-display text-3xl text-espresso">{formatPrice(product.price)}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-taupe">
                {product.size} · {product.concentration}
              </p>

              <div className="mt-8">
                <AddToCartPanel slug={product.slug} name={product.name} />
              </div>

              <ul className="mt-8 space-y-2 border-t border-espresso/10 pt-6 text-sm text-taupe-deep">
                <li>Cash on delivery at launch.</li>
                <li>Sample catalogue: names and prices are illustrative.</li>
              </ul>

              <div className="mt-10">
                <h2 className="text-[11px] font-medium uppercase tracking-[0.3em] text-espresso">
                  Fragrance pyramid
                </h2>
                <dl className="mt-5 divide-y divide-espresso/10 border-y border-espresso/10">
                  {noteLayers.map((layer) => (
                    <div key={layer.key} className="grid grid-cols-[7.5rem_1fr] gap-4 py-4 sm:grid-cols-[9rem_1fr]">
                      <dt>
                        <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-dark">
                          {layer.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-taupe">{layer.hint}</span>
                      </dt>
                      <dd className="font-display text-lg text-espresso">
                        {product.notes[layer.key].join(" · ")}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="related-title" className="border-t border-espresso/10 bg-cream py-16 sm:py-20">
        <Container>
          <h2 id="related-title" className="font-display text-3xl text-espresso">
            You may also like
          </h2>
          <ul role="list" className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

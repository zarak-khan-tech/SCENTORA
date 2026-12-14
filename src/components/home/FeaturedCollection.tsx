import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/home/ProductCard";
import { products } from "@/data/products";

/** Featured perfumes (PRD §5.1) rendered from the central mock catalogue. */
export default function FeaturedCollection() {
  return (
    <section
      id="featured"
      aria-labelledby="featured-title"
      className="bg-ivory py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Signature Selection"
          title="The Featured Collection"
          titleId="featured-title"
          lede="Six sample compositions from our opening range — every one an eau de parfum, priced from everyday to exceptional. Open any scent for its full notes, or add it straight to your cart."
        />
        <ul
          role="list"
          className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 sm:mt-14 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8"
        >
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-block border border-espresso px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-espresso transition-colors duration-300 hover:bg-espresso hover:text-ivory"
          >
            Browse the full shop
          </Link>
        </div>
      </Container>
    </section>
  );
}

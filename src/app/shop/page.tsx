import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ShopBrowser from "@/components/shop/ShopBrowser";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse every SCENTORA eau de parfum — search, filter by fragrance family and tier, and sort by price.",
};

export default function ShopPage() {
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="The Shop"
          title="All Perfumes"
          lede="Six eau de parfum across three tiers. Search by name or note, filter by fragrance family, and open any scent for its full story."
        />
        <div className="mt-10">
          <ShopBrowser />
        </div>
      </Container>
    </section>
  );
}

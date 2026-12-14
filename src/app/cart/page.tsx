import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import CartView from "@/components/shop/CartView";

export const metadata: Metadata = { title: "Your Cart" };

export default function CartPage() {
  return (
    <section className="bg-ivory py-14 sm:py-20">
      <Container>
        <h1 className="font-display text-4xl text-espresso sm:text-5xl">Your Cart</h1>
        <CartView />
      </Container>
    </section>
  );
}

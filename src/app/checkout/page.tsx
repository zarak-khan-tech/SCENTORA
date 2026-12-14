import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import CheckoutForm from "@/components/shop/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <section className="bg-ivory py-14 sm:py-20">
      <Container>
        <CheckoutForm />
      </Container>
    </section>
  );
}

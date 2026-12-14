"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { OrderSummary } from "@/components/shop/CartView";
import { useCart, type DetailedLine } from "@/lib/cart/useCart";
import { siteConfig } from "@/lib/constants/site";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";

interface Fields {
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  notes: string;
}
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", phone: "", email: "", city: "", address: "", notes: "" };

/** Pakistani mobile: 03XXXXXXXXX or +923XXXXXXXXX (spaces/dashes ignored). */
function validPkMobile(v: string) {
  return /^(?:\+92|0092|0)?3\d{9}$/.test(v.replace(/[\s-]/g, ""));
}

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 3) e.name = "Please enter your full name.";
  if (!validPkMobile(f.phone)) e.phone = "Enter a valid mobile number, e.g. 0300 1234567.";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "That email address does not look right.";
  if (f.city.trim().length < 2) e.city = "Please enter your city.";
  if (f.address.trim().length < 10) e.address = "Please enter your full delivery address.";
  return e;
}

interface Placed {
  ref: string;
  fields: Fields;
  lines: DetailedLine[];
  total: number;
}

function buildMail(o: Placed) {
  const items = o.lines
    .map((l) => `- ${l.product.name} (${l.product.size}) x ${l.qty} = ${formatPrice(l.lineTotal)}`)
    .join("\n");
  const body = [
    `New SCENTORA order ${o.ref} (Cash on delivery)`,
    "",
    items,
    `Total: ${formatPrice(o.total)} (delivery to be confirmed)`,
    "",
    `Name: ${o.fields.name}`,
    `Phone: ${o.fields.phone}`,
    o.fields.email ? `Email: ${o.fields.email}` : "",
    `City: ${o.fields.city}`,
    `Address: ${o.fields.address}`,
    o.fields.notes ? `Notes: ${o.fields.notes}` : "",
  ]
    .filter((l, i, a) => l !== "" || a[i - 1] !== "")
    .join("\n");
  return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(`Order ${o.ref}`)}&body=${encodeURIComponent(body)}`;
}

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-espresso">
        {label} {optional && <span className="normal-case tracking-normal text-taupe">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-burgundy">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (bad?: string) =>
  cn(
    "w-full border bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe focus:outline-none",
    bad ? "border-burgundy" : "border-espresso/25 focus:border-espresso",
  );

export default function CheckoutForm() {
  const { lines, subtotal, clear } = useCart();
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [placed, setPlaced] = useState<Placed | null>(null);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  if (placed) {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <CheckCircle2 aria-hidden className="mx-auto size-12 text-gold-dark" />
        <h1 className="mt-6 font-display text-4xl text-espresso sm:text-5xl">Thank you, {placed.fields.name.split(" ")[0]}.</h1>
        <p className="mt-3 text-taupe-deep">
          Your order reference is <strong className="text-espresso">{placed.ref}</strong>.
        </p>
        <div className="mt-8 border border-espresso/15 bg-cream p-6 text-left">
          <ul className="divide-y divide-espresso/10 text-sm">
            {placed.lines.map((l) => (
              <li key={l.product.slug} className="flex justify-between py-2.5">
                <span>{l.product.name} × {l.qty}</span>
                <span className="tabular-nums">{formatPrice(l.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between border-t border-espresso/15 pt-4 font-display text-xl text-espresso">
            <span>Total (cash on delivery)</span>
            <span className="tabular-nums">{formatPrice(placed.total)}</span>
          </p>
        </div>
        <p className="mt-6 rounded-sm border border-gold-mid/50 bg-gold/10 p-4 text-sm leading-relaxed text-espresso">
          <strong>Demo checkout:</strong> this store has no server yet, so your order is not saved
          online. Press the button below to send this order to SCENTORA by email.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={buildMail(placed)} className="bg-espresso px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory hover:bg-burgundy">
            Email my order
          </a>
          <Link href="/shop" className="border border-espresso px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-espresso hover:bg-espresso hover:text-ivory">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="border border-dashed border-espresso/20 px-6 py-20 text-center">
        <p className="font-display text-2xl text-espresso">Your cart is empty.</p>
        <Link href="/shop" className="mt-8 inline-block bg-espresso px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ivory hover:bg-burgundy">
          Browse the shop
        </Link>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(f);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`co-${first}`)?.focus();
      return;
    }
    const ref = `SCN-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setPlaced({ ref, fields: f, lines, total: subtotal });
    clear();
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <h1 className="font-display text-4xl text-espresso sm:text-5xl">Checkout</h1>
      <p className="mt-3 text-taupe-deep">Cash on delivery — you pay when your perfume arrives.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          <Field id="co-name" label="Full name" error={errors.name}>
            <input id="co-name" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "co-name-error" : undefined} className={inputCls(errors.name)} />
          </Field>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="co-phone" label="Mobile number" error={errors.phone}>
              <input id="co-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0300 1234567" value={f.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "co-phone-error" : undefined} className={inputCls(errors.phone)} />
            </Field>
            <Field id="co-email" label="Email" optional error={errors.email}>
              <input id="co-email" type="email" autoComplete="email" value={f.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "co-email-error" : undefined} className={inputCls(errors.email)} />
            </Field>
          </div>
          <Field id="co-city" label="City" error={errors.city}>
            <input id="co-city" autoComplete="address-level2" value={f.city} onChange={set("city")} aria-invalid={!!errors.city} aria-describedby={errors.city ? "co-city-error" : undefined} className={inputCls(errors.city)} />
          </Field>
          <Field id="co-address" label="Delivery address" error={errors.address}>
            <textarea id="co-address" rows={3} autoComplete="street-address" value={f.address} onChange={set("address")} aria-invalid={!!errors.address} aria-describedby={errors.address ? "co-address-error" : undefined} className={inputCls(errors.address)} />
          </Field>
          <Field id="co-notes" label="Order notes" optional>
            <textarea id="co-notes" rows={2} value={f.notes} onChange={set("notes")} className={inputCls()} />
          </Field>
          <button type="submit" className="w-full bg-espresso px-8 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-burgundy sm:w-auto">
            Place order · Cash on delivery
          </button>
        </form>
        <OrderSummary />
      </div>
    </>
  );
}

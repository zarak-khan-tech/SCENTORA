"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";
import Wordmark from "@/components/layout/Wordmark";
import CartLink from "@/components/layout/CartLink";
import { siteConfig } from "@/lib/constants/site";

/**
 * Sticky site header with a full-screen mobile overlay (PRD §5.2).
 * The overlay is an aria-modal dialog with a complete accessibility
 * envelope (V5 finalization pass):
 *   - focus moves into the dialog on open and returns to the toggle on
 *     EVERY close path (toggle, Escape, link tap) via the effect cleanup;
 *   - Tab / Shift+Tab cycle inside the dialog (focus trap);
 *   - everything outside the header subtree is made `inert` while the
 *     dialog is open, so neither keyboard focus nor pointer input can
 *     reach the page behind it (background scrolling stays locked too).
 *
 * The dialog is rendered as a SIBLING of the <header>, not a child: the
 * header carries `backdrop-blur`, and a fixed descendant inside a
 * backdrop-filter context loses its solid background in software
 * compositing (measured — hero content painted through the menu).
 * As a body-level sibling it paints opaque reliably. The visual design
 * is unchanged.
 */
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dialog = document.getElementById("mobile-menu");
    const header = headerRef.current;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    // Make every top-level element outside the header/dialog inert:
    // no focus, no clicks, no assistive-tech access behind the dialog.
    const background = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement &&
        el.tagName !== "SCRIPT" &&
        el.tagName !== "TEMPLATE" &&
        el !== dialog &&
        el !== header &&
        !(header && header.contains(el)),
    );
    background.forEach((el) => {
      el.inert = true;
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusables = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      const inside = active instanceof Node && dialog.contains(active);
      if (event.shiftKey) {
        if (active === first || !inside) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !inside) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    // Viewport-crossing guard (post-finalization audit): if the viewport
    // grows to desktop width while the menu is open — resize or rotation —
    // close it immediately. The desktop nav takes over, and this effect's
    // cleanup un-inerts the background and releases the scroll lock.
    // (No synchronous setState here: the toggle only exists below `md`, so
    // the menu can only be open while the viewport is mobile; every
    // mobile→desktop crossing fires the change listener below.)
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    desktop.addEventListener("change", onDesktop);

    const toggle = toggleRef.current;
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
      document.body.style.overflow = "";
      background.forEach((el) => {
        el.inert = false;
      });
      // one restore point for every close path
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-espresso/10 bg-ivory/90 backdrop-blur-sm"
      >
        <Container className="flex h-16 items-center justify-between sm:h-20">
          <Wordmark />
          <nav aria-label="Primary" className="hidden items-center gap-8 md:ml-auto md:mr-6 md:flex">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="link-underline -my-3 inline-flex items-center py-3 text-[11px] font-medium uppercase tracking-[0.24em] text-espresso/80 transition-colors hover:text-espresso"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
          <CartLink />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex items-center justify-center p-2 text-espresso md:hidden"
          >
            <Menu aria-hidden className="size-6" />
            <span className="sr-only">Open menu</span>
          </button>
          </div>
        </Container>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-ivory md:hidden"
        >
          <Container className="flex h-16 items-center justify-between sm:h-20">
            <Wordmark />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center p-2 text-espresso"
            >
              <X aria-hidden className="size-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </Container>
          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col items-center justify-center gap-9"
          >
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl text-espresso transition-colors hover:text-burgundy"
              >
                {link.label}
              </Link>
            ))}
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-taupe-deep">
              {siteConfig.codNote}
            </p>
          </nav>
        </div>
      )}
    </>
  );
}

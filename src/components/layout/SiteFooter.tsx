import Link from "next/link";
import Container from "@/components/ui/Container";
import Wordmark from "@/components/layout/Wordmark";
import { siteConfig } from "@/lib/constants/site";

/**
 * Site footer (PRD §5.1). Contact details are SAMPLE placeholders — no
 * real channels exist yet, and inventing them is prohibited.
 */
export default function SiteFooter() {
  return (
    <footer id="contact" className="bg-espresso text-ivory">
      <Container className="grid gap-12 py-16 sm:py-20 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
        <div>
          <Wordmark className="text-ivory" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
            {siteConfig.description.replace("Phase 1 foundation build.", "")}
            {siteConfig.tagline}
          </p>
          <p className="mt-6 inline-flex items-center border border-gold/40 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-gold">
            {siteConfig.codNote}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
            Explore
          </h2>
          <ul className="mt-5 space-y-3">
            {siteConfig.navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="link-underline -my-1.5 inline-block py-1.5 text-sm text-ivory/80 transition-colors hover:text-ivory"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
            Support
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="link-underline -my-1.5 inline-block py-1.5 text-ivory/80 transition-colors hover:text-ivory"
                >
                {siteConfig.contactEmail}
              </a>
            </li>
            <li className="text-xs leading-relaxed text-ivory/60">
              {siteConfig.contactNote}
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ivory/10">
        <Container className="flex flex-col gap-2 py-6 text-[11px] tracking-wider text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.launchYear} {siteConfig.name} — {siteConfig.tagline}
          </p>
          <p>Crafted for Pakistan · {siteConfig.codNote}</p>
        </Container>
      </div>
    </footer>
  );
}

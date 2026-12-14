import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/constants/site";

/** Slim announcement strip (PRD §5.1). Claims are limited to supported business facts. */
export default function AnnouncementBar() {
  return (
    <aside aria-label="Announcement" className="bg-espresso text-ivory">
      <Container className="flex justify-center py-2">
        <p className="text-center text-[10px] uppercase tracking-[0.28em] text-ivory/85 sm:text-[11px]">
          {siteConfig.announcement}
        </p>
      </Container>
    </aside>
  );
}

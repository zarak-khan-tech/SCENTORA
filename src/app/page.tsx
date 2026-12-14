import Hero from "@/components/home/Hero";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import CollectionTiers from "@/components/home/CollectionTiers";
import FragranceFamilies from "@/components/home/FragranceFamilies";
import BrandStory from "@/components/home/BrandStory";

/** Phase 1 homepage — sections per PRD §5.1, composed from mock data. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollection />
      <CollectionTiers />
      <FragranceFamilies />
      <BrandStory />
    </>
  );
}

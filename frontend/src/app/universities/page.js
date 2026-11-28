import TopUniversitiesCurvedSection from "@/components/colleges/TopUniversitiesCurvedSection";
import CollegesScrollGallery from "@/components/colleges/CollegesScrollGallery";
import { resolvePageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return resolvePageMetadata("/universities", {
    title: "BBA Colleges & Universities in Nepal — TU PU KU Purbanchal",
    description:
      "Explore universities and colleges offering BBA in Nepal. Tribhuvan University (TU), Pokhara University (PU), Kathmandu University (KU), and Purbanchal University affiliated BBA colleges — courses, fees, and details.",
  });
}

export default function UniversitiesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. First Section: 3D Curved Cylindrical Panorama Carousel */}
      <TopUniversitiesCurvedSection />

      {/* 2. Scroll-Triggered Section: TU & PU Colleges Gallery */}
      <CollegesScrollGallery />
    </main>
  );
}

import TopUniversitiesCurvedSection from "@/components/colleges/TopUniversitiesCurvedSection";
import CollegesScrollGallery from "@/components/colleges/CollegesScrollGallery";
import { resolvePageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return resolvePageMetadata("/universities", {
    title: "BBA Colleges & Universities in Nepal: TU, PU, KU, Purbanchal & GU",
    description:
      "Explore universities and colleges offering BBA in Nepal, including Tribhuvan University (TU), Pokhara University (PU), Kathmandu University (KU), Purbanchal University, and Gandaki University (GU) affiliated BBA colleges, courses, and details.",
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

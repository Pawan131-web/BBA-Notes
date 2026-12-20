import BbaInfoSection from "@/components/bba-info/BbaInfoSection";
import { resolvePageMetadata } from "@/lib/metadata";
import { getResolvedContent } from "@/lib/content";

export async function generateMetadata() {
  return resolvePageMetadata("/about-bba", {
    title: "BBA Full Form & Course Details Nepal: TU, PU, KU, Purbanchal & GU",
    description:
      "BBA full form is Bachelor of Business Administration. Complete guide to the BBA course in Nepal: BBA syllabus, subjects, semesters, colleges, TU, PU, KU, Purbanchal, and Gandaki University (GU) BBA curriculum, careers after BBA, and course details for Nepali students.",
  });
}

export default async function AboutBbaPage() {
  const content = await getResolvedContent();
  return (
    <main className="min-h-screen bg-white">
      <BbaInfoSection content={content.bbaInfo} />
    </main>
  );
}

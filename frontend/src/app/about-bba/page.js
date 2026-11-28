import BbaInfoSection from "@/components/bba-info/BbaInfoSection";
import { resolvePageMetadata } from "@/lib/metadata";
import { getResolvedContent } from "@/lib/content";

export async function generateMetadata() {
  return resolvePageMetadata("/about-bba", {
    title: "BBA Full Form & Course Details Nepal — TU PU KU Purbanchal University",
    description:
      "BBA full form is Bachelor of Business Administration. Complete guide to the BBA course in Nepal: BBA syllabus, subjects, semesters, colleges, TU BBA, PU BBA, KU BBA curriculum, career after BBA, and BBA course details for Nepali students.",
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

import AboutUsSection from "@/components/about/AboutUsSection";
import { resolvePageMetadata } from "@/lib/metadata";
import { getResolvedContent } from "@/lib/content";

export async function generateMetadata() {
  return resolvePageMetadata("/about-us", {
    title: "About Us & Vision",
    description:
      "Learn about the mission, student-first vision, and academic standards of BBA Easy Notes, Nepal's dedicated learning platform for BBA students.",
  });
}

export default async function AboutUsPage() {
  const content = await getResolvedContent();
  return (
    <main className="min-h-screen bg-white">
      <AboutUsSection content={content.about} />
    </main>
  );
}

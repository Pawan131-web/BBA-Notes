import HeroSection from "@/components/home/HeroSection";
import UniversitySection from "@/components/home/UniversitySection";
import StudyResourcesSection from "@/components/home/StudyResourcesSection";
import PracticeTestsSection from "@/components/home/PracticeTestsSection";
import BbaGlanceSection from "@/components/home/BbaGlanceSection";
import BeforeYouStartSection from "@/components/home/BeforeYouStartSection";
import SeoTextSection from "@/components/home/SeoTextSection";
import {
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  resolvePageMetadata,
} from "@/lib/metadata";
import { getSettings, getContent } from "@/lib/api";
import { getMergedContent } from "@/lib/content";

export async function generateMetadata() {
  return resolvePageMetadata("/", {
    absoluteTitle: "BBA Easy Notes — Free BBA Notes, Syllabus & Past Papers Nepal | TU PU KU",
    description:
      "Free BBA notes, syllabus, and past question papers for TU, PU, KU & Purbanchal University students in Nepal. BBA (Bachelor of Business Administration) chapter-wise notes, model questions, and exam prep — all free in one place.",
  });
}

const SECTION_COMPONENTS = {
  hero: HeroSection,
  universities: UniversitySection,
  studyResources: StudyResourcesSection,
  practiceTests: PracticeTestsSection,
  bbaGlance: BbaGlanceSection,
  beforeYouStart: BeforeYouStartSection,
};

export default async function Home() {
  let items = null;
  let content = null;
  try {
    const [settingsRes, contentRes] = await Promise.all([
      getSettings(),
      getContent(),
    ]);
    if (Array.isArray(settingsRes?.data?.homeSections?.items) && settingsRes.data.homeSections.items.length > 0) {
      items = [...settingsRes.data.homeSections.items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }
    content = getMergedContent(contentRes?.data || {});
  } catch {
    content = getMergedContent({});
  }

  if (!content) {
    content = getMergedContent({});
  }

  if (items) {
    return (
      <>
        {items.map((item) => {
          if (item.id === "cta" || item.visible === false) return null;
          const Comp = SECTION_COMPONENTS[item.id];
          if (!Comp) return null;
          const blockContent = content[item.id];
          return <Comp key={item.id} content={blockContent} />;
        })}
        <SeoTextSection />
      </>
    );
  }

  // Fallback to static current order
  return (
    <>
      <HeroSection content={content.hero} />
      <UniversitySection />
      <StudyResourcesSection content={content.studyResources} />
      <PracticeTestsSection content={content.practiceTests} />
      <BbaGlanceSection content={content.bbaGlance} />
      <BeforeYouStartSection content={content.beforeYouStart} />
      <SeoTextSection />
    </>
  );
}

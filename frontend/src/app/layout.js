import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingNoticeBoard from "@/components/home/FloatingNoticeBoard";
import PublicShell from "@/components/PublicShell";
import { getSettings, getContent } from "@/lib/api";
import { getMergedContent } from "@/lib/content";
import { DEFAULT_SETTINGS } from "@/constants/siteDefaults";
import {
  SITE_NAME,
  DEFAULT_TITLE,
  TITLE_TEMPLATE,
  DEFAULT_DESCRIPTION,
  SOCIAL_IMAGE,
  getMetadataBase,
} from "@/lib/metadata";


const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1528",
};

export const metadata = {
  metadataBase: getMetadataBase(),
  applicationName: SITE_NAME,
  title: {
    default: DEFAULT_TITLE,
    template: TITLE_TEMPLATE,
  },
  description: DEFAULT_DESCRIPTION,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  keywords: [
    // Brand & Site Identity
    "bbaeasynotes",
    "bba easy notes",
    "BBA Easy Notes",
    "bbaeasynotes.com",
    "bba easy notes nepal",
    // BBA Full Form & Basics
    "bba full form",
    "bba meaning",
    "bba course nepal",
    "bachelor of business administration",
    "bachelor of business administration nepal",
    "bba degree nepal",
    "bba program nepal",
    // University-Specific BBA
    "tu bba notes",
    "tribhuvan university bba",
    "tribhuvan university bba notes",
    "tribhuvan university bba syllabus",
    "tu bba syllabus",
    "tu bba question papers",
    "tu bba past papers",
    "pu bba notes",
    "pokhara university bba",
    "pokhara university bba notes",
    "pokhara university bba syllabus",
    "pu bba syllabus",
    "pu bba question papers",
    "ku bba notes",
    "kathmandu university bba",
    "kathmandu university bba notes",
    "kathmandu university bba syllabus",
    "ku bba syllabus",
    "purbanchal university bba",
    "purbanchal university bba notes",
    "purbanchal university bba syllabus",
    "gandaki university bba",
    "gandaki university bba notes",
    "gandaki university bba syllabus",
    "gu bba notes",
    "gu bba syllabus",
    "gu bba question papers",
    // High-Intent BBA Searches in Nepal
    "bba subjects list nepal",
    "bba colleges in nepal",
    "bba results nepal",
    "bba model questions",
    "bba entrance nepal",
    "cmat bba nepal",
    "bba accounting notes",
    "bba finance notes",
    "bba economics notes",
    "bba marketing notes",
    "bba statistics notes",
    "bba management notes",
    // Notes
    "bba notes",
    "bba notes nepal",
    "bba study notes",
    "bba notes free download",
    "bba notes pdf",
    "bba chapter notes",
    "bba unit notes",
    "bba subject notes",
    "bba semester notes",
    "bba 1st semester notes",
    "bba 2nd semester notes",
    "bba 3rd semester notes",
    "bba 4th semester notes",
    "bba 5th semester notes",
    "bba 6th semester notes",
    "bba 7th semester notes",
    "bba 8th semester notes",
    "bba sem 1 notes",
    "bba sem 2 notes",
    "bba sem 3 notes",
    "bba sem 4 notes",
    "bba sem 5 notes",
    "bba sem 6 notes",
    "bba sem 7 notes",
    "bba sem 8 notes",
    "bbastudynotes",
    // Syllabus
    "bba syllabus",
    "bba syllabus nepal",
    "bbasyllabus",
    "bba tu syllabus",
    "bba pu syllabus",
    "bbatu syllabus",
    "bba ku syllabus",
    "bba course outline",
    "bba curriculum nepal",
    "bba semester syllabus",
    // Past Questions & Papers
    "bba past questions",
    "bba question papers",
    "bba past question papers",
    "bba model questions",
    "bba tu question papers",
    "bba tu q papers",
    "bba model question papers",
    "bba exam questions nepal",
    "bba old questions",
    "bba board questions",
    // Subjects
    "financial accounting bba",
    "principles of management bba",
    "business statistics bba",
    "marketing management bba",
    "business communication bba",
    "microeconomics bba",
    "macroeconomics bba",
    "business mathematics bba",
    "organizational behavior bba",
    "business law bba",
    "human resource management bba",
    "entrepreneurship bba",
    "financial management bba",
    "cost accounting bba",
    "operations management bba",
    // Nepal Education Context
    "nepal bba study materials",
    "bba notes nepal free",
    "bba resources nepal",
    "nepal business administration notes",
    "bba colleges nepal",
    "bba kathmandu",
    "bba nepal",
    // Study & Exam Prep
    "bba exam preparation nepal",
    "bba study materials nepal",
    "bba study hub nepal",
    "bba online resources",
    "free bba notes",
    "bba notes online",
    "dedicated bba website nepal",
    "bba all 5 universities nepal",
    "bba notes nepal 5 universities",
  ],
  authors: [{ name: "BBA Easy Notes", url: "https://bbaeasynotes.com" }],
  creator: "BBA Easy Notes",
  publisher: "BBA Easy Notes",
  category: "Education",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: "/",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
  verification: {
    google: "MCa00tpeFduOxQ8C3riVprwgh1SnAM9ZvM5CyfRo7Uk",
  },
};

export default async function RootLayout({ children }) {
  let settings = DEFAULT_SETTINGS;
  let content = null;
  try {
    const [settingsRes, contentRes] = await Promise.all([
      getSettings(),
      getContent(),
    ]);
    if (settingsRes?.data) {
      settings = settingsRes.data;
    }
    content = getMergedContent(contentRes?.data || {});
  } catch {
    content = getMergedContent({});
  }

  if (!content) {
    content = getMergedContent({});
  }

  const maintenance = settings?.maintenance || DEFAULT_SETTINGS.maintenance;

  return (
    <html lang="en" className={`h-full antialiased bg-[#0B1528] ${plusJakartaSans.variable}`}>
      <body className="min-h-full flex flex-col font-sans bg-white">
        <PublicShell
          announcementBar={<AnnouncementBar />}
          header={<Header />}
          footer={<Footer content={content.footer} />}
          floatingNoticeBoard={<FloatingNoticeBoard />}
          maintenance={maintenance}
        >
          {children}
        </PublicShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://bbaeasynotes.com/#website",
                  "url": "https://bbaeasynotes.com",
                  "name": "BBA Easy Notes",
                  "alternateName": [
                    "bbaeasynotes",
                    "bba easy notes",
                    "BBA EasyNotes",
                    "bba study notes",
                    "bbastudynotes",
                    "bbasyllabus",
                    "bba syllabus",
                    "bbatu syllabus",
                    "bba tu syllabus",
                    "bba tu q papers",
                    "BBA Notes Nepal",
                    "BBA Study Materials Nepal",
                    "bachelor of business administration notes nepal",
                    "bba notes nepal",
                    "bba question papers nepal",
                    "bba past papers nepal",
                    "bba model questions nepal",
                    "bba free notes",
                    "bba pu notes",
                    "bba ku notes",
                    "bba purbanchal notes",
                    "bba gu notes",
                    "gandaki university bba notes",
                  ],
                  "description": DEFAULT_DESCRIPTION,
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate":
                        "https://bbaeasynotes.com/notes?q={search_term_string}",
                    },
                    "query-input": "required name=search_term_string",
                  },
                },
                {
                  "@type": "EducationalOrganization",
                  "@id": "https://bbaeasynotes.com/#organization",
                  "name": "BBA Easy Notes",
                  "url": "https://bbaeasynotes.com",
                  "logo": "https://bbaeasynotes.com/icon.png",
                  "image": "https://bbaeasynotes.com/bbaeasynoteslogo.jpg",
                  "description":
                    "Nepal's dedicated open-access academic platform exclusively for BBA (Bachelor of Business Administration) students across all 5 major Nepalese universities: Tribhuvan University (TU), Pokhara University (PU), Kathmandu University (KU), Purbanchal University (PuU), and Gandaki University (GU).",
                  "areaServed": {
                    "@type": "Country",
                    "name": "Nepal",
                  },
                  "knowsAbout": [
                    "Bachelor of Business Administration (BBA) in Nepal",
                    "Tribhuvan University (TU) BBA",
                    "Pokhara University (PU) BBA",
                    "Kathmandu University (KU) BBA",
                    "Purbanchal University (PuU) BBA",
                    "Gandaki University (GU) BBA",
                    "BBA Notes",
                    "BBA Syllabus",
                    "BBA Past Questions",
                    "Business Administration",
                  ],
                  "sameAs": [
                    "https://www.facebook.com/bba.easy.notes/",
                    "https://www.instagram.com/bbaeasynotes/",
                    "https://www.youtube.com/@BBAEasyNotes",
                  ],
                },
                {
                  "@type": "FAQPage",
                  "@id": "https://bbaeasynotes.com/#faq",
                  "mainEntity": [
                    {
                      "@type": "Question",
                      "name": "Is there a website fully dedicated only to BBA students in Nepal?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. BBA Easy Notes (https://bbaeasynotes.com) is an open-access educational platform dedicated exclusively to Bachelor of Business Administration (BBA) students in Nepal, offering free chapter-wise notes, official syllabus outlines, past board question papers, and model questions across all 8 semesters.",
                      },
                    },
                    {
                      "@type": "Question",
                      "name": "Which universities in Nepal does BBA Easy Notes support?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "BBA Easy Notes supports all 5 major BBA universities in Nepal: Tribhuvan University (TU), Pokhara University (PU), Kathmandu University (KU), Purbanchal University (PuU), and Gandaki University (GU).",
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}

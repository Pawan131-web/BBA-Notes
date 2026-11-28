import "./globals.css";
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

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12264F",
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
    "BBA notes Nepal",
    "Tribhuvan University BBA syllabus",
    "Pokhara University BBA syllabus",
    "PU BBA notes",
    "TU BBA notes",
    "BBA past question papers Nepal",
    "BBA model questions",
    "BBA finance notes Nepal",
    "BBA exam preparation Nepal",
    "Kathmandu University BBA",
    "Purbanchal University BBA",
    "BBA study materials Nepal",
  ],
  authors: [{ name: "Pawan Rimal", url: "https://pawanrimal.com.np" }],
  creator: "Pawan Rimal",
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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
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
                    "BBA EasyNotes",
                    "BBA Notes Nepal",
                    "BBA Study Materials Nepal",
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
                    "Comprehensive academic resource portal for Bachelor of Business Administration (BBA) students across Tribhuvan University, Pokhara University, Kathmandu University, and Purbanchal University in Nepal.",
                  "founder": {
                    "@type": "Person",
                    "name": "Pawan Rimal",
                    "url": "https://pawanrimal.com.np",
                  },
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}

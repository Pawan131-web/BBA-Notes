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

export const instant = false;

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
    "bbaeasynotes",
    "bba easy notes",
    "bba study notes",
    "bbastudynotes",
    "bbasyllabus",
    "bba syllabus",
    "bbatu syllabus",
    "bba tu syllabus",
    "bba tu q papers",
    "bba tu question papers",
    "bba past questions",
    "bba model questions",
    "bba notes nepal",
    "tu bba notes",
    "pu bba notes",
    "bba pu syllabus",
    "tribhuvan university bba syllabus",
    "pokhara university bba syllabus",
    "bba finance notes nepal",
    "bba exam preparation nepal",
    "kathmandu university bba",
    "purbanchal university bba",
    "nepal bba study materials",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Bebas+Neue&family=Caveat:wght@400;500;600;700&family=Cinzel:wght@600;700;800;900&family=Comic+Neue:ital,wght@0,400;0,700;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,400;1,600&family=Fredoka:wght@600;700;800&family=Kalam:wght@400;700&family=Nunito:wght@700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700;1,800&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; } window.scrollTo(0,0);`,
          }}
        />
      </head>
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

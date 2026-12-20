// src/lib/metadata.js
// Shared metadata defaults and builder for SEO, Open Graph, Twitter cards, and canonical URLs.

import { getSettings } from "@/lib/api";

export const SITE_NAME = "BBA Easy Notes";
export const DEFAULT_TITLE = "BBA Easy Notes: Free BBA Notes, Syllabus & Past Papers in Nepal";
export const TITLE_TEMPLATE = "%s | BBA Easy Notes";
export const DEFAULT_DESCRIPTION =
  "Nepal's dedicated platform exclusively for BBA students, supporting all 5 major universities: Tribhuvan University (TU), Pokhara University (PU), Kathmandu University (KU), Purbanchal University, and Gandaki University (GU). Free chapter-wise notes, syllabus, past papers, and model questions for all 8 semesters.";

export const SOCIAL_IMAGE = {
  url: "/bbaeasynoteslogo.jpg",
  width: 2048,
  height: 2048,
  alt: "BBA Easy Notes",
};

export function getMetadataBase() {
  const fallback = process.env.NODE_ENV === "production" ? "https://bbaeasynotes.com" : "http://localhost:3000";
  const raw = (process.env.SITE_URL || fallback).trim();
  try {
    return new URL(raw);
  } catch {
    return new URL("https://bbaeasynotes.com");
  }
}

/**
 * Builds page metadata with consistent Open Graph, Twitter card, and canonical URL fields.
 * Relative URLs are resolved to absolute URLs via root metadataBase.
 */
export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  robots,
}) {
  const pageDescription = description || DEFAULT_DESCRIPTION;
  const fullTitle =
    absoluteTitle || (title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE);

  const meta = {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description: pageDescription,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description: pageDescription,
      ...(path ? { url: path } : {}),
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: pageDescription,
      images: [SOCIAL_IMAGE.url],
    },
  };

  if (path) {
    meta.alternates = { canonical: path };
  }

  if (robots) {
    meta.robots = robots;
  }

  return meta;
}

/**
 * Resolves page metadata dynamically from the saved seoPages settings,
 * falling back to the page's standard default metadata.
 */
export async function resolvePageMetadata(path, fallback = {}) {
  let finalTitle = fallback.title;
  let finalAbsoluteTitle = fallback.absoluteTitle;
  let finalDescription = fallback.description || DEFAULT_DESCRIPTION;
  let finalRobots = fallback.robots;

  try {
    const res = await getSettings();
    const pages = res?.data?.seoPages?.pages;
    if (Array.isArray(pages)) {
      const match = pages.find((p) => p && p.path === path);
      if (match) {
        if (match.title && match.title.trim()) {
          if (fallback.absoluteTitle) {
            finalAbsoluteTitle = match.title.trim();
          } else {
            finalTitle = match.title.trim();
          }
        }
        if (match.description && match.description.trim()) {
          finalDescription = match.description.trim();
        }
        if (match.noindex) {
          finalRobots = { index: false, follow: false };
        }
      }
    }
  } catch {
    // If settings API is unreachable, fall back to default metadata
  }

  return buildPageMetadata({
    title: finalTitle,
    absoluteTitle: finalAbsoluteTitle,
    description: finalDescription,
    path,
    robots: finalRobots,
  });
}

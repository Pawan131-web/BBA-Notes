import { notFound } from "next/navigation";
import { resolvePageMetadata } from "@/lib/metadata";
import { getSettings } from "@/lib/api";
import { DEFAULT_PAGE_FLAGS } from "@/constants/launch";
import CommunityClient from "@/components/community/CommunityClient";

export async function generateMetadata() {
  return resolvePageMetadata("/community", {
    title: "BBA Community — Connect, Ask & Learn Together",
    description:
      "A dedicated hub for BBA students across Nepal to ask questions, discuss semester coursework, share study materials, and learn together.",
    robots: {
      index: true,
      follow: true,
    },
  });
}

export default async function CommunityPage() {
  let pageFlags = DEFAULT_PAGE_FLAGS;
  try {
    const res = await getSettings();
    if (res?.data?.pageFlags) {
      pageFlags = res.data.pageFlags;
    }
  } catch {}

  if (pageFlags.community === false) {
    notFound();
  }

  return (
    <main className="relative overflow-hidden w-full min-h-[85vh] bg-gradient-to-b from-[#0b1b34] via-[#173660] to-[#254e82] flex flex-col justify-center">
      <CommunityClient />
    </main>
  );
}

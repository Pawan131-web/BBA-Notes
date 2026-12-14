import React from "react";
import { resolvePageMetadata } from "@/lib/metadata";
import CookingComingSoon from "@/components/support/CookingComingSoon";

export async function generateMetadata() {
  return resolvePageMetadata("/support", {
    title: "Support Us • BBA Easy Notes",
    description:
      "We are cooking behind the scenes to bring this experience to life. Support BBA Easy Notes to help keep study notes, syllabus, and resources free forever.",
    robots: {
      index: true,
      follow: true,
    },
  });
}

// Temporarily always enabled until admin panel pageFlags controls are redesigned.
export default function SupportPage() {
  return (
    <div className="w-full min-h-[calc(100vh-80px)] flex flex-col">
      <CookingComingSoon />
    </div>
  );
}

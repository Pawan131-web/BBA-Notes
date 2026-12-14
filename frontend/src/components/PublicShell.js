"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import MaintenanceScreen from "@/components/MaintenanceScreen";
import SiteNoticeModal from "@/components/SiteNoticeModal";
import { Snowfall } from "@/components/fx";

/**
 * Checks if current pathname is a dedicated distraction-free reader page:
 * - Notes reader: e.g. /notes/tu-english-i/read
 * - Question paper reader: e.g. /resources/past-questions/tu/semester-1
 */
function isReaderPage(pathname) {
  if (!pathname) return false;
  if (pathname.includes("/read")) return true;
  if (/^\/resources\/past-questions\/[^/]+\/[^/]+/.test(pathname)) return true;
  return false;
}

/**
 * Renders public site chrome (announcement bar, header, footer, floating notice board)
 * and the invisible analytics tracker on all non-admin routes, while keeping /admin completely isolated.
 * On dedicated reader pages, suppresses site chrome to provide an immersive full-page reading experience.
 */
export default function PublicShell({
  announcementBar,
  header,
  footer,
  floatingNoticeBoard,
  maintenance,
  children,
}) {
  const pathname = usePathname() || "";
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  // On page refresh or new load, ensure user starts at the top of the page
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);

      const handleBeforeUnload = () => {
        window.scrollTo(0, 0);
      };
      window.addEventListener("beforeunload", handleBeforeUnload);
      return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }
  }, []);

  if (isAdmin) {
    return <>{children}</>;
  }

  // If maintenance mode is active on public routes, render the friendly "Be right back" screen
  if (maintenance?.enabled) {
    return (
      <MaintenanceScreen
        message={maintenance.message}
        eta={maintenance.eta}
      />
    );
  }

  if (isReaderPage(pathname)) {
    return (
      <>
        <AnalyticsTracker />
        <main className="flex-1">{children}</main>
      </>
    );
  }

  return (
    <>
      <Snowfall />
      <AnalyticsTracker />
      <SiteNoticeModal />
      {announcementBar}
      {header}
      <main className="flex-1">{children}</main>
      {footer}
      {floatingNoticeBoard}
    </>
  );
}

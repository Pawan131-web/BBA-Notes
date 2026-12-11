"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  FileText,
  Bell,
  Inbox,
  CheckSquare,
  ChevronRight,
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  Plus,
  ExternalLink,
  Users,
  Heart,
  Award,
  Mail,
  BarChart3,
  Megaphone,
  Pin,
  Shield,
  HelpCircle,
  X,
  ArrowUpRight,
  Eye,
  GraduationCap,
  ChevronDown,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  getAdminAnalyticsSummary,
  getAdminHealthContent,
  getAdminAudit,
  updateAdminSetting,
} from "@/lib/adminApi";
import { useAdminRange } from "@/components/admin/RangeContext";
import { useAdminTheme } from "@/components/admin/ThemeContext";
import { useToast } from "@/components/admin/Toast";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import {
  AnnouncementPreviewIllustration,
  NoticeBoardPreviewIllustration,
  CommunityPreviewIllustration,
  SupportPreviewIllustration,
  ResultsPortalPreviewIllustration,
  ContactFormsPreviewIllustration,
  AnalyticsPreviewIllustration,
  MaintenancePreviewIllustration,
} from "@/components/admin/AdminIllustrations";

// ─────────────────────────────────────────────────────────────────────────────
// Sample Mock Data for Dev-Only ?demo=1 Mode (matches sketch exactly)
// ─────────────────────────────────────────────────────────────────────────────
const DEMO_KPI = {
  visitors: 1284,
  visitorsTrend: "+18% vs last week",
  pageviews: 4906,
  pageviewsTrend: "+9% vs last week",
  publishedUnits: 212,
  totalUnits: 236,
  newMessages: 2,
};

const DEMO_TRAFFIC_SERIES = [
  { date: "Mon", pageviews: 420, visitors: 140 },
  { date: "Tue", pageviews: 560, visitors: 180 },
  { date: "Wed", pageviews: 480, visitors: 160 },
  { date: "Thu", pageviews: 710, visitors: 220 },
  { date: "Fri", pageviews: 890, visitors: 270 },
  { date: "Sat", pageviews: 1100, visitors: 310 },
  { date: "Sun", pageviews: 1350, visitors: 390 },
];

const DEMO_LIVE_NOW = {
  count: 37,
  pages: [
    { path: "/notes", label: "/notes", count: 14, max: 20 },
    { path: "/notes/tu-microeconomics/read", label: "Reader", count: 10, max: 20 },
    { path: "/resources", label: "Past questions", count: 7, max: 20 },
    { path: "/", label: "Home", count: 4, max: 20 },
  ],
};

const DEMO_NEEDS_ATTENTION = [
  { id: "msg", label: "2 unread messages", action: "Open", href: "/admin/messages?status=new", tone: "rose" },
  { id: "verify", label: "3 units contain [VERIFY]", action: "Review", href: "/admin/review", tone: "amber" },
  { id: "files", label: "2 files waiting for approval", action: "Approve", href: "/admin/review", tone: "blue" },
];

const CONTROL_ICON_TONES = {
  amber: "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border-amber-200/70 dark:border-amber-800/40",
  orange: "bg-orange-50 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border-orange-200/70 dark:border-orange-800/40",
  violet: "bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400 border-violet-200/70 dark:border-violet-800/40",
  emerald: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-200/70 dark:border-emerald-800/40",
  blue: "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border-blue-200/70 dark:border-blue-800/40",
  muted: "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200/80 dark:border-slate-700/70",
  dangerOff: "bg-slate-100 dark:bg-slate-800 text-rose-500/80 dark:text-rose-400/80 border-slate-200/80 dark:border-slate-700/70",
  dangerOn: "bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800",
};

function formatPageRoute(path) {
  if (!path || path === "/") return { label: "Homepage", sub: "/" };
  if (path === "/notes") return { label: "Notes Library", sub: "/notes" };
  if (path === "/resources") return { label: "Resources Hub", sub: "/resources" };
  if (path === "/resources/past-questions") return { label: "Past Questions", sub: path };
  if (path === "/resources/syllabus") return { label: "Course Syllabus", sub: path };
  if (path === "/resources/model-questions") return { label: "Model Questions", sub: path };
  if (path === "/universities") return { label: "Universities & Colleges", sub: path };
  if (path === "/about-bba") return { label: "BBA Curriculum Guide", sub: path };
  if (path === "/community") return { label: "Community Forum", sub: path };
  if (path === "/support") return { label: "Support Us", sub: path };
  if (path === "/results" || path === "/result") return { label: "Results Portal", sub: path };
  if (path.startsWith("/notes/") && path.endsWith("/read")) {
    const slug = path.slice("/notes/".length, -"/read".length);
    const cleanName = slug.replace(/^tu-|^ku-|^pu-|^pou-/, "").replace(/-/g, " ");
    return { label: `Reader: ${cleanName.charAt(0).toUpperCase() + cleanName.slice(1)}`, sub: path };
  }
  if (path.startsWith("/notes/")) {
    const slug = path.slice("/notes/".length);
    const cleanName = slug.replace(/^tu-|^ku-|^pu-|^pou-/, "").replace(/-/g, " ");
    return { label: `Subject: ${cleanName.charAt(0).toUpperCase() + cleanName.slice(1)}`, sub: path };
  }
  if (path === "/test") return { label: "System Health Test", sub: "/test" };
  const clean = path.replace(/^\//, "").replace(/-/g, " ");
  return { label: clean.charAt(0).toUpperCase() + clean.slice(1), sub: path };
}

const DEMO_RECENT_ACTIVITY = [
  { id: "1", text: "Published unit 3, Microeconomics", time: "2h ago", tone: "green" },
  { id: "2", text: "Edited notice \"Exam routine\"", time: "5h ago", tone: "blue" },
  { id: "3", text: "Turned Community page on", time: "Yesterday", tone: "violet" },
];

// Sparkline SVG component
function Sparkline({ data = [20, 25, 22, 30, 28, 38, 45], color = "#1D5FD1", height = 28 }) {
  const min = Math.min(...data);
  const max = Math.max(...data) || 1;
  const range = max - min || 1;
  const width = 110;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={width} height={height} className="overflow-visible shrink-0">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

// Format time ago helper
function formatTimeAgo(iso) {
  if (!iso) return "recently";
  try {
    const diffMs = Date.now() - new Date(iso).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return "Yesterday";
    return `${diffDays}d ago`;
  } catch {
    return "recently";
  }
}

export default function AdminDashboardClient({
  admin,
  stats,
  initialAnalytics,
  initialHealth,
  initialAudit = [],
  initialSettings = {},
  subjects = [],
}) {
  const searchParams = useSearchParams();
  const toast = useToast();
  const { resolvedTheme } = useAdminTheme();
  const { range, setRange } = useAdminRange();

  // Development-only ?demo=1 detection (impossible in production)
  const isDemo = useMemo(() => {
    if (process.env.NODE_ENV === "production") return false;
    return searchParams.get("demo") === "1";
  }, [searchParams]);

  // Analytics State
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const [health, setHealth] = useState(initialHealth);
  const [auditLogs, setAuditLogs] = useState(initialAudit);
  const [settings, setSettings] = useState(initialSettings);

  // Maintenance Confirmation Modal state & active toggle lock
  const [confirmMaintenanceOpen, setConfirmMaintenanceOpen] = useState(false);
  const [maintenanceLoading, setMaintenanceLoading] = useState(false);
  const [togglingControl, setTogglingControl] = useState(null);

  // Traffic Chart visibility toggles & chart style
  const [showPageviews, setShowPageviews] = useState(true);
  const [showVisitors, setShowVisitors] = useState(true);
  const [overviewChartType, setOverviewChartType] = useState("area"); // "area" | "line" | "bar"
  const [kpisOpen, setKpisOpen] = useState(false);
  const [expandedKpi, setExpandedKpi] = useState(null); // "visitors" | "pageviews" | "subjects" | "units" | "resources" | "inbox" | null
  const [liveExpanded, setLiveExpanded] = useState(false);

  // Checklist dismissal state
  const [checklistDismissed, setChecklistDismissed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem("admin-checklist-dismissed") === "true";
    } catch {
      return false;
    }
  });

  // Fetch updated analytics when range changes
  useEffect(() => {
    if (isDemo) return;
    let cancelled = false;

    async function fetchRangeAnalytics() {
      const res = await getAdminAnalyticsSummary({ range });
      if (!cancelled && res.data) {
        setAnalytics(res.data);
      }
    }

    fetchRangeAnalytics();
    return () => {
      cancelled = true;
    };
  }, [range, isDemo]);

  // "Live now" 30-second interval refresh while tab is visible (preserves active range)
  useEffect(() => {
    if (isDemo) return;

    const interval = setInterval(async () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        const res = await getAdminAnalyticsSummary({ range });
        if (res.data?.liveNow !== undefined) {
          setAnalytics((prev) => ({
            ...prev,
            liveNow: res.data.liveNow,
            topPages: res.data.topPages || prev?.topPages,
          }));
        }
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [range, isDemo]);

  // ─────────────────────────────────────────────────────────────────────────
  // Site Control Center Switches: Optimistic Updates with Rollback
  // ─────────────────────────────────────────────────────────────────────────
  const handleToggleSetting = async (key, payload, settingLabel, controlId = key) => {
    if (togglingControl === controlId) return;
    const previous = { ...settings };
    setTogglingControl(controlId);

    // Optimistically update local state
    setSettings((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] || {}),
        ...payload,
      },
    }));

    try {
      const res = await updateAdminSetting(key, payload);

      if (res.error) {
        // Rollback on error
        setSettings(previous);
        toast.error(`Could not update ${settingLabel}: ${res.error}`);
      } else {
        toast.success(`${settingLabel} updated successfully.`);
        if (res.data) {
          setSettings((prev) => ({ ...prev, [key]: res.data?.value ?? res.data }));
        }
        // Re-fetch audit logs to show recent action
        getAdminAudit({ page: 1, limit: 5 }).then((auditRes) => {
          if (auditRes.data) setAuditLogs(auditRes.data);
        });
      }
    } finally {
      setTogglingControl(null);
    }
  };

  const confirmEnableMaintenance = async () => {
    setMaintenanceLoading(true);
    await handleToggleSetting(
      "maintenance",
      { enabled: true, message: settings.maintenance?.message || "We are performing scheduled maintenance. Please check back shortly." },
      "Maintenance mode",
      "maintenance"
    );
    setMaintenanceLoading(false);
    setConfirmMaintenanceOpen(false);
  };

  const rangeLabel =
    range === "today" ? "Today" : range === "30d" ? "Last 30 days" : "Last 7 days";

  // ─────────────────────────────────────────────────────────────────────────
  // Derived KPIs
  // ─────────────────────────────────────────────────────────────────────────
  const publishedSubjects = stats?.subjects?.published ?? 0;
  const totalSubjects =
    stats?.subjects?.total ??
    ((stats?.subjects?.published ?? 0) + (stats?.subjects?.unpublished ?? 0));
  const draftSubjects = Math.max(0, totalSubjects - publishedSubjects);

  const publishedUnits = stats?.units?.published ?? (isDemo ? DEMO_KPI.publishedUnits : 0);
  const totalUnits =
    stats?.units?.total ??
    (((stats?.units?.published ?? 0) + (stats?.units?.draft ?? 0)) ||
      (isDemo ? DEMO_KPI.totalUnits : 0));
  const draftUnits = Math.max(0, totalUnits - publishedUnits);

  const approvedResources = stats?.resources?.approved ?? 0;
  const pendingResources = stats?.resources?.pending ?? (health?.pendingResources ?? 0);
  const totalNotices = stats?.notices ?? 0;
  const newMessages = stats?.messages?.new ?? (isDemo ? DEMO_KPI.newMessages : 0);

  const visitorsCount = isDemo
    ? DEMO_KPI.visitors
    : analytics?.totals?.visitors ?? 0;
  const pageviewsCount = isDemo
    ? DEMO_KPI.pageviews
    : analytics?.totals?.pageviews ?? 0;
  const resourceClicksCount = analytics?.totals?.resourceClicks ?? 0;
  const searchesCount = analytics?.totals?.searches ?? 0;

  const devicesBreakdown = analytics?.devices || { desktop: 0, mobile: 0, tablet: 0, unknown: 0 };
  const totalDeviceEvents =
    (devicesBreakdown.desktop || 0) +
    (devicesBreakdown.mobile || 0) +
    (devicesBreakdown.tablet || 0) +
    (devicesBreakdown.unknown || 0);

  const prevVisitors = analytics?.previous?.visitors ?? 0;
  const prevPageviews = analytics?.previous?.pageviews ?? 0;

  const visitorTrend = isDemo
    ? DEMO_KPI.visitorsTrend
    : prevVisitors > 0
      ? `${((visitorsCount - prevVisitors) / prevVisitors * 100).toFixed(0)}% vs last period`
      : "+0% vs last period";

  const pageviewTrend = isDemo
    ? DEMO_KPI.pageviewsTrend
    : prevPageviews > 0
      ? `${((pageviewsCount - prevPageviews) / prevPageviews * 100).toFixed(0)}% vs last period`
      : "+0% vs last period";

  // Traffic series for Recharts
  const trafficSeries = useMemo(() => {
    if (isDemo) return DEMO_TRAFFIC_SERIES;
    if (Array.isArray(analytics?.series) && analytics.series.length > 0) {
      const useShortDate = analytics.series.length > 7;
      return analytics.series.map((item) => {
        const d = new Date(item.date);
        const dayLabel = useShortDate
          ? d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
          : d.toLocaleDateString("en-US", { weekday: "short" });
        return {
          date: dayLabel,
          fullDate: item.date,
          pageviews: item.pageviews || 0,
          visitors: item.visitors || 0,
        };
      });
    }
    return [];
  }, [analytics, isDemo]);

  // Live Now visitors & top pages
  const liveCount = isDemo ? DEMO_LIVE_NOW.count : analytics?.liveNow ?? 0;
  const liveTopPages = useMemo(() => {
    const sourcePages = isDemo ? DEMO_LIVE_NOW.pages : analytics?.topPages || [];
    const sliced = sourcePages.slice(0, 5);
    const maxCount = Math.max(...sliced.map((p) => (isDemo ? p.count : p.views) || 0), 1);
    const totalCount =
      sliced.reduce((sum, p) => sum + ((isDemo ? p.count : p.views) || 0), 0) || 1;

    return sliced.map((p) => {
      const count = (isDemo ? p.count : p.views) || 0;
      const formatted = formatPageRoute(p.path);
      return {
        path: p.path,
        label: isDemo && p.label ? p.label : formatted.label,
        sub: formatted.sub && formatted.sub !== formatted.label ? formatted.sub : null,
        count,
        max: maxCount,
        sharePct: Math.max(1, Math.round((count / totalCount) * 100)),
      };
    });
  }, [analytics, isDemo]);

  // Needs Attention items
  const needsAttentionItems = useMemo(() => {
    if (isDemo) return DEMO_NEEDS_ATTENTION;
    const items = [];
    if (health?.unreadMessages > 0) {
      items.push({
        id: "msg",
        label: `${health.unreadMessages} unread message${health.unreadMessages > 1 ? "s" : ""}`,
        action: "Open",
        href: "/admin/messages?status=new",
        tone: "rose",
      });
    }
    if (health?.unitsWithVerify > 0) {
      items.push({
        id: "verify",
        label: `${health.unitsWithVerify} unit${health.unitsWithVerify > 1 ? "s" : ""} contain [VERIFY]`,
        action: "Review",
        href: "/admin/review",
        tone: "amber",
      });
    }
    if (health?.pendingResources > 0) {
      items.push({
        id: "files",
        label: `${health.pendingResources} file${health.pendingResources > 1 ? "s" : ""} waiting for approval`,
        action: "Approve",
        href: "/admin/review",
        tone: "blue",
      });
    }
    if (health?.publishedSubjectsWithZeroUnits > 0) {
      items.push({
        id: "emptySub",
        label: `${health.publishedSubjectsWithZeroUnits} published subject${health.publishedSubjectsWithZeroUnits > 1 ? "s" : ""} with 0 units`,
        action: "View",
        href: "/admin/subjects",
        tone: "rose",
      });
    }
    return items;
  }, [health, isDemo]);

  // Recent activity items
  const recentActivities = useMemo(() => {
    if (isDemo) return DEMO_RECENT_ACTIVITY;
    return (auditLogs || []).slice(0, 5).map((log) => ({
      id: log.id,
      text: log.summary,
      time: formatTimeAgo(log.createdAt),
      tone: log.action.includes("publish") || log.action.includes("create")
        ? "green"
        : log.action.includes("delete")
          ? "rose"
          : log.action.includes("auth") || log.action.includes("login")
            ? "violet"
            : "blue",
    }));
  }, [auditLogs, isDemo]);

  // Site Control Center unified definitions (8 balanced items with visual preview illustrations)
  const controlItems = [
    {
      id: "announcement",
      title: "Announcement bar",
      description: "Top strip for latest news & alerts",
      icon: Megaphone,
      illustration: AnnouncementPreviewIllustration,
      checked: Boolean(settings.announcement?.enabled),
      onLabel: "Live",
      offLabel: "Off",
      tone: "amber",
      href: "/admin/site/banner",
      onToggle: () =>
        handleToggleSetting(
          "announcement",
          { enabled: !settings.announcement?.enabled },
          "Announcement bar",
          "announcement"
        ),
    },
    {
      id: "noticeBoard",
      title: "Floating notice board (bottom-right)",
      description: "Floating campus posts and updates in bottom-right dock",
      icon: Pin,
      illustration: NoticeBoardPreviewIllustration,
      checked: Boolean(settings.pageFlags?.noticeBoard ?? true),
      onLabel: "Live",
      offLabel: "Hidden",
      tone: "orange",
      href: "/admin/notices",
      onToggle: () =>
        handleToggleSetting(
          "pageFlags",
          { noticeBoard: !(settings.pageFlags?.noticeBoard ?? true) },
          "Floating notice board (bottom-right)",
          "noticeBoard"
        ),
    },
    {
      id: "community",
      title: "Community page",
      description: "Student preview and waitlist",
      icon: Users,
      illustration: CommunityPreviewIllustration,
      checked: Boolean(settings.pageFlags?.community ?? true),
      onLabel: "Visible",
      offLabel: "Hidden",
      tone: "violet",
      href: "/admin/site/pages",
      onToggle: () =>
        handleToggleSetting(
          "pageFlags",
          { community: !(settings.pageFlags?.community ?? true) },
          "Community page",
          "community"
        ),
    },
    {
      id: "support",
      title: "Support page",
      description: "Buy us a book contribution page",
      icon: Heart,
      illustration: SupportPreviewIllustration,
      checked: Boolean(settings.pageFlags?.support ?? false),
      onLabel: "Visible",
      offLabel: "Hidden",
      tone: "emerald",
      href: "/admin/site/pages",
      onToggle: () =>
        handleToggleSetting(
          "pageFlags",
          { support: !(settings.pageFlags?.support ?? false) },
          "Support page",
          "support"
        ),
    },
    {
      id: "results",
      title: "Results portal",
      description: "University results & coming soon",
      icon: Award,
      illustration: ResultsPortalPreviewIllustration,
      checked: Boolean(settings.pageFlags?.results ?? true),
      onLabel: "Visible",
      offLabel: "Hidden",
      tone: "blue",
      href: "/admin/site/pages",
      onToggle: () =>
        handleToggleSetting(
          "pageFlags",
          { results: !(settings.pageFlags?.results ?? true) },
          "Results portal",
          "results"
        ),
    },
    {
      id: "contactForms",
      title: "Contact forms",
      description: "Student messages and note requests",
      icon: Mail,
      illustration: ContactFormsPreviewIllustration,
      checked: Boolean(settings.featureFlags?.contactFormEnabled ?? true),
      onLabel: "Open",
      offLabel: "Closed",
      tone: "blue",
      href: "/admin/messages",
      onToggle: () =>
        handleToggleSetting(
          "featureFlags",
          {
            contactFormEnabled: !(settings.featureFlags?.contactFormEnabled ?? true),
            requestFormEnabled: !(settings.featureFlags?.contactFormEnabled ?? true),
          },
          "Contact forms",
          "contactForms"
        ),
    },
    {
      id: "analytics",
      title: "Analytics",
      description: "Cookie-free student visit counting",
      icon: BarChart3,
      illustration: AnalyticsPreviewIllustration,
      checked: Boolean(settings.featureFlags?.analyticsEnabled ?? true),
      onLabel: "On",
      offLabel: "Off",
      tone: "emerald",
      href: "/admin/analytics",
      onToggle: () =>
        handleToggleSetting(
          "featureFlags",
          { analyticsEnabled: !(settings.featureFlags?.analyticsEnabled ?? true) },
          "Analytics collection",
          "analytics"
        ),
    },
    {
      id: "maintenance",
      title: "Maintenance mode",
      description: "Shows a \"be right back\" screen",
      icon: AlertTriangle,
      illustration: MaintenancePreviewIllustration,
      checked: Boolean(settings.maintenance?.enabled),
      onLabel: "ACTIVE",
      offLabel: "Off",
      isDanger: true,
      href: "/admin/settings",
      onToggle: () => {
        if (!settings.maintenance?.enabled) {
          setConfirmMaintenanceOpen(true);
        } else {
          handleToggleSetting("maintenance", { enabled: false }, "Maintenance mode", "maintenance");
        }
      },
    },
  ];

  const activeModulesCount = controlItems.filter((c) => !c.isDanger && c.checked).length;
  const maintenanceActive = Boolean(settings.maintenance?.enabled);

  // Checklist completion
  const checklistSteps = [
    { label: "Publish curriculum subjects", done: (stats?.subjects?.published || 0) > 0 },
    { label: "Review units for [VERIFY] tags", done: (health?.unitsWithVerify || 0) === 0 },
    { label: "Moderate pending study resources", done: (health?.pendingResources || 0) === 0 },
    { label: "Enable site announcement or notice board", done: Boolean(settings.announcement?.enabled || settings.pageFlags?.noticeBoard) },
  ];
  const completedSteps = checklistSteps.filter((s) => s.done).length;
  const isChecklistComplete = completedSteps === checklistSteps.length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Maintenance Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmMaintenanceOpen}
        onClose={() => setConfirmMaintenanceOpen(false)}
        onConfirm={confirmEnableMaintenance}
        title="Enable Maintenance Mode?"
        message="When maintenance mode is active, public visitors will receive a friendly 503 'Be right back' page. The Admin Control Center and API remain accessible."
        confirmLabel="Enable Maintenance"
        danger={true}
        loading={maintenanceLoading}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 1. GREETING BAND & QUICK ACTIONS                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Good day, {admin?.name || "Admin"}
            </h2>
            {isDemo && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                Design preview with sample data
              </span>
            )}
          </div>
          <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">
            Overview of student engagement, platform health, and live site controls.
          </p>
        </div>

        {/* Quick action buttons */}
        <div className="flex items-center gap-2">
          <Link
            href="/admin/subjects/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white dark:text-slate-950 text-xs font-semibold transition-colors shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New subject</span>
          </Link>
          <Link
            href="/admin/resources"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-2xs"
          >
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span>Upload resource</span>
          </Link>
          <Link
            href="/admin/notices"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-2xs"
          >
            <Bell className="w-3.5 h-3.5 text-amber-600" />
            <span>New notice</span>
          </Link>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 2. COLLAPSIBLE KPI BAR (Contracted by default -> Click to Expand)   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setKpisOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setKpisOpen((prev) => !prev);
            }
          }}
          aria-expanded={kpisOpen}
          className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[var(--admin-shadow-sm)] flex flex-col lg:flex-row lg:items-center justify-between gap-3 cursor-pointer hover:border-[var(--admin-border-hover)] transition-colors"
        >
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <span className="text-xs font-bold text-[var(--admin-text-main)] mr-1">
              Key Metrics
            </span>
            {[
              { id: "visitors", label: `${visitorsCount.toLocaleString()} Visitors`, dot: "bg-orange-500" },
              { id: "pageviews", label: `${pageviewsCount.toLocaleString()} Views`, dot: "bg-blue-500" },
              { id: "subjects", label: `${publishedSubjects}/${totalSubjects} Subjects`, dot: "bg-amber-500" },
              { id: "units", label: `${publishedUnits}/${totalUnits} Units`, dot: "bg-emerald-500" },
              { id: "resources", label: `${approvedResources} Resources`, dot: "bg-violet-500" },
              { id: "inbox", label: `${newMessages} Unread`, dot: newMessages > 0 ? "bg-rose-500" : "bg-emerald-500" },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setKpisOpen(true);
                  setExpandedKpi((prev) => (prev === pill.id && kpisOpen ? null : pill.id));
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] text-[var(--admin-text-main)] hover:border-[var(--admin-accent)] transition-colors cursor-pointer"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${pill.dot}`} />
                <span className="tabular-nums">{pill.label}</span>
              </button>
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--admin-accent)] shrink-0 self-end lg:self-center">
            <span>{kpisOpen ? "Hide details" : "Show KPIs & charts"}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${kpisOpen ? "rotate-180" : ""}`}
            />
          </span>
        </div>

        {kpisOpen && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              id: "visitors",
              title: "Visitors",
              value: visitorsCount.toLocaleString(),
              sub: visitorTrend,
              subTone: "text-emerald-600 dark:text-emerald-400",
              icon: Users,
              iconClass: "bg-orange-50 dark:bg-orange-950/40 text-[var(--admin-accent)]",
              sparkData:
                trafficSeries.length >= 2
                  ? trafficSeries.slice(-7).map((d) => d.visitors)
                  : [12, 14, 13, 17, 16, 21, 24],
              sparkColor: "#EA580C",
            },
            {
              id: "pageviews",
              title: "Page Views",
              value: pageviewsCount.toLocaleString(),
              sub: pageviewTrend,
              subTone: "text-emerald-600 dark:text-emerald-400",
              icon: Eye,
              iconClass: "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400",
              sparkData:
                trafficSeries.length >= 2
                  ? trafficSeries.slice(-7).map((d) => d.pageviews)
                  : [38, 42, 39, 51, 62, 78, 92],
              sparkColor: "#2563EB",
            },
            {
              id: "subjects",
              title: "Subjects",
              value: `${publishedSubjects}/${totalSubjects}`,
              sub: `${draftSubjects} draft${draftSubjects === 1 ? "" : "s"}`,
              subTone: "text-[var(--admin-text-subtle)]",
              icon: GraduationCap,
              iconClass: "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400",
              sparkData: [Math.max(1, draftSubjects), Math.max(1, publishedSubjects)],
              sparkColor: "#F59E0B",
            },
            {
              id: "units",
              title: "Study Units",
              value: `${publishedUnits}/${totalUnits}`,
              sub: `${draftUnits} unpublished`,
              subTone: "text-[var(--admin-text-subtle)]",
              icon: CheckSquare,
              iconClass: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400",
              sparkData: [Math.max(1, draftUnits), Math.max(1, publishedUnits)],
              sparkColor: "#059669",
            },
            {
              id: "resources",
              title: "Resources & Clicks",
              value: approvedResources.toLocaleString(),
              sub: `${pendingResources} pending · ${resourceClicksCount} clicks`,
              subTone: pendingResources > 0 ? "text-amber-600 dark:text-amber-400" : "text-[var(--admin-text-subtle)]",
              icon: FileText,
              iconClass: "bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400",
              sparkData: [Math.max(1, pendingResources), Math.max(1, approvedResources), Math.max(1, resourceClicksCount)],
              sparkColor: "#7C3AED",
            },
            {
              id: "inbox",
              title: "Inbox & Notices",
              value: newMessages.toLocaleString(),
              sub: newMessages > 0 ? `Unread · ${totalNotices} notices` : `All caught up · ${totalNotices} notices`,
              subTone: newMessages > 0 ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400",
              icon: Mail,
              iconClass: "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400",
              sparkData: [Math.max(1, newMessages), Math.max(1, totalNotices)],
              sparkColor: "#E11D48",
            },
          ].map((kpi) => {
            const Icon = kpi.icon;
            const isSelected = expandedKpi === kpi.id;
            return (
              <button
                key={kpi.id}
                type="button"
                onClick={() =>
                  setExpandedKpi((prev) => (prev === kpi.id ? null : kpi.id))
                }
                aria-expanded={isSelected}
                className={`text-left rounded-[var(--admin-radius-card)] border p-4 sm:p-5 transition-all cursor-pointer admin-card-hover flex flex-col justify-between gap-2 ${
                  isSelected
                    ? "bg-[var(--admin-bg-surface)] border-[var(--admin-accent)] ring-1 ring-[var(--admin-accent)]/40 shadow-sm"
                    : "bg-[var(--admin-bg-surface)] border-[var(--admin-border)] hover:border-[var(--admin-border-hover)] shadow-[var(--admin-shadow-sm)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${kpi.iconClass}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-[var(--admin-text-subtle)] truncate">
                      {kpi.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--admin-text-subtle)] transition-transform shrink-0 ${
                      isSelected ? "rotate-180 text-[var(--admin-accent)]" : ""
                    }`}
                  />
                </div>

                <div className="text-2xl sm:text-[28px] font-bold text-[var(--admin-text-main)] tracking-tight tabular-nums leading-none py-1">
                  {kpi.value}
                </div>

                <div className="flex items-center justify-between gap-2 w-full">
                  <p className={`text-xs font-medium truncate ${kpi.subTone}`}>
                    {kpi.sub}
                  </p>
                  <Sparkline data={kpi.sparkData} color={kpi.sparkColor} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded KPI Detail Drawer (Different Chart Types per KPI) */}
        {expandedKpi && (
          <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-accent)]/40 bg-[var(--admin-bg-surface)] p-5 shadow-[var(--admin-shadow-sm)] space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--admin-border-subtle)] pb-3">
              <div>
                <h3 className="text-sm font-bold text-[var(--admin-text-main)]">
                  {expandedKpi === "visitors" && "Visitor Trend & Daily Activity Heatmap"}
                  {expandedKpi === "pageviews" && "Top Pages Histogram"}
                  {expandedKpi === "subjects" && "Curriculum Subjects Distribution"}
                  {expandedKpi === "units" && "Study Units Readiness Breakdown"}
                  {expandedKpi === "resources" && "Resources & Engagement Breakdown"}
                  {expandedKpi === "inbox" && "Student Inbox & Notice Board Summary"}
                </h3>
                <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">
                  Click the active card again or press close to collapse this view.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpandedKpi(null)}
                aria-label="Collapse detail drawer"
                className="p-1.5 rounded-lg border border-[var(--admin-border)] text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)] hover:bg-[var(--admin-bg-page)] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 1. Visitors Expanded: Mini Activity Heatmap + Bar Comparison */}
            {expandedKpi === "visitors" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-7 h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={trafficSeries.slice(-7)} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={resolvedTheme === "dark" ? "#1E293B" : "#F1F5F9"} />
                      <XAxis dataKey="date" tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Bar dataKey="visitors" name="Visitors" fill="#EA580C" radius={[6, 6, 0, 0]} maxBarSize={28} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-xs font-semibold text-[var(--admin-text-main)]">Daily Visitor Intensity Heatmap</p>
                  <div className="grid grid-cols-7 gap-2">
                    {(trafficSeries.length > 0 ? trafficSeries.slice(-7) : DEMO_TRAFFIC_SERIES).map((d, i) => {
                      const maxV = Math.max(...(trafficSeries.length > 0 ? trafficSeries.slice(-7) : DEMO_TRAFFIC_SERIES).map((x) => x.visitors || 0), 1);
                      const ratio = (d.visitors || 0) / maxV;
                      const heatCls =
                        d.visitors === 0
                          ? "bg-[var(--admin-bg-page)] border-[var(--admin-border-subtle)] text-[var(--admin-text-subtle)]"
                          : ratio > 0.65
                            ? "bg-orange-600 border-orange-600 text-white"
                            : ratio > 0.3
                              ? "bg-orange-300 dark:bg-orange-800 border-orange-400 text-slate-900 dark:text-white"
                              : "bg-orange-100 dark:bg-orange-950/60 border-orange-200 dark:border-orange-900 text-orange-900 dark:text-orange-200";
                      return (
                        <div key={`${d.date}-${i}`} className={`p-2 rounded-xl border text-center ${heatCls}`}>
                          <p className="text-[10px] font-semibold">{d.date}</p>
                          <p className="text-xs font-bold tabular-nums mt-1">{d.visitors}</p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[var(--admin-text-subtle)] pt-1">
                    <span>Previous period: <strong className="text-[var(--admin-text-main)]">{prevVisitors.toLocaleString()}</strong></span>
                    <Link href="/admin/analytics" className="text-[var(--admin-accent)] font-semibold hover:underline">
                      Open Analytics →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Page Views Expanded: Bar Histogram of Top Routes */}
            {expandedKpi === "pageviews" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-8 h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={liveTopPages.map((p) => ({ name: p.label, views: p.count }))}
                      margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={resolvedTheme === "dark" ? "#1E293B" : "#F1F5F9"} />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Bar dataKey="views" name="Views" fill="#2563EB" radius={[6, 6, 0, 0]} maxBarSize={36} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="lg:col-span-4 space-y-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] flex items-center justify-between">
                    <span className="text-[var(--admin-text-subtle)]">Current ({rangeLabel})</span>
                    <strong className="text-[var(--admin-text-main)] tabular-nums">{pageviewsCount.toLocaleString()}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] flex items-center justify-between">
                    <span className="text-[var(--admin-text-subtle)]">Previous Period</span>
                    <strong className="text-[var(--admin-text-main)] tabular-nums">{prevPageviews.toLocaleString()}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] flex items-center justify-between">
                    <span className="text-[var(--admin-text-subtle)]">Searches Logged</span>
                    <strong className="text-[var(--admin-text-main)] tabular-nums">{searchesCount.toLocaleString()}</strong>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Subjects Expanded: Pie/Donut Chart */}
            {expandedKpi === "subjects" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-4 h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Published", value: publishedSubjects || 0 },
                          { name: "Draft", value: draftSubjects || 0 },
                        ]}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={38}
                        outerRadius={62}
                        paddingAngle={3}
                      >
                        <Cell fill="#F59E0B" />
                        <Cell fill={resolvedTheme === "dark" ? "#334155" : "#E2E8F0"} />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)]">
                    <p className="text-[var(--admin-text-subtle)]">Published Subjects</p>
                    <p className="text-xl font-bold text-[var(--admin-text-main)] mt-1 tabular-nums">{publishedSubjects}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)]">
                    <p className="text-[var(--admin-text-subtle)]">Draft / Hidden</p>
                    <p className="text-xl font-bold text-[var(--admin-text-main)] mt-1 tabular-nums">{draftSubjects}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] flex flex-col justify-between">
                    <p className="text-[var(--admin-text-subtle)]">0-Unit Subjects</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xl font-bold text-[var(--admin-text-main)] tabular-nums">{health?.publishedSubjectsWithZeroUnits ?? 0}</p>
                      <Link href="/admin/subjects" className="text-[var(--admin-accent)] font-semibold hover:underline">Manage →</Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Units Expanded: Pie/Donut Chart + Verify Flags */}
            {expandedKpi === "units" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-4 h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Published", value: publishedUnits || 0 },
                          { name: "Draft", value: draftUnits || 0 },
                          { name: "Needs [VERIFY]", value: health?.unitsWithVerify ?? 0 },
                        ]}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={38}
                        outerRadius={62}
                        paddingAngle={3}
                      >
                        <Cell fill="#059669" />
                        <Cell fill={resolvedTheme === "dark" ? "#334155" : "#CBD5E1"} />
                        <Cell fill="#F59E0B" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)]">
                    <p className="text-[var(--admin-text-subtle)]">Published Units</p>
                    <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">{publishedUnits}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)]">
                    <p className="text-[var(--admin-text-subtle)]">Draft Units</p>
                    <p className="text-xl font-bold text-[var(--admin-text-main)] mt-1 tabular-nums">{draftUnits}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] flex flex-col justify-between">
                    <p className="text-[var(--admin-text-subtle)]">[VERIFY] Markers</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">{health?.unitsWithVerify ?? 0}</p>
                      <Link href="/admin/review" className="text-[var(--admin-accent)] font-semibold hover:underline">Review →</Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Resources Expanded: Bar Histogram */}
            {expandedKpi === "resources" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-7 h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={[
                        { name: "Approved", count: approvedResources },
                        { name: "Pending", count: pendingResources },
                        { name: "Clicks", count: resourceClicksCount },
                      ]}
                      margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={resolvedTheme === "dark" ? "#1E293B" : "#F1F5F9"} />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Bar dataKey="count" name="Count" radius={[6, 6, 0, 0]} maxBarSize={44}>
                        <Cell fill="#7C3AED" />
                        <Cell fill="#F59E0B" />
                        <Cell fill="#EA580C" />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="lg:col-span-5 flex flex-col gap-2.5 text-xs">
                  <Link href="/admin/resources" className="p-3 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] hover:border-[var(--admin-accent)] flex items-center justify-between transition">
                    <span className="font-semibold text-[var(--admin-text-main)]">Manage Study Resources</span>
                    <span className="text-[var(--admin-accent)] font-bold">Open →</span>
                  </Link>
                  <Link href="/admin/review" className="p-3 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] hover:border-[var(--admin-accent)] flex items-center justify-between transition">
                    <span className="font-semibold text-[var(--admin-text-main)]">Moderate Pending Queue ({pendingResources})</span>
                    <span className="text-[var(--admin-accent)] font-bold">Review →</span>
                  </Link>
                </div>
              </div>
            )}

            {/* 6. Inbox & Notices Expanded */}
            {expandedKpi === "inbox" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <Link href="/admin/messages?status=new" className="p-4 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] hover:border-[var(--admin-accent)] flex items-center justify-between transition">
                  <div>
                    <p className="text-[var(--admin-text-subtle)]">Unread Messages</p>
                    <p className="text-xl font-bold text-[var(--admin-text-main)] mt-1 tabular-nums">{newMessages}</p>
                  </div>
                  <span className="text-[var(--admin-accent)] font-bold">Inbox →</span>
                </Link>
                <Link href="/admin/notices" className="p-4 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] hover:border-[var(--admin-accent)] flex items-center justify-between transition">
                  <div>
                    <p className="text-[var(--admin-text-subtle)]">Published Notices</p>
                    <p className="text-xl font-bold text-[var(--admin-text-main)] mt-1 tabular-nums">{totalNotices}</p>
                  </div>
                  <span className="text-[var(--admin-accent)] font-bold">Notices →</span>
                </Link>
                <Link href="/admin/review" className="p-4 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] hover:border-[var(--admin-accent)] flex items-center justify-between transition">
                  <div>
                    <p className="text-[var(--admin-text-subtle)]">Pending Approvals</p>
                    <p className="text-xl font-bold text-[var(--admin-text-main)] mt-1 tabular-nums">{pendingResources}</p>
                  </div>
                  <span className="text-[var(--admin-accent)] font-bold">Queue →</span>
                </Link>
              </div>
            )}
          </div>
        )}
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 3. OVERVIEW / TRAFFIC CHART WITH TYPE SWITCHER (Area | Line | Bar)  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="bg-[var(--admin-bg-surface)] border border-[var(--admin-border)] rounded-[var(--admin-radius-card)] p-5 sm:p-6 shadow-[var(--admin-shadow-sm)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-base font-bold text-[var(--admin-text-main)]">Overview</h3>
            <p className="text-xs font-normal text-[var(--admin-text-subtle)] mt-0.5">
              Daily student page views and unique visitor trends ({rangeLabel}).
            </p>
          </div>

          {/* Chart Type Switcher + Legend toggles */}
          <div className="flex flex-wrap items-center gap-3 text-xs select-none">
            <div className="inline-flex rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg-page)] p-0.5 text-[11px]">
              {[
                { id: "area", label: "Area" },
                { id: "line", label: "Line" },
                { id: "bar", label: "Bar" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setOverviewChartType(t.id)}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    overviewChartType === t.id
                      ? "bg-[var(--admin-bg-surface)] text-[var(--admin-accent)] font-semibold shadow-2xs"
                      : "text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowPageviews((v) => !v)}
              className={`flex items-center gap-1.5 transition-opacity cursor-pointer ${
                showPageviews ? "opacity-100 font-semibold" : "opacity-40 font-normal"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C]" />
              <span className="text-[var(--admin-text-main)]">Page views</span>
            </button>
            <button
              type="button"
              onClick={() => setShowVisitors((v) => !v)}
              className={`flex items-center gap-1.5 transition-opacity cursor-pointer ${
                showVisitors ? "opacity-100 font-semibold" : "opacity-40 font-normal"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
              <span className="text-[var(--admin-text-main)]">Visitors</span>
            </button>
          </div>
        </div>

        {trafficSeries.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-center p-6 bg-[var(--admin-bg-page)] rounded-xl border border-dashed border-[var(--admin-border)]">
            <BarChart3 className="w-8 h-8 text-[var(--admin-text-subtle)] mb-2" />
            <p className="text-xs font-bold text-[var(--admin-text-main)]">No traffic data recorded</p>
            <p className="text-xs font-normal text-[var(--admin-text-subtle)] max-w-sm mt-0.5">
              Page views and reader metrics will populate here automatically as students browse curriculum notes.
            </p>
          </div>
        ) : (
          <div className="h-[350px] sm:h-[390px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {overviewChartType === "bar" ? (
                <BarChart data={trafficSeries} margin={{ top: 12, right: 12, left: -18, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={resolvedTheme === "dark" ? "#1E293B" : "#F1F5F9"} />
                  <XAxis dataKey="date" interval="preserveStartEnd" minTickGap={26} tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} dy={6} />
                  <YAxis tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  {showPageviews && <Bar dataKey="pageviews" name="Page views" fill="#EA580C" radius={[6, 6, 0, 0]} maxBarSize={24} />}
                  {showVisitors && <Bar dataKey="visitors" name="Visitors" fill="#10B981" radius={[6, 6, 0, 0]} maxBarSize={24} />}
                </BarChart>
              ) : overviewChartType === "line" ? (
                <LineChart data={trafficSeries} margin={{ top: 12, right: 12, left: -18, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={resolvedTheme === "dark" ? "#1E293B" : "#F1F5F9"} />
                  <XAxis dataKey="date" interval="preserveStartEnd" minTickGap={26} tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} dy={6} />
                  <YAxis tick={{ fontSize: 11, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  {showPageviews && <Line type="monotone" dataKey="pageviews" name="Page views" stroke="#EA580C" strokeWidth={2.5} dot={{ r: 3 }} />}
                  {showVisitors && <Line type="monotone" dataKey="visitors" name="Visitors" stroke="#10B981" strokeWidth={2.5} dot={{ r: 3 }} />}
                </LineChart>
              ) : (
                <AreaChart data={trafficSeries} margin={{ top: 12, right: 12, left: -18, bottom: 4 }}>
                  <defs>
                    <linearGradient id="colorPageviews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EA580C" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#EA580C" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.16} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={resolvedTheme === "dark" ? "#1E293B" : "#F1F5F9"} />
                  <XAxis
                    dataKey="date"
                    interval="preserveStartEnd"
                    minTickGap={26}
                    tick={{ fontSize: 11, fontWeight: 400, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }}
                    axisLine={{ stroke: resolvedTheme === "dark" ? "#1E293B" : "#F1F5F9" }}
                    tickLine={false}
                    dy={6}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fontWeight: 400, fill: resolvedTheme === "dark" ? "#94A3B8" : "#64748B" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-[var(--admin-bg-surface)] border border-[var(--admin-border)] rounded-xl p-3 shadow-xl text-xs space-y-1.5">
                            <p className="font-medium text-[var(--admin-text-subtle)]">{label}</p>
                            {payload.map((item) => (
                              <div key={item.name} className="flex items-center gap-2">
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: item.color }}
                                />
                                <span className="text-[var(--admin-text-subtle)] capitalize">
                                  {item.name}:
                                </span>
                                <span className="font-semibold text-[var(--admin-text-main)]">
                                  {item.value.toLocaleString()}
                                </span>
                              </div>
                            ))}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  {showPageviews && (
                    <Area
                      type="monotone"
                      dataKey="pageviews"
                      name="page views"
                      stroke="#EA580C"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#colorPageviews)"
                    />
                  )}
                  {showVisitors && (
                    <Area
                      type="monotone"
                      dataKey="visitors"
                      name="visitors"
                      stroke="#10B981"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#colorVisitors)"
                    />
                  )}
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 4. LIVE PULSE & TOP PAGES (with Click-to-Expand Device Mix)         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="bg-[var(--admin-bg-surface)] border border-[var(--admin-border)] rounded-[var(--admin-radius-card)] shadow-[var(--admin-shadow-sm)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Panel: Real-time 5-Minute Visitor Pulse (Click to expand Device Pie) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setLiveExpanded((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLiveExpanded((prev) => !prev);
              }
            }}
            aria-expanded={liveExpanded}
            className="lg:col-span-4 p-5 sm:p-6 bg-[var(--admin-bg-page)]/60 border-b lg:border-b-0 lg:border-r border-[var(--admin-border-subtle)] flex flex-col justify-between gap-4 cursor-pointer hover:bg-[var(--admin-bg-page)] transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  {liveCount > 0 ? (
                    <>
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </>
                  ) : (
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500/70" />
                  )}
                </span>
                <h3 className="text-sm font-bold text-[var(--admin-text-main)] tracking-tight">
                  Live now
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--admin-bg-surface)] text-[var(--admin-text-subtle)] border border-[var(--admin-border)]">
                <Clock className="w-3 h-3" aria-hidden="true" />
                {liveExpanded ? "Hide devices" : "Last 5 min"}
              </span>
            </div>

            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="text-4xl font-bold text-[var(--admin-text-main)] tracking-tight tabular-nums">
                  {liveCount}
                </span>
                <span className="text-xs font-normal text-[var(--admin-text-subtle)]">
                  {liveCount === 1 ? "active visitor" : "active visitors"}
                </span>
              </div>
              <p className="text-xs font-normal text-[var(--admin-text-subtle)] mt-2 leading-relaxed">
                {liveCount > 0
                  ? "Students actively reading notes or browsing resources."
                  : "Quiet window right now. Click here to inspect device breakdown."}
              </p>
            </div>

            {liveExpanded && (
              <div className="pt-3 border-t border-[var(--admin-border-subtle)] space-y-2 text-[11px] animate-in fade-in duration-150">
                {[
                  { label: "Desktop", count: devicesBreakdown.desktop || 0, color: "bg-orange-500" },
                  { label: "Mobile", count: devicesBreakdown.mobile || 0, color: "bg-amber-400" },
                  { label: "Tablet", count: devicesBreakdown.tablet || 0, color: "bg-emerald-500" },
                ].map((d) => {
                  const pct = totalDeviceEvents > 0 ? Math.round((d.count / totalDeviceEvents) * 100) : 0;
                  return (
                    <div key={d.label} className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${d.color}`} />
                        <span className="text-[var(--admin-text-main)] font-medium">{d.label}</span>
                      </div>
                      <span className="text-[var(--admin-text-subtle)] tabular-nums">{pct}% ({d.count})</span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-[var(--admin-border-subtle)] text-[11px]">
              <span className="text-[var(--admin-text-subtle)] font-normal">
                Analytics collector
              </span>
              <span
                className={`inline-flex items-center gap-1.5 font-medium ${
                  (settings.featureFlags?.analyticsEnabled ?? true)
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-[var(--admin-text-subtle)]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    (settings.featureFlags?.analyticsEnabled ?? true)
                      ? "bg-emerald-500"
                      : "bg-slate-400"
                  }`}
                />
                {(settings.featureFlags?.analyticsEnabled ?? true) ? "Active" : "Paused"}
              </span>
            </div>
          </div>

          {/* Right Panel: Top Pages for Selected Period */}
          <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Top pages
                </h3>
                <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {rangeLabel}
                </span>
              </div>
              <Link
                href="/admin/analytics"
                className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors"
              >
                <span>Full report</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {liveTopPages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-6 text-center rounded-xl bg-slate-50/70 dark:bg-slate-800/30 border border-dashed border-slate-200 dark:border-slate-700/70">
                <Activity className="w-6 h-6 text-slate-400 mb-1.5" aria-hidden="true" />
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  No page views recorded in this period
                </p>
                <p className="text-[11px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                  Popular routes will rank here as traffic comes in.
                </p>
              </div>
            ) : (
              <div className="space-y-3 my-auto">
                {liveTopPages.map((page, idx) => {
                  const barColors = [
                    "bg-blue-500",
                    "bg-emerald-500",
                    "bg-orange-500",
                    "bg-violet-500",
                    "bg-amber-500",
                  ];
                  const barColor = barColors[idx % barColors.length];
                  const pct = Math.min(100, Math.round((page.count / page.max) * 100));

                  return (
                    <div
                      key={page.path}
                      className="flex items-center gap-3 sm:gap-4 text-xs"
                    >
                      <span className="w-5 text-[11px] font-mono text-slate-400 dark:text-slate-500 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="w-32 sm:w-48 min-w-0 shrink-0">
                        <p className="font-medium text-slate-800 dark:text-slate-200 truncate">
                          {page.label}
                        </p>
                        {page.sub && (
                          <p className="text-[10px] font-mono text-slate-400 dark:text-slate-500 truncate">
                            {page.sub}
                          </p>
                        )}
                      </div>

                      <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden min-w-[60px]">
                        <div
                          className={`h-full rounded-full ${barColor} transition-all duration-500`}
                          style={{
                            width: `${pct}%`,
                            minWidth: page.count > 0 ? "6px" : "0px",
                          }}
                        />
                      </div>

                      <div className="flex items-center justify-end gap-2 w-20 shrink-0 tabular-nums">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {page.count.toLocaleString()}
                        </span>
                        <span className="text-[11px] font-normal text-slate-400 dark:text-slate-500 w-8 text-right">
                          {page.sharePct}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 5. SITE CONTROL CENTER (Organized 2-Column Executive Panel)         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="bg-[var(--admin-bg-surface)] border border-[var(--admin-border)] rounded-[var(--admin-radius-card)] shadow-[var(--admin-shadow-sm)] overflow-hidden">
        {/* Card Header */}
        <div className="px-5 py-4 sm:px-6 border-b border-[var(--admin-border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h3 className="text-base font-bold text-[var(--admin-text-main)]">
                Site Control Center
              </h3>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {activeModulesCount} of 7 active
              </span>
              {maintenanceActive && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                  Maintenance mode ON
                </span>
              )}
            </div>
            <p className="text-xs font-normal text-[var(--admin-text-subtle)] mt-0.5">
              Quickly enable or hide public pages, student forms, and site-wide features.
            </p>
          </div>

          <Link
            href="/admin/settings"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--admin-text-main)] hover:text-[var(--admin-accent)] transition-colors shrink-0 self-start sm:self-center"
          >
            <span>All settings</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Organized 2-Column Grouped Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[var(--admin-border-subtle)]">
          {[
            {
              groupTitle: "Public Pages & Notices",
              ids: ["announcement", "noticeBoard", "community", "support", "results"],
            },
            {
              groupTitle: "Forms, Analytics & Safety",
              ids: ["contactForms", "analytics", "maintenance"],
            },
          ].map((group) => {
            const items = group.ids
              .map((id) => controlItems.find((c) => c.id === id))
              .filter(Boolean);

            return (
              <div key={group.groupTitle} className="p-4 sm:p-5 space-y-2.5">
                <div className="px-1 pb-1 text-[11px] font-bold uppercase tracking-wider text-[var(--admin-text-subtle)]">
                  {group.groupTitle}
                </div>

                <div className="space-y-2">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const isSaving = togglingControl === item.id;
                    const isMaintenanceOn = item.isDanger && item.checked;

                    return (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-colors ${
                          isMaintenanceOn
                            ? "border-rose-300 dark:border-rose-800/80 bg-rose-50/60 dark:bg-rose-950/20"
                            : "border-[var(--admin-border-subtle)] bg-[var(--admin-bg-page)]/50 hover:bg-[var(--admin-bg-surface)] hover:border-[var(--admin-border)]"
                        }`}
                      >
                        {/* Left: Icon + Title & Subtitle */}
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                              isMaintenanceOn
                                ? "bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400"
                                : item.checked
                                  ? "bg-orange-50 dark:bg-orange-950/40 text-[var(--admin-accent)]"
                                  : "bg-[var(--admin-bg-subtle)] text-[var(--admin-text-subtle)]"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="text-xs sm:text-sm font-bold text-[var(--admin-text-main)] truncate">
                                {item.title}
                              </h4>
                              <Link
                                href={item.href}
                                title={`Configure ${item.title}`}
                                className="inline-flex items-center text-[var(--admin-text-subtle)] hover:text-[var(--admin-accent)] transition-colors shrink-0"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                            <p className="text-[11px] text-[var(--admin-text-subtle)] truncate mt-0.5">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        {/* Right: Single Status Pill + Switch */}
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span
                            className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                              isMaintenanceOn
                                ? "bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300"
                                : item.checked
                                  ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400"
                                  : "bg-[var(--admin-bg-subtle)] text-[var(--admin-text-subtle)]"
                            }`}
                          >
                            {item.checked ? item.onLabel : item.offLabel}
                          </span>

                          <button
                            type="button"
                            role="switch"
                            aria-checked={item.checked}
                            aria-label={`Toggle ${item.title}`}
                            disabled={isSaving}
                            onClick={item.onToggle}
                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--admin-accent)] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-wait ${
                              item.isDanger
                                ? item.checked
                                  ? "bg-rose-600"
                                  : "bg-slate-200 dark:bg-slate-700"
                                : item.checked
                                  ? "bg-emerald-500"
                                  : "bg-slate-200 dark:bg-slate-700"
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition duration-200 ease-in-out ${
                                item.checked ? "translate-x-4" : "translate-x-0"
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 6. NEEDS ATTENTION & RECENT ACTIVITY                                */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Needs attention */}
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Needs attention
              </h3>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                  needsAttentionItems.length === 0
                    ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400"
                    : "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300"
                }`}
              >
                {needsAttentionItems.length === 0
                  ? "Healthy"
                  : `${needsAttentionItems.length} ${needsAttentionItems.length === 1 ? "item" : "items"}`}
              </span>
            </div>

            <div className="space-y-2">
              {needsAttentionItems.length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400 rounded-xl bg-slate-50/70 dark:bg-slate-800/30 border border-dashed border-slate-200 dark:border-slate-700/70">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-1.5" />
                  <p className="font-semibold text-slate-900 dark:text-white">
                    All systems healthy
                  </p>
                  <p className="mt-0.5 font-normal">
                    No unread alerts, pending files, or [VERIFY] flags detected.
                  </p>
                </div>
              ) : (
                needsAttentionItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          item.tone === "rose"
                            ? "bg-rose-500"
                            : item.tone === "amber"
                              ? "bg-amber-500"
                              : "bg-blue-600"
                        }`}
                      />
                      <span className="text-xs font-normal text-slate-700 dark:text-slate-300 truncate">
                        {item.label}
                      </span>
                    </div>
                    <Link
                      href={item.href}
                      className="px-3 py-1 text-xs font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-2xs transition-colors shrink-0"
                    >
                      {item.action}
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Recent activity
              </h3>
              <Link
                href="/admin/activity"
                className="text-xs font-medium text-orange-600 dark:text-orange-400 hover:text-orange-700"
              >
                View all →
              </Link>
            </div>

            <div className="space-y-1">
              {recentActivities.length === 0 ? (
                <p className="text-xs font-normal text-slate-500 dark:text-slate-400 py-6 text-center rounded-xl bg-slate-50/70 dark:bg-slate-800/30 border border-dashed border-slate-200 dark:border-slate-700/70">
                  No recent admin actions recorded.
                </p>
              ) : (
                recentActivities.map((act) => (
                  <div
                    key={act.id}
                    className="flex items-center justify-between gap-3 text-xs py-2.5 border-b border-slate-100 dark:border-slate-800/80 last:border-0"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          act.tone === "green"
                            ? "bg-emerald-500"
                            : act.tone === "rose"
                              ? "bg-rose-500"
                              : act.tone === "violet"
                                ? "bg-purple-500"
                                : "bg-blue-600"
                        }`}
                      />
                      <span className="font-normal text-slate-700 dark:text-slate-300 truncate">
                        {act.text}
                      </span>
                    </div>
                    <span className="text-[11px] font-normal font-mono text-slate-400 dark:text-slate-500 shrink-0">
                      {act.time}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 7. GETTING STARTED CHECKLIST (Hides when complete or dismissed)     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {!checklistDismissed && !isChecklistComplete && (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs">
          <div className="flex items-start justify-between gap-3 mb-3.5">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Getting started checklist</span>
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 tabular-nums">
                  {completedSteps} of {checklistSteps.length} done
                </span>
              </div>
              <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                Complete these initial actions to ensure a seamless student experience.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setChecklistDismissed(true);
                try {
                  localStorage.setItem("admin-checklist-dismissed", "true");
                } catch { }
              }}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white p-1 rounded-lg cursor-pointer"
              title="Dismiss checklist"
            >
              <X className="w-4 h-4 stroke-[2]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3.5 border-t border-slate-100 dark:border-slate-800">
            {checklistSteps.map((step, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60"
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    step.done
                      ? "bg-emerald-600 text-white"
                      : "border-2 border-slate-300 dark:border-slate-600"
                  }`}
                >
                  {step.done && <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />}
                </div>
                <span
                  className={`text-xs ${
                    step.done
                      ? "line-through text-slate-400 dark:text-slate-500 font-normal"
                      : "font-normal text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

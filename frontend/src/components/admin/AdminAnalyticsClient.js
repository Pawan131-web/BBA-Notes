"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
} from "recharts";
import {
  getAdminAnalyticsSummary,
  getAdminAnalyticsFunnel,
  getAdminAnalyticsHeatmap,
  getAdminAnalyticsSearches,
  getAdminAnalyticsTopUnits,
  getAdminAnalyticsResourceClicks,
} from "@/lib/adminApi";
import StatCard from "@/components/admin/ui/StatCard";
import AnalyticsAreaChart from "@/components/admin/AnalyticsAreaChart";
import EmptyState from "@/components/admin/ui/EmptyState";
import ErrorState from "@/components/admin/ui/ErrorState";
import Badge from "@/components/admin/ui/Badge";
import Switch from "@/components/admin/ui/Switch";
import { useToast } from "@/components/admin/Toast";
import { useAdminTheme } from "@/components/admin/ThemeContext";
import {
  Users,
  Eye,
  FileText,
  Search,
  Download,
  RefreshCw,
  Smartphone,
  Laptop,
  Tablet,
  HelpCircle,
  Globe,
  BookOpen,
  ExternalLink,
  Info,
  Calendar,
  Layers,
  Flame,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  PlusCircle,
  Clock,
  Sparkles,
  PieChart as PieIcon,
  CheckCircle2,
  BarChart3,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const RANGE_OPTIONS = [
  { id: "today", label: "Today" },
  { id: "7d", label: "7D" },
  { id: "30d", label: "30D" },
  { id: "90d", label: "90D" },
];

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatHourLabel(h) {
  if (h === 0) return "12 AM";
  if (h === 12) return "12 PM";
  return h > 12 ? `${h - 12} PM` : `${h} AM`;
}

function formatPercentChange(current = 0, previous = 0) {
  if (previous === 0) {
    if (current === 0) return { change: "0%", trend: "neutral" };
    return { change: "+100%", trend: "up" };
  }
  const diff = current - previous;
  const pct = Math.round((diff / previous) * 100);
  if (pct > 0) return { change: `+${pct}%`, trend: "up" };
  if (pct < 0) return { change: `${pct}%`, trend: "down" };
  return { change: "0%", trend: "neutral" };
}

/**
 * Universal browser-side CSV exporter.
 */
function exportCSV(filename, headers, rows) {
  const escapeCell = (val) => {
    const s = String(val ?? "").replace(/"/g, '""');
    return s.includes(",") || s.includes('"') || s.includes("\n") ? `"${s}"` : s;
  };

  const csvContent = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) => row.map(escapeCell).join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function MiniSparkline({ data = [], stroke = "#3B82F6", id = "spark" }) {
  const values = Array.isArray(data) && data.length >= 2 ? data : [1, 1.4, 1.2, 2.1, 1.8, 2.8];
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const w = 96;
  const h = 34;

  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - 4 - ((v - min) / span) * (h - 10);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const linePath = `M ${pts.join(" L ")}`;
  const areaPath = `${linePath} L ${w},${h} L 0,${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-24 h-8 shrink-0 overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.22" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#grad-${id})`} />
      <path d={linePath} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AdminAnalyticsClient() {
  const toast = useToast();
  const { resolvedTheme } = useAdminTheme();
  const isDark = resolvedTheme === "dark";

  const [range, setRange] = useState("7d");
  const [comparePrevious, setComparePrevious] = useState(true);
  const [expandedContentKey, setExpandedContentKey] = useState(null);
  const [devicesExpanded, setDevicesExpanded] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [quickStatDetail, setQuickStatDetail] = useState(null);
  const [expandedFunnelStep, setExpandedFunnelStep] = useState(null);
  const [calendarViewMode, setCalendarViewMode] = useState("month"); // "month" | "hours"
  const [selectedHourDay, setSelectedHourDay] = useState("all"); // "all" | 0..6
  const [showAreaPageviews, setShowAreaPageviews] = useState(true);
  const [showAreaVisitors, setShowAreaVisitors] = useState(true);
  const [calendarCursor, setCalendarCursor] = useState(() => {
    const nowNpt = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Asia/Kathmandu" })
    );
    return { year: nowNpt.getFullYear(), month: nowNpt.getMonth() };
  });
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(() => {
    const nowNpt = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Asia/Kathmandu" })
    );
    const y = nowNpt.getFullYear();
    const m = String(nowNpt.getMonth() + 1).padStart(2, "0");
    const d = String(nowNpt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  });

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // API datasets
  const [summaryData, setSummaryData] = useState(null);
  const [funnelData, setFunnelData] = useState(null);
  const [heatmapData, setHeatmapData] = useState([]);
  const [searchesData, setSearchesData] = useState([]);
  const [topUnitsData, setTopUnitsData] = useState([]);
  const [resourceClicksData, setResourceClicksData] = useState([]);

  // Active hover tooltip for heatmap cell
  const [hoveredCell, setHoveredCell] = useState(null);

  // Fetch all analytics datasets in parallel
  const fetchAllAnalytics = useCallback(
    async (targetRange, isBackground = false) => {
      if (!isBackground) setLoading(true);
      else setRefreshing(true);
      setError(null);

      try {
        const [
          sumRes,
          funRes,
          heatRes,
          searchRes,
          unitsRes,
          clicksRes,
        ] = await Promise.all([
          getAdminAnalyticsSummary({ range: targetRange }),
          getAdminAnalyticsFunnel({ range: targetRange }),
          getAdminAnalyticsHeatmap({ range: targetRange }),
          getAdminAnalyticsSearches({ range: targetRange }),
          getAdminAnalyticsTopUnits({ range: targetRange }),
          getAdminAnalyticsResourceClicks({ range: targetRange }),
        ]);

        if (sumRes.error) {
          throw new Error(sumRes.error);
        }

        setSummaryData(sumRes.data || null);
        setFunnelData(funRes.data || { home: 0, notes: 0, subject: 0, reader: 0 });
        setHeatmapData(Array.isArray(heatRes.data) ? heatRes.data : []);
        setSearchesData(Array.isArray(searchRes.data) ? searchRes.data : []);
        setTopUnitsData(Array.isArray(unitsRes.data) ? unitsRes.data : []);
        setResourceClicksData(Array.isArray(clicksRes.data) ? clicksRes.data : []);
      } catch (err) {
        setError(err.message || "Failed to load analytics");
        if (isBackground) toast.error(err.message);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [toast]
  );

  // Load when range changes
  useEffect(() => {
    fetchAllAnalytics(range);
  }, [range, fetchAllAnalytics]);

  // Derived Summary data
  const totals = summaryData?.totals || { pageviews: 0, visitors: 0, resourceClicks: 0, searches: 0 };
  const previous = summaryData?.previous || { pageviews: 0, visitors: 0, resourceClicks: 0, searches: 0 };
  const series = summaryData?.series || [];
  const topPages = summaryData?.topPages || [];
  const topSubjects = summaryData?.topSubjects || [];
  const topReferrers = summaryData?.topReferrers || [];
  const devices = summaryData?.devices || { mobile: 0, tablet: 0, desktop: 0, unknown: 0 };
  const topResources = summaryData?.topResources || [];
  const liveNow = summaryData?.liveNow ?? 0;

  // Percentage calculations
  const visitorsChange = useMemo(() => formatPercentChange(totals.visitors, previous.visitors), [totals.visitors, previous.visitors]);
  const pageviewsChange = useMemo(() => formatPercentChange(totals.pageviews, previous.pageviews), [totals.pageviews, previous.pageviews]);
  const clicksChange = useMemo(() => formatPercentChange(totals.resourceClicks, previous.resourceClicks), [totals.resourceClicks, previous.resourceClicks]);
  const searchesChange = useMemo(() => formatPercentChange(totals.searches, previous.searches), [totals.searches, previous.searches]);

  const visitorsSpark = useMemo(() => series.map((s) => s.visitors), [series]);
  const pageviewsSpark = useMemo(() => series.map((s) => s.pageviews), [series]);

  // Max bounds for horizontal bars
  const maxPageViews = useMemo(() => Math.max(1, ...topPages.map((p) => p.views || 0)), [topPages]);
  const maxSubjectViews = useMemo(() => Math.max(1, ...topSubjects.map((s) => s.views || 0)), [topSubjects]);
  const maxUnitViews = useMemo(() => Math.max(1, ...topUnitsData.map((u) => u.views || 0)), [topUnitsData]);
  const maxReferrerViews = useMemo(() => Math.max(1, ...topReferrers.map((r) => r.count || 0)), [topReferrers]);
  const maxResourceClicks = useMemo(() => Math.max(1, ...topResources.map((r) => r.clicks || 0)), [topResources]);

  // Zero results searches list
  const zeroResultsSearches = useMemo(() => {
    return searchesData.filter((s) => (s.zeroCount || 0) > 0);
  }, [searchesData]);

  // Device calculations for donut
  const totalDeviceCount = useMemo(() => {
    return (devices.mobile || 0) + (devices.desktop || 0) + (devices.tablet || 0) + (devices.unknown || 0);
  }, [devices]);

  const deviceChartData = useMemo(() => {
    if (totalDeviceCount === 0) return [];
    return [
      { name: "Mobile", value: devices.mobile || 0, color: "#2563EB" },
      { name: "Desktop", value: devices.desktop || 0, color: "#10B981" },
      { name: "Tablet", value: devices.tablet || 0, color: "#F59E0B" },
      { name: "Unknown", value: devices.unknown || 0, color: "#94A3B8" },
    ].filter((d) => d.value > 0);
  }, [devices, totalDeviceCount]);

  // Funnel calculations
  // Student Journey Funnel metrics & plain-English educational context
  const { funnelSteps, funnelInsight, overallCompletion, totalJourneyVisits } = useMemo(() => {
    const homeCount = funnelData?.home || 0;
    const notesCount = funnelData?.notes || 0;
    const subjectCount = funnelData?.subject || 0;
    const readerCount = funnelData?.reader || 0;

    const totalTraffic = homeCount + notesCount + subjectCount + readerCount;
    const maxCount = Math.max(homeCount, notesCount, subjectCount, readerCount, 1);
    const hasAnyTraffic = totalTraffic > 0;

    const stages = [
      {
        id: "home",
        stepNumber: 1,
        label: "Visited Homepage",
        subtitle: "Arrived on the main landing page",
        detailText: "Students who started on the main homepage (/) to explore BBA Easy Notes.",
        path: "/",
        visitors: homeCount,
        icon: Globe,
        stepColors: "bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800/60",
        badgeBg: "bg-orange-600 text-white",
        tintClass: "bg-orange-50/70 dark:bg-orange-950/20 border-orange-200/80 dark:border-orange-900/50",
        barClass: "bg-orange-500",
      },
      {
        id: "notes",
        stepNumber: 2,
        label: "Opened Library",
        subtitle: "Browsed semesters & subjects",
        detailText: "Students who opened the Notes Library (/notes) to pick a university or semester.",
        path: "/notes",
        visitors: notesCount,
        icon: BookOpen,
        stepColors: "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/60",
        badgeBg: "bg-amber-500 text-white",
        tintClass: "bg-amber-50/70 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-900/50",
        barClass: "bg-amber-500",
      },
      {
        id: "subject",
        stepNumber: 3,
        label: "Picked a Subject",
        subtitle: "Viewed units & past questions",
        detailText: "Students who selected a specific subject page (/notes/:slug) to view its syllabus or chapters.",
        path: "/notes/:slug",
        visitors: subjectCount,
        icon: FileText,
        stepColors: "bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60",
        badgeBg: "bg-indigo-600 text-white",
        tintClass: "bg-indigo-50/70 dark:bg-indigo-950/20 border-indigo-200/80 dark:border-indigo-900/50",
        barClass: "bg-indigo-500",
      },
      {
        id: "reader",
        stepNumber: 4,
        label: "Read Chapter Notes",
        subtitle: "Studied full chapter notes",
        detailText: "Students who opened the chapter reader (/notes/:slug/read) to study actual notes.",
        path: "/notes/:slug/read",
        visitors: readerCount,
        icon: Sparkles,
        stepColors: "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60",
        badgeBg: "bg-emerald-600 text-white",
        tintClass: "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-900/50",
        barClass: "bg-emerald-500",
      },
    ];

    const computed = stages.map((stage, idx) => {
      const shareOfTotal = totalTraffic > 0 ? Math.round((stage.visitors / totalTraffic) * 100) : 0;
      const barWidth = stage.visitors > 0 ? Math.max(8, Math.round((stage.visitors / maxCount) * 100)) : 0;
      const prev = idx > 0 ? stages[idx - 1] : null;

      let transitionText = null;
      let transitionTone = "neutral";
      if (idx > 0) {
        if (stage.visitors > 0 && prev.visitors === 0) {
          transitionText = "Direct entry via search or bookmark";
          transitionTone = "info";
        } else if (stage.visitors > 0 && prev.visitors > 0) {
          const retention = Math.min(100, Math.round((stage.visitors / prev.visitors) * 100));
          transitionText = `${retention}% progression rate`;
          transitionTone = retention >= 50 ? "good" : "neutral";
        } else if (stage.visitors === 0 && prev.visitors > 0) {
          transitionText = "Students paused before this step";
          transitionTone = "neutral";
        }
      }

      return {
        ...stage,
        barWidth,
        shareText: totalTraffic > 0 ? `${shareOfTotal}% of study sessions` : "No visits yet",
        transitionText,
        transitionTone,
      };
    });

    let insight = "No student journey visits recorded in this period.";
    if (hasAnyTraffic) {
      if (notesCount > homeCount && homeCount === 0) {
        insight = "High direct search intent: BBA students are jumping straight into the Notes Library via Google or direct links rather than the homepage.";
      } else if (readerCount > 0) {
        insight = `${readerCount} student${readerCount === 1 ? "" : "s"} actively opened chapter notes to study in this period.`;
      } else {
        insight = "Students are browsing curriculum catalogs and subject overviews.";
      }
    }

    const completion = totalTraffic > 0 && readerCount > 0
      ? `${Math.round((readerCount / totalTraffic) * 100)}% reader rate`
      : hasAnyTraffic
        ? "Catalog browsing"
        : "No traffic";

    return {
      funnelSteps: computed,
      funnelInsight: insight,
      overallCompletion: completion,
      totalJourneyVisits: totalTraffic,
    };
  }, [funnelData]);

  // Heatmap calculations
  const heatmapMatrix = useMemo(() => {
    const matrix = Array.from({ length: 7 }, () => Array(24).fill(0));
    let maxV = 1;
    heatmapData.forEach((item) => {
      if (item.weekday >= 0 && item.weekday < 7 && item.hour >= 0 && item.hour < 24) {
        matrix[item.weekday][item.hour] = item.views || 0;
        if (item.views > maxV) maxV = item.views;
      }
    });
    return { matrix, maxV };
  }, [heatmapData]);

  // Readable 24-hour distribution + Time-of-Day breakdown for Hours view
  const hourlyOverview = useMemo(() => {
    const hours = Array.from({ length: 24 }, (_, h) => {
      let views = 0;
      if (selectedHourDay === "all") {
        for (let w = 0; w < 7; w++) {
          views += heatmapMatrix.matrix[w][h] || 0;
        }
      } else {
        views = heatmapMatrix.matrix[Number(selectedHourDay)]?.[h] || 0;
      }
      return {
        hour: h,
        shortLabel: h === 0 ? "12a" : h === 12 ? "12p" : `${h % 12}${h < 12 ? "a" : "p"}`,
        fullLabel: `${formatHourLabel(h)} – ${formatHourLabel((h + 1) % 24)} NPT`,
        views,
      };
    });

    const total = hours.reduce((s, item) => s + item.views, 0);
    const maxViews = Math.max(...hours.map((item) => item.views), 0);
    const peak = maxViews > 0 ? hours.find((item) => item.views === maxViews) : null;

    // 4 intuitive time windows
    const buckets = [
      { id: "night", label: "Late Night", range: "12 AM – 6 AM", views: 0 },
      { id: "morning", label: "Morning", range: "6 AM – 12 PM", views: 0 },
      { id: "afternoon", label: "Afternoon", range: "12 PM – 6 PM", views: 0 },
      { id: "evening", label: "Evening", range: "6 PM – 12 AM", views: 0 },
    ];
    hours.forEach((item) => {
      if (item.hour < 6) buckets[0].views += item.views;
      else if (item.hour < 12) buckets[1].views += item.views;
      else if (item.hour < 18) buckets[2].views += item.views;
      else buckets[3].views += item.views;
    });

    return { hours, total, maxViews, peak, buckets };
  }, [heatmapMatrix, selectedHourDay]);

  // Monthly Calendar calculations (Nepal Time)
  const calendarModel = useMemo(() => {
    const dailyMap = new Map();
    series.forEach((item) => {
      if (item?.date) {
        dailyMap.set(item.date, {
          pageviews: item.pageviews || 0,
          visitors: item.visitors || 0,
        });
      }
    });

    const nowNpt = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Asia/Kathmandu" })
    );
    const todayIso = `${nowNpt.getFullYear()}-${String(nowNpt.getMonth() + 1).padStart(2, "0")}-${String(nowNpt.getDate()).padStart(2, "0")}`;
    const todayWeekday = nowNpt.getDay();

    const { year, month } = calendarCursor;
    const firstOfMonth = new Date(year, month, 1);
    const startWeekday = firstOfMonth.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const totalCells = startWeekday + daysInMonth > 35 ? 42 : 35;
    const cells = [];

    for (let i = 0; i < totalCells; i++) {
      const dayOffset = i - startWeekday + 1;
      let cellYear = year;
      let cellMonth = month;
      let dayNum = dayOffset;
      let inMonth = true;

      if (dayOffset <= 0) {
        inMonth = false;
        dayNum = prevMonthDays + dayOffset;
        cellMonth = month - 1;
        if (cellMonth < 0) {
          cellMonth = 11;
          cellYear = year - 1;
        }
      } else if (dayOffset > daysInMonth) {
        inMonth = false;
        dayNum = dayOffset - daysInMonth;
        cellMonth = month + 1;
        if (cellMonth > 11) {
          cellMonth = 0;
          cellYear = year + 1;
        }
      }

      const iso = `${cellYear}-${String(cellMonth + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
      const stats = dailyMap.get(iso) || { pageviews: 0, visitors: 0 };

      cells.push({
        iso,
        dayNum,
        inMonth,
        isToday: iso === todayIso,
        pageviews: stats.pageviews,
        visitors: stats.visitors,
        hasActivity: stats.pageviews > 0 || stats.visitors > 0,
      });
    }

    const monthName = firstOfMonth.toLocaleString("en-US", { month: "long" });
    const selectedInfo = dailyMap.get(selectedCalendarDate) || { pageviews: 0, visitors: 0 };

    return {
      monthName,
      year,
      todayWeekday,
      cells,
      selectedInfo,
    };
  }, [calendarCursor, series, selectedCalendarDate]);

  // =========================================================================
  // CSV Handlers
  // =========================================================================

  const handleExportSeries = () => {
    exportCSV(
      `traffic-series-${range}.csv`,
      ["Date (NPT)", "Page Views", "Unique Visitors"],
      series.map((s) => [s.date, s.pageviews || 0, s.visitors || 0])
    );
    toast.show({ type: "success", title: "Exported", message: "Traffic series CSV downloaded." });
  };

  const handleExportFunnel = () => {
    exportCSV(
      `funnel-stats-${range}.csv`,
      ["Stage", "Description", "Path", "Visitors", "Share", "Step Transition"],
      funnelSteps.map((s) => [s.label, s.subtitle, s.path, s.visitors, s.shareText, s.transitionText || "Entry"])
    );
    toast.show({ type: "success", title: "Exported", message: "Funnel stages CSV downloaded." });
  };

  const handleExportHeatmap = () => {
    const rows = [];
    for (let w = 0; w < 7; w++) {
      for (let h = 0; h < 24; h++) {
        rows.push([WEEKDAY_NAMES[w], formatHourLabel(h), heatmapMatrix.matrix[w][h]]);
      }
    }
    exportCSV(`peak-hours-heatmap-${range}.csv`, ["Weekday", "Hour (NPT)", "Page Views"], rows);
    toast.show({ type: "success", title: "Exported", message: "Peak-hours heatmap CSV downloaded." });
  };

  const handleExportTopPages = () => {
    exportCSV(
      `top-pages-${range}.csv`,
      ["Path", "Views"],
      topPages.map((p) => [p.path, p.views])
    );
    toast.show({ type: "success", title: "Exported", message: "Top pages CSV downloaded." });
  };

  const handleExportTopSubjects = () => {
    exportCSV(
      `top-subjects-${range}.csv`,
      ["Subject Name", "Slug", "Views"],
      topSubjects.map((s) => [s.name, s.slug, s.views])
    );
    toast.show({ type: "success", title: "Exported", message: "Top subjects CSV downloaded." });
  };

  const handleExportTopUnits = () => {
    exportCSV(
      `top-units-${range}.csv`,
      ["Subject", "Unit Number", "Views", "Slug"],
      topUnitsData.map((u) => [u.subject, u.unitNumber, u.views, u.subjectSlug])
    );
    toast.show({ type: "success", title: "Exported", message: "Top units CSV downloaded." });
  };

  const handleExportReferrers = () => {
    exportCSV(
      `referrers-${range}.csv`,
      ["Host", "Views"],
      topReferrers.map((r) => [r.host, r.count])
    );
    toast.show({ type: "success", title: "Exported", message: "Referrers CSV downloaded." });
  };

  const handleExportResources = () => {
    exportCSV(
      `top-resources-${range}.csv`,
      ["Title", "Subject", "Clicks"],
      topResources.map((r) => [r.title, r.subjectName, r.clicks])
    );
    toast.show({ type: "success", title: "Exported", message: "Resource clicks CSV downloaded." });
  };

  const handleExportZeroSearches = () => {
    exportCSV(
      `unserved-searches-${range}.csv`,
      ["Query", "Zero Results Count", "Total Searches", "Zero Result Rate %"],
      zeroResultsSearches.map((s) => [
        s.label,
        s.zeroCount || 0,
        s.count || 0,
        Math.round(((s.zeroCount || 0) / (s.count || 1)) * 100),
      ])
    );
    toast.show({ type: "success", title: "Exported", message: "Zero searches CSV downloaded." });
  };

  return (
    <div className="space-y-6 pb-24">
      {/* 1. Top Bar: Range Selector, Compare Toggle, Live Now */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-[var(--admin-radius-card)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] shadow-[var(--admin-shadow-sm)]">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--admin-text-main)] tracking-tight">
              Analytics & Intelligence
            </h1>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{liveNow} live now</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[var(--admin-text-subtle)] mt-1">
            Privacy-first insights into student traffic, reader funnels, peak hours, and search demand.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Compare toggle */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg-page)]">
            <span className="text-xs font-medium text-[var(--admin-text-subtle)]">
              Compare previous
            </span>
            <Switch
              checked={comparePrevious}
              onChange={setComparePrevious}
              label="Compare against previous period"
            />
          </div>

          {/* Range pills */}
          <div className="inline-flex rounded-xl bg-[var(--admin-bg-page)] p-1 border border-[var(--admin-border)]">
            {RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRange(opt.id)}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                  range === opt.id
                    ? "bg-[var(--admin-bg-surface)] text-[var(--admin-accent)] shadow-2xs"
                    : "text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Refresh button */}
          <button
            type="button"
            onClick={() => fetchAllAnalytics(range, true)}
            disabled={loading || refreshing}
            aria-label="Refresh analytics data"
            className="p-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg-page)] text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)] transition disabled:opacity-50 cursor-pointer"
            title="Refresh metrics"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin text-[var(--admin-accent)]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {error && !loading && (
        <ErrorState
          title="Failed to load analytics"
          message={error}
          onRetry={() => fetchAllAnalytics(range)}
        />
      )}

      {/* 2. KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Visitors"
          value={loading ? null : totals.visitors.toLocaleString()}
          subtext={comparePrevious ? `vs prev period (${previous.visitors.toLocaleString()})` : "Total visitors"}
          change={comparePrevious ? visitorsChange.change : undefined}
          trend={comparePrevious ? visitorsChange.trend : "neutral"}
          chipColor="orange"
          icon={Users}
          sparkline={visitorsSpark}
          loading={loading}
        />
        <StatCard
          title="Page Views"
          value={loading ? null : totals.pageviews.toLocaleString()}
          subtext={comparePrevious ? `vs prev period (${previous.pageviews.toLocaleString()})` : "Total views"}
          change={comparePrevious ? pageviewsChange.change : undefined}
          trend={comparePrevious ? pageviewsChange.trend : "neutral"}
          chipColor="green"
          icon={Eye}
          sparkline={pageviewsSpark}
          loading={loading}
        />
        <StatCard
          title="Resource Clicks"
          value={loading ? null : totals.resourceClicks.toLocaleString()}
          subtext={comparePrevious ? `vs prev period (${previous.resourceClicks.toLocaleString()})` : "Syllabus & question downloads"}
          change={comparePrevious ? clicksChange.change : undefined}
          trend={comparePrevious ? clicksChange.trend : "neutral"}
          chipColor="violet"
          icon={FileText}
          loading={loading}
        />
        <StatCard
          title="Searches"
          value={loading ? null : totals.searches.toLocaleString()}
          subtext={comparePrevious ? `vs prev period (${previous.searches.toLocaleString()})` : "Keywords queries"}
          change={comparePrevious ? searchesChange.change : undefined}
          trend={comparePrevious ? searchesChange.trend : "neutral"}
          chipColor="blue"
          icon={Search}
          loading={loading}
        />
      </div>

      {/* 3. Traffic Area Chart */}
      <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] p-5 sm:p-6 shadow-[var(--admin-shadow-sm)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--admin-border-subtle)] pb-3.5">
          <div>
            <h2 className="text-base font-bold text-[var(--admin-text-main)]">
              Daily Traffic Activity
            </h2>
            <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">
              Daily page views and unique visitors in Nepal Standard Time (NPT).
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-3 text-xs select-none">
              <button
                type="button"
                onClick={() => setShowAreaPageviews((v) => !v)}
                className={`flex items-center gap-1.5 transition-opacity cursor-pointer ${
                  showAreaPageviews ? "opacity-100 font-semibold" : "opacity-40 font-normal"
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C]" />
                <span className="text-[var(--admin-text-main)]">Page views</span>
              </button>
              <button
                type="button"
                onClick={() => setShowAreaVisitors((v) => !v)}
                className={`flex items-center gap-1.5 transition-opacity cursor-pointer ${
                  showAreaVisitors ? "opacity-100 font-semibold" : "opacity-40 font-normal"
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span className="text-[var(--admin-text-main)]">Visitors</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleExportSeries}
              disabled={loading || !series.length}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg-page)] hover:bg-[var(--admin-bg-subtle)] text-[var(--admin-text-main)] transition cursor-pointer disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        <AnalyticsAreaChart
          data={series}
          loading={loading}
          showPageviews={showAreaPageviews}
          showVisitors={showAreaVisitors}
        />
      </div>

      {/* 4. Funnel Chart & Peak-Hours Heatmap Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Funnel Chart (5 cols) */}
        <div className="lg:col-span-5 rounded-[var(--admin-radius-card)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] p-5 shadow-[var(--admin-shadow-sm)] space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-[var(--admin-border-subtle)] pb-3.5 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-[var(--admin-text-main)] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    <span>Student Journey Funnel</span>
                  </h3>
                  {totalJourneyVisits > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 border border-orange-200/80 dark:border-orange-800/60">
                      {totalJourneyVisits} visits
                    </span>
                  )}
                </div>
                <p className="text-xs font-normal text-[var(--admin-text-subtle)] mt-0.5">
                  Step-by-step path students take from arriving to reading notes. Click any step to inspect.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportFunnel}
                disabled={loading}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-lg border border-[var(--admin-border)] text-[var(--admin-text-muted)] hover:bg-[var(--admin-bg-subtle)] transition cursor-pointer disabled:opacity-40 shrink-0"
                title="Export funnel metrics as CSV"
              >
                <Download className="w-3 h-3" />
                <span>CSV</span>
              </button>
            </div>

            {loading ? (
              <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-16 rounded-xl bg-[var(--admin-bg-muted)] animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="space-y-1.5">
                {funnelSteps.map((step, idx) => {
                  const isLast = idx === funnelSteps.length - 1;
                  const Icon = step.icon;
                  const isExpanded = expandedFunnelStep === step.id;

                  const transitionToneClass =
                    step.transitionTone === "good"
                      ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/50"
                      : step.transitionTone === "info"
                        ? "bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border-orange-200/80 dark:border-orange-800/50"
                        : "bg-[var(--admin-bg-page)] text-[var(--admin-text-subtle)] border-[var(--admin-border)]";

                  return (
                    <div key={step.id} className="space-y-1">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedFunnelStep((prev) =>
                            prev === step.id ? null : step.id
                          )
                        }
                        aria-expanded={isExpanded}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isExpanded
                            ? "border-[var(--admin-accent)] bg-[var(--admin-bg-surface)] ring-1 ring-[var(--admin-accent)]/30 shadow-xs"
                            : step.visitors > 0
                              ? step.tintClass
                              : "border-[var(--admin-border)] bg-[var(--admin-bg-page)]/60 hover:bg-[var(--admin-bg-surface)] hover:border-[var(--admin-border-hover)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${
                                step.visitors > 0
                                  ? step.badgeBg + " border-transparent"
                                  : step.stepColors
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--admin-text-subtle)]">
                                  Step {step.stepNumber}
                                </span>
                                <span className="text-xs font-bold text-[var(--admin-text-main)] truncate">
                                  {step.label}
                                </span>
                              </div>
                              <p className="text-[11px] font-normal text-[var(--admin-text-subtle)] mt-0.5 truncate">
                                {step.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="font-bold text-base tabular-nums text-[var(--admin-text-main)] leading-none block">
                              {step.visitors.toLocaleString()}
                            </span>
                            <span className="text-[10px] font-medium text-[var(--admin-text-subtle)] mt-1 block">
                              {step.shareText}
                            </span>
                          </div>
                        </div>

                        {/* Proportional visual bar */}
                        <div className="mt-2.5 h-1.5 w-full rounded-full bg-[var(--admin-bg-subtle)] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${step.barClass}`}
                            style={{ width: `${step.barWidth}%` }}
                          />
                        </div>

                        {/* Click-to-expand plain-English detail */}
                        {isExpanded && (
                          <div className="mt-2.5 pt-2.5 border-t border-[var(--admin-border-subtle)] flex items-center justify-between gap-2 text-[11px] text-[var(--admin-text-subtle)] animate-in fade-in duration-150">
                            <span className="leading-snug">{step.detailText}</span>
                            <code className="shrink-0 font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] text-[var(--admin-text-main)]">
                              {step.path}
                            </code>
                          </div>
                        )}
                      </button>

                      {/* Visual downward flow connector between steps */}
                      {!isLast && (
                        <div className="flex items-center justify-center gap-2 py-0.5">
                          <ArrowRight className="w-3 h-3 rotate-90 text-[var(--admin-text-subtle)]/70" aria-hidden="true" />
                          {funnelSteps[idx + 1]?.transitionText && (
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${transitionToneClass}`}
                            >
                              {funnelSteps[idx + 1].transitionText}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[var(--admin-border-subtle)] space-y-1.5">
            <div className="text-xs flex items-center justify-between">
              <span className="text-[var(--admin-text-subtle)] font-medium">
                Reading conversion:
              </span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[var(--admin-bg-page)] border border-[var(--admin-border)] text-[var(--admin-text-main)] tabular-nums">
                {overallCompletion}
              </span>
            </div>
            <p className="text-[11px] font-normal text-[var(--admin-text-subtle)] flex items-start gap-1.5 leading-snug">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" aria-hidden="true" />
              <span>{funnelInsight}</span>
            </p>
          </div>
        </div>

        {/* Activity Calendar & Peak Hours Card (7 cols, leveled with Funnel) */}
        <div className="lg:col-span-7 rounded-[var(--admin-radius-card)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] p-5 shadow-[var(--admin-shadow-sm)] flex flex-col justify-between gap-4 h-full">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--admin-border-subtle)] pb-3.5">
            {calendarViewMode === "month" ? (
              <div className="flex items-center gap-3">
                <h3 className="text-base sm:text-lg font-extrabold text-[var(--admin-text-main)] tracking-tight">
                  {calendarModel.monthName}{" "}
                  <span className="font-semibold text-[var(--admin-text-subtle)]">
                    {calendarModel.year}
                  </span>
                </h3>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setCalendarCursor((prev) =>
                        prev.month === 0
                          ? { year: prev.year - 1, month: 11 }
                          : { year: prev.year, month: prev.month - 1 }
                      )
                    }
                    aria-label="Previous month"
                    className="w-7 h-7 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg-page)] hover:bg-[var(--admin-bg-subtle)] text-[var(--admin-text-main)] flex items-center justify-center transition cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCalendarCursor((prev) =>
                        prev.month === 11
                          ? { year: prev.year + 1, month: 0 }
                          : { year: prev.year, month: prev.month + 1 }
                      )
                    }
                    aria-label="Next month"
                    className="w-7 h-7 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg-page)] hover:bg-[var(--admin-bg-subtle)] text-[var(--admin-text-main)] flex items-center justify-center transition cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-sm font-bold text-[var(--admin-text-main)] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[var(--admin-accent)]" />
                  <span>Peak Traffic Hours (Nepal Time)</span>
                </h3>
                <p className="text-[11px] text-[var(--admin-text-subtle)] mt-0.5">
                  Hourly study intensity across days of the week (NPT)
                </p>
              </div>
            )}

            <div className="flex items-center gap-2">
              {/* View Switcher: Month Calendar vs Hourly Heatmap */}
              <div className="flex items-center rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg-page)] p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setCalendarViewMode("month")}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    calendarViewMode === "month"
                      ? "bg-[var(--admin-bg-surface)] text-[var(--admin-text-main)] font-semibold shadow-2xs"
                      : "text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)]"
                  }`}
                >
                  Month
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarViewMode("hours")}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    calendarViewMode === "hours"
                      ? "bg-[var(--admin-bg-surface)] text-[var(--admin-text-main)] font-semibold shadow-2xs"
                      : "text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)]"
                  }`}
                >
                  Hours
                </button>
              </div>

              {calendarViewMode === "hours" && (
                <button
                  type="button"
                  onClick={handleExportHeatmap}
                  disabled={loading}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-lg border border-[var(--admin-border)] hover:bg-[var(--admin-bg-subtle)] text-[var(--admin-text-main)] transition cursor-pointer disabled:opacity-40"
                  title="Export heatmap matrix as CSV"
                >
                  <Download className="w-3 h-3" />
                  <span>CSV</span>
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="flex-1 min-h-[280px] rounded-xl bg-[var(--admin-bg-subtle)] animate-pulse" />
          ) : calendarViewMode === "month" ? (
            <div className="flex-1 flex flex-col justify-between gap-3">
              {/* Weekday Pill Headers */}
              <div className="grid grid-cols-7 gap-2">
                {WEEKDAY_SHORT.map((day, idx) => {
                  const isTodayCol = idx === calendarModel.todayWeekday;
                  return (
                    <div
                      key={day}
                      className={`py-1.5 rounded-full text-center text-[11px] font-bold uppercase tracking-wider ${
                        isTodayCol
                          ? "bg-orange-100 dark:bg-orange-950/60 text-[var(--admin-accent)]"
                          : "bg-[var(--admin-bg-page)] text-[var(--admin-text-subtle)]"
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>

              {/* Generous Calendar Date Tiles */}
              <div className="grid grid-cols-7 gap-2 flex-1">
                {calendarModel.cells.map((cell) => {
                  const isSelected = selectedCalendarDate === cell.iso;
                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      onClick={() => setSelectedCalendarDate(cell.iso)}
                      className={`min-h-[54px] sm:min-h-[60px] rounded-2xl border p-2 flex flex-col items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? "bg-slate-900 dark:bg-[var(--admin-accent)] border-slate-900 dark:border-[var(--admin-accent)] text-white shadow-sm"
                          : cell.isToday
                            ? "bg-orange-50/80 dark:bg-orange-950/30 border-orange-300 dark:border-orange-700 text-[var(--admin-text-main)]"
                            : cell.inMonth
                              ? "bg-[var(--admin-bg-page)]/60 hover:bg-[var(--admin-bg-surface)] border-[var(--admin-border-subtle)] hover:border-[var(--admin-border)] text-[var(--admin-text-main)]"
                              : "bg-[var(--admin-bg-page)]/25 border-transparent text-[var(--admin-text-subtle)]/50 hover:text-[var(--admin-text-subtle)]"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          cell.hasActivity
                            ? isSelected
                              ? "bg-white"
                              : "bg-[var(--admin-accent)]"
                            : "bg-transparent"
                        }`}
                      />
                      <span className="text-xs sm:text-sm font-semibold tabular-nums leading-none">
                        {cell.dayNum}
                      </span>
                      <span
                        className={`text-[9px] tabular-nums leading-none ${
                          cell.hasActivity
                            ? isSelected
                              ? "text-white/80 font-medium"
                              : "text-[var(--admin-accent)] font-semibold"
                            : "text-transparent select-none"
                        }`}
                      >
                        {cell.hasActivity ? `${cell.pageviews}v` : "0"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Date Detail Footer (keeps height aligned & shows daily metrics on click) */}
              <div className="pt-3 border-t border-[var(--admin-border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-[var(--admin-text-subtle)]">
                  <Calendar className="w-3.5 h-3.5 text-[var(--admin-accent)]" />
                  <span>
                    <strong className="text-[var(--admin-text-main)]">{selectedCalendarDate}</strong>
                    {" · "}
                    <strong className="text-[var(--admin-text-main)] tabular-nums">
                      {calendarModel.selectedInfo.pageviews.toLocaleString()}
                    </strong>{" "}
                    views,{" "}
                    <strong className="text-[var(--admin-text-main)] tabular-nums">
                      {calendarModel.selectedInfo.visitors.toLocaleString()}
                    </strong>{" "}
                    visitors
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[var(--admin-text-subtle)]">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[var(--admin-accent)]" />
                    Active day
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-4">
              {/* Day Selector Pills */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setSelectedHourDay("all")}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                      selectedHourDay === "all"
                        ? "bg-[var(--admin-accent)] text-white shadow-2xs"
                        : "bg-[var(--admin-bg-page)] text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)] border border-[var(--admin-border-subtle)]"
                    }`}
                  >
                    All Days
                  </button>
                  {WEEKDAY_SHORT.map((dayLabel, w) => (
                    <button
                      key={dayLabel}
                      type="button"
                      onClick={() => setSelectedHourDay(String(w))}
                      className={`px-2 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                        selectedHourDay === String(w)
                          ? "bg-[var(--admin-accent)] text-white shadow-2xs"
                          : "bg-[var(--admin-bg-page)] text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)] border border-[var(--admin-border-subtle)]"
                      }`}
                    >
                      {dayLabel}
                    </button>
                  ))}
                </div>

                <span className="text-[11px] text-[var(--admin-text-subtle)]">
                  Peak:{" "}
                  <strong className="text-[var(--admin-text-main)]">
                    {hourlyOverview.peak ? hourlyOverview.peak.fullLabel : "No traffic yet"}
                  </strong>
                </span>
              </div>

              {/* 24-Hour Vertical Bar Chart with Clear Time Axis */}
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={hourlyOverview.hours}
                    margin={{ top: 8, right: 6, left: -24, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke={isDark ? "#1E293B" : "#F1F5F9"}
                    />
                    <XAxis
                      dataKey="shortLabel"
                      interval={2}
                      tick={{ fontSize: 10, fill: isDark ? "#94A3B8" : "#64748B" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 10, fill: isDark ? "#94A3B8" : "#64748B" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <RechartsTooltip
                      cursor={{ fill: isDark ? "rgba(255,255,255,0.04)" : "rgba(15,23,42,0.04)" }}
                      content={({ active, payload }) => {
                        if (!active || !payload?.length) return null;
                        const d = payload[0].payload;
                        return (
                          <div className="px-3 py-2 rounded-xl bg-[var(--admin-bg-surface)] border border-[var(--admin-border)] shadow-md text-xs">
                            <p className="font-bold text-[var(--admin-text-main)]">{d.fullLabel}</p>
                            <p className="text-[var(--admin-accent)] font-semibold tabular-nums mt-0.5">
                              {d.views.toLocaleString()} {d.views === 1 ? "view" : "views"}
                            </p>
                          </div>
                        );
                      }}
                    />
                    <Bar dataKey="views" radius={[6, 6, 0, 0]} maxBarSize={18}>
                      {hourlyOverview.hours.map((entry) => {
                        const isPeak = hourlyOverview.peak && entry.hour === hourlyOverview.peak.hour && entry.views > 0;
                        return (
                          <Cell
                            key={entry.hour}
                            fill={
                              entry.views === 0
                                ? isDark
                                  ? "#1E293B"
                                  : "#E2E8F0"
                                : isPeak
                                  ? "#EA580C"
                                  : "#F59E0B"
                            }
                          />
                        );
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* 4 Intuitive Time-of-Day Summary Windows */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[var(--admin-border-subtle)]">
                {hourlyOverview.buckets.map((b) => {
                  const pct = hourlyOverview.total > 0 ? Math.round((b.views / hourlyOverview.total) * 100) : 0;
                  return (
                    <div
                      key={b.id}
                      className="px-3 py-2 rounded-xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)]"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[var(--admin-text-main)]">{b.label}</span>
                        <span className="font-semibold text-[var(--admin-accent)] tabular-nums">{pct}%</span>
                      </div>
                      <p className="text-[10px] text-[var(--admin-text-subtle)] mt-0.5">{b.range}</p>
                      <p className="text-xs font-bold text-[var(--admin-text-main)] tabular-nums mt-1">
                        {b.views.toLocaleString()} views
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 5. Content Performance Card (Admin Theme + Click-to-Expand Details) */}
      <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] p-5 sm:p-6 shadow-[var(--admin-shadow-sm)] space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[var(--admin-accent-subtle)] text-[var(--admin-accent)] flex items-center justify-center shrink-0 mt-0.5">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[var(--admin-text-main)] leading-tight">
                Content Performance
              </h3>
              <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">
                Top performing content across the platform. Click any card for details.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setExpandedContentKey((prev) => (prev === "all" ? null : "all"))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--admin-text-main)] hover:text-[var(--admin-accent)] transition-colors cursor-pointer shrink-0"
          >
            <span>{expandedContentKey === "all" ? "Collapse" : "View All"}</span>
            <ArrowRight
              className={`w-3.5 h-3.5 transition-transform ${
                expandedContentKey === "all" ? "rotate-90" : ""
              }`}
            />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              key: "pages",
              title: "Top Pages",
              views: topPages.reduce((sum, p) => sum + (p.views || 0), 0),
              countLabel: `${topPages.length} tracked paths`,
              icon: FileText,
              iconBg: "bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400",
              activeRing: "border-orange-400 dark:border-orange-500 ring-1 ring-orange-400/40",
              sparkData:
                topPages.length >= 2
                  ? topPages.slice(0, 6).map((p) => p.views || 0).reverse()
                  : pageviewsSpark,
              stroke: "#EA580C",
            },
            {
              key: "subjects",
              title: "Top Subjects",
              views: topSubjects.reduce((sum, s) => sum + (s.views || 0), 0),
              countLabel: `${topSubjects.length} active subjects`,
              icon: BookOpen,
              iconBg: "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400",
              activeRing: "border-amber-400 dark:border-amber-500 ring-1 ring-amber-400/40",
              sparkData:
                topSubjects.length >= 2
                  ? topSubjects.slice(0, 6).map((s) => s.views || 0).reverse()
                  : visitorsSpark,
              stroke: "#F59E0B",
            },
            {
              key: "units",
              title: "Top Units",
              views: topUnitsData.reduce((sum, u) => sum + (u.views || 0), 0),
              countLabel: `${topUnitsData.length} units read`,
              icon: Layers,
              iconBg: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400",
              activeRing: "border-emerald-400 dark:border-emerald-500 ring-1 ring-emerald-400/40",
              sparkData:
                topUnitsData.length >= 2
                  ? topUnitsData.slice(0, 6).map((u) => u.views || 0).reverse()
                  : pageviewsSpark,
              stroke: "#059669",
            },
          ].map((card) => {
            const Icon = card.icon;
            const isSelected =
              expandedContentKey === card.key || expandedContentKey === "all";
            return (
              <button
                key={card.key}
                type="button"
                onClick={() =>
                  setExpandedContentKey((prev) =>
                    prev === card.key ? null : card.key
                  )
                }
                aria-expanded={isSelected}
                className={`text-left rounded-xl border p-4 flex items-end justify-between gap-3 transition-all cursor-pointer admin-card-hover ${
                  isSelected
                    ? `bg-[var(--admin-bg-surface)] ${card.activeRing} shadow-xs`
                    : "border-[var(--admin-border)] bg-[var(--admin-bg-page)]/60 hover:bg-[var(--admin-bg-surface)] hover:border-[var(--admin-border-hover)]"
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${card.iconBg}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-semibold text-[var(--admin-text-main)] truncate">
                      {card.title}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-[var(--admin-text-main)] tabular-nums tracking-tight pt-0.5">
                    {card.views.toLocaleString()}
                  </div>
                  <p className="text-[11px] text-[var(--admin-text-subtle)]">
                    {isSelected ? card.countLabel : "Views"}
                  </p>
                </div>
                <MiniSparkline
                  data={card.sparkData}
                  stroke={card.stroke}
                  id={card.key}
                />
              </button>
            );
          })}
        </div>

        {/* Expanded Content Detail Drawer */}
        {expandedContentKey && (
          <div
            className={`pt-4 border-t border-[var(--admin-border-subtle)] grid gap-5 animate-in fade-in duration-150 ${
              expandedContentKey === "all"
                ? "grid-cols-1 md:grid-cols-3"
                : "grid-cols-1"
            }`}
          >
            {(expandedContentKey === "pages" || expandedContentKey === "all") && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--admin-text-main)]">
                    Pages Breakdown ({topPages.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleExportTopPages}
                    disabled={loading || topPages.length === 0}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--admin-accent)] hover:underline disabled:opacity-40 cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    <span>CSV</span>
                  </button>
                </div>
                {topPages.length === 0 ? (
                  <p className="text-xs text-[var(--admin-text-subtle)] py-2">
                    No page views recorded in this range.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {topPages.slice(0, expandedContentKey === "all" ? 6 : 8).map((item, idx) => (
                      <div key={item.path} className="space-y-1">
                        <div className="flex items-center justify-between text-xs gap-2">
                          <span
                            className="font-mono text-[11px] text-[var(--admin-text-main)] truncate"
                            title={item.path}
                          >
                            {idx + 1}. {item.path}
                          </span>
                          <span className="font-bold tabular-nums text-[var(--admin-text-main)] shrink-0">
                            {item.views.toLocaleString()}
                          </span>
                        </div>
                        <div className="w-full bg-[var(--admin-bg-subtle)] rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-orange-500 h-1.5 rounded-full"
                            style={{ width: `${Math.max(4, (item.views / maxPageViews) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {(expandedContentKey === "subjects" || expandedContentKey === "all") && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--admin-text-main)]">
                    Subjects Breakdown ({topSubjects.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleExportTopSubjects}
                    disabled={loading || topSubjects.length === 0}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--admin-accent)] hover:underline disabled:opacity-40 cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    <span>CSV</span>
                  </button>
                </div>
                {topSubjects.length === 0 ? (
                  <p className="text-xs text-[var(--admin-text-subtle)] py-2">
                    No subject visits recorded in this range.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {topSubjects.slice(0, expandedContentKey === "all" ? 6 : 8).map((item, idx) => (
                      <div key={item.slug} className="space-y-1">
                        <div className="flex items-center justify-between text-xs gap-2">
                          <Link
                            href={`/notes/${item.slug}`}
                            target="_blank"
                            className="font-medium text-[var(--admin-text-main)] hover:text-[var(--admin-accent)] hover:underline truncate"
                            title={item.name}
                          >
                            {idx + 1}. {item.name}
                          </Link>
                          <span className="font-bold tabular-nums text-[var(--admin-text-main)] shrink-0">
                            {item.views.toLocaleString()}
                          </span>
                        </div>
                        <div className="w-full bg-[var(--admin-bg-subtle)] rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-amber-500 h-1.5 rounded-full"
                            style={{ width: `${Math.max(4, (item.views / maxSubjectViews) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {(expandedContentKey === "units" || expandedContentKey === "all") && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--admin-text-main)]">
                    Units Breakdown ({topUnitsData.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleExportTopUnits}
                    disabled={loading || topUnitsData.length === 0}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--admin-accent)] hover:underline disabled:opacity-40 cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    <span>CSV</span>
                  </button>
                </div>
                {topUnitsData.length === 0 ? (
                  <p className="text-xs text-[var(--admin-text-subtle)] py-2">
                    No unit reader views recorded in this range.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {topUnitsData.slice(0, expandedContentKey === "all" ? 6 : 8).map((item, idx) => (
                      <div key={`${item.subjectSlug}-${item.unitNumber}`} className="space-y-1">
                        <div className="flex items-center justify-between text-xs gap-2">
                          <Link
                            href={`/notes/${item.subjectSlug}/read?unit=${item.unitNumber}`}
                            target="_blank"
                            className="font-medium text-[var(--admin-text-main)] hover:text-[var(--admin-accent)] hover:underline truncate"
                            title={`${item.subject} • Unit ${item.unitNumber}`}
                          >
                            {idx + 1}. {item.subject} • U{item.unitNumber}
                          </Link>
                          <span className="font-bold tabular-nums text-[var(--admin-text-main)] shrink-0">
                            {item.views.toLocaleString()}
                          </span>
                        </div>
                        <div className="w-full bg-[var(--admin-bg-subtle)] rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-emerald-500 h-1.5 rounded-full"
                            style={{ width: `${Math.max(4, (item.views / maxUnitViews) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 6. 3-Column Bottom Row: Devices | Search Insights | Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: Devices (click to expand event counts) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setDevicesExpanded((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setDevicesExpanded((prev) => !prev);
            }
          }}
          aria-expanded={devicesExpanded}
          className={`rounded-[var(--admin-radius-card)] border bg-[var(--admin-bg-surface)] p-5 shadow-[var(--admin-shadow-sm)] flex flex-col justify-between gap-4 transition-all cursor-pointer admin-card-hover ${
            devicesExpanded
              ? "border-[var(--admin-accent)] ring-1 ring-[var(--admin-accent)]/30"
              : "border-[var(--admin-border)] hover:border-[var(--admin-border-hover)]"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-orange-50 dark:bg-orange-950/40 text-[var(--admin-accent)] flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[var(--admin-text-main)] leading-tight">Devices</h3>
                <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">Client screen distribution</p>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-[var(--admin-text-subtle)]">
              {devicesExpanded ? "Less" : `${totalDeviceCount.toLocaleString()} events`}
            </span>
          </div>

          {loading ? (
            <div className="h-32 rounded-xl bg-[var(--admin-bg-subtle)] animate-pulse" />
          ) : (
            <div className="flex items-center justify-between gap-4 py-1">
              {/* Donut Chart (shows warm muted ring when 0 events) */}
              <div className="w-28 h-28 shrink-0 relative flex items-center justify-center">
                {totalDeviceCount === 0 ? (
                  <div className="w-24 h-24 rounded-full border-[14px] border-orange-100 dark:border-slate-800" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={deviceChartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={32}
                        outerRadius={48}
                        paddingAngle={3}
                      >
                        {deviceChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        content={({ active, payload }) => {
                          if (!active || !payload?.length) return null;
                          const d = payload[0];
                          const pct = totalDeviceCount > 0 ? Math.round((d.value / totalDeviceCount) * 100) : 0;
                          return (
                            <div className="p-2 rounded-lg bg-[var(--admin-bg-surface)] border border-[var(--admin-border)] shadow-md text-xs">
                              <span className="font-bold text-[var(--admin-text-main)]">{d.name}: </span>
                              <span className="tabular-nums font-mono">{d.value} ({pct}%)</span>
                            </div>
                          );
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* Clean Device Breakdown Legend */}
              <div className="flex-1 space-y-2.5 text-xs">
                {[
                  { label: "Desktop", count: devices.desktop || 0, dot: "bg-orange-500" },
                  { label: "Mobile", count: devices.mobile || 0, dot: "bg-amber-400" },
                  { label: "Tablet", count: devices.tablet || 0, dot: "bg-emerald-500" },
                ].map((item) => {
                  const pct = totalDeviceCount > 0 ? Math.round((item.count / totalDeviceCount) * 100) : 0;
                  return (
                    <div key={item.label} className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${item.dot}`} />
                        <span className="font-medium text-[var(--admin-text-main)]">{item.label}</span>
                      </div>
                      <span className="font-semibold text-[var(--admin-text-main)] tabular-nums">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {devicesExpanded && (
            <div className="pt-3 border-t border-[var(--admin-border-subtle)] grid grid-cols-2 gap-2 text-[11px] animate-in fade-in duration-150">
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[var(--admin-bg-page)]">
                <span className="text-[var(--admin-text-subtle)]">Desktop</span>
                <span className="font-bold text-[var(--admin-text-main)] tabular-nums">{(devices.desktop || 0).toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[var(--admin-bg-page)]">
                <span className="text-[var(--admin-text-subtle)]">Mobile</span>
                <span className="font-bold text-[var(--admin-text-main)] tabular-nums">{(devices.mobile || 0).toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[var(--admin-bg-page)]">
                <span className="text-[var(--admin-text-subtle)]">Tablet</span>
                <span className="font-bold text-[var(--admin-text-main)] tabular-nums">{(devices.tablet || 0).toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[var(--admin-bg-page)]">
                <span className="text-[var(--admin-text-subtle)]">Other</span>
                <span className="font-bold text-[var(--admin-text-main)] tabular-nums">{(devices.unknown || 0).toLocaleString()}</span>
              </div>
            </div>
          )}
        </div>

        {/* Card 2: Search Insights (click to expand details) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setSearchExpanded((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSearchExpanded((prev) => !prev);
            }
          }}
          aria-expanded={searchExpanded}
          className={`rounded-[var(--admin-radius-card)] border bg-[var(--admin-bg-surface)] p-5 shadow-[var(--admin-shadow-sm)] flex flex-col justify-between gap-4 transition-all cursor-pointer admin-card-hover ${
            searchExpanded
              ? "border-[var(--admin-accent)] ring-1 ring-[var(--admin-accent)]/30"
              : "border-[var(--admin-border)] hover:border-[var(--admin-border-hover)]"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Search className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[var(--admin-text-main)] leading-tight">Search Insights</h3>
                <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">Searches With No Results</p>
              </div>
            </div>
            {zeroResultsSearches.length > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleExportZeroSearches();
                }}
                className="text-[11px] font-semibold text-[var(--admin-accent)] hover:underline cursor-pointer"
              >
                CSV
              </button>
            )}
          </div>

          {loading ? (
            <div className="h-32 rounded-xl bg-[var(--admin-bg-subtle)] animate-pulse" />
          ) : zeroResultsSearches.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-4 gap-3">
              <div className="w-12 h-12 rounded-full bg-orange-50 dark:bg-orange-950/40 text-[var(--admin-accent)] flex items-center justify-center">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-xs font-medium text-[var(--admin-text-subtle)]">
                No unsuccessful searches yet.
              </p>
            </div>
          ) : (
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {zeroResultsSearches.slice(0, 5).map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] text-xs"
                >
                  <span className="font-mono text-[11px] font-semibold text-[var(--admin-text-main)] truncate">
                    &ldquo;{item.label}&rdquo;
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                      {item.zeroCount}x
                    </span>
                    <Link
                      href={`/admin/subjects/new?title=${encodeURIComponent(item.label)}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-[11px] font-semibold text-[var(--admin-accent)] hover:underline"
                    >
                      Create
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {searchExpanded && (
            <div className="pt-3 border-t border-[var(--admin-border-subtle)] flex items-center justify-between text-[11px] text-[var(--admin-text-subtle)] animate-in fade-in duration-150">
              <span>Total searches: <strong className="text-[var(--admin-text-main)] tabular-nums">{totals.searches.toLocaleString()}</strong></span>
              <span>Missing queries: <strong className="text-[var(--admin-text-main)] tabular-nums">{zeroResultsSearches.length}</strong></span>
            </div>
          )}
        </div>

        {/* Card 3: Quick Stats (click Active Users or Total Sessions to expand detail) */}
        <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] p-5 shadow-[var(--admin-shadow-sm)] flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[var(--admin-text-main)] leading-tight">Quick Stats</h3>
                <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">Additional insights</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Active Users */}
            <button
              type="button"
              onClick={() =>
                setQuickStatDetail((prev) => (prev === "active" ? null : "active"))
              }
              aria-expanded={quickStatDetail === "active"}
              className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2 text-center transition-all cursor-pointer ${
                quickStatDetail === "active"
                  ? "border-emerald-400 dark:border-emerald-500 bg-[var(--admin-bg-surface)] ring-1 ring-emerald-400/40"
                  : "border-[var(--admin-border)] bg-[var(--admin-bg-page)]/60 hover:bg-[var(--admin-bg-surface)]"
              }`}
            >
              <div className="flex justify-center">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[var(--admin-text-main)] tabular-nums">
                  {liveNow.toLocaleString()}
                </div>
                <p className="text-[11px] text-[var(--admin-text-subtle)] mt-0.5">Active Users</p>
              </div>
              <div className="flex justify-center pt-1">
                <MiniSparkline data={visitorsSpark} stroke="#059669" id="active-users" />
              </div>
            </button>

            {/* Total Sessions */}
            <button
              type="button"
              onClick={() =>
                setQuickStatDetail((prev) => (prev === "sessions" ? null : "sessions"))
              }
              aria-expanded={quickStatDetail === "sessions"}
              className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2 text-center transition-all cursor-pointer ${
                quickStatDetail === "sessions"
                  ? "border-orange-400 dark:border-orange-500 bg-[var(--admin-bg-surface)] ring-1 ring-orange-400/40"
                  : "border-[var(--admin-border)] bg-[var(--admin-bg-page)]/60 hover:bg-[var(--admin-bg-surface)]"
              }`}
            >
              <div className="flex justify-center">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[var(--admin-text-main)] tabular-nums">
                  {totals.visitors.toLocaleString()}
                </div>
                <p className="text-[11px] text-[var(--admin-text-subtle)] mt-0.5">Total Sessions</p>
              </div>
              <div className="flex justify-center pt-1">
                <MiniSparkline data={pageviewsSpark} stroke="#EA580C" id="total-sessions" />
              </div>
            </button>
          </div>

          {quickStatDetail && (
            <div className="pt-3 border-t border-[var(--admin-border-subtle)] flex items-center justify-between text-[11px] text-[var(--admin-text-subtle)] animate-in fade-in duration-150">
              {quickStatDetail === "active" ? (
                <>
                  <span>Last 5 min live readers</span>
                  <span>
                    Resource clicks:{" "}
                    <strong className="text-[var(--admin-text-main)] tabular-nums">
                      {totals.resourceClicks.toLocaleString()}
                    </strong>
                  </span>
                </>
              ) : (
                <>
                  <span>
                    Page views:{" "}
                    <strong className="text-[var(--admin-text-main)] tabular-nums">
                      {totals.pageviews.toLocaleString()}
                    </strong>
                  </span>
                  <span>
                    Referrers:{" "}
                    <strong className="text-[var(--admin-text-main)] tabular-nums">
                      {topReferrers.length}
                    </strong>
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 7. Clean Nepal Time & Cookie-Free Notice Strip (Admin Theme) */}
      <div className="px-4 py-3 rounded-[var(--admin-radius-input)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] text-xs text-[var(--admin-text-subtle)] flex items-center gap-2.5 shadow-[var(--admin-shadow-sm)]">
        <Info className="w-4 h-4 text-[var(--admin-accent)] shrink-0" />
        <p>Data is in Nepal time. Counts are approximate and cookie-free.</p>
      </div>
    </div>
  );
}

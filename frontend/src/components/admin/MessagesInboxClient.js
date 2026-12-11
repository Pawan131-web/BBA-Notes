"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  getAdminMessages,
  updateAdminMessageStatus,
  deleteAdminMessage,
} from "@/lib/adminApi";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import Skeleton from "@/components/admin/ui/Skeleton";
import { useToast } from "@/components/admin/Toast";
import { isSafeMailtoEmail } from "@/lib/adminValidation";
import {
  Inbox,
  CheckCircle2,
  Trash2,
  Copy,
  Check,
  Mail,
  Clock,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  FileQuestion,
  Search,
  X,
  RefreshCw,
  ShieldAlert,
  RotateCcw,
  Sparkles,
  ExternalLink,
} from "lucide-react";

function formatDateTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

function formatRelativeTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  const diffMs = Date.now() - d.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return "Just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(d);
}

function getInitials(name, email) {
  const source = (name || email || "?").trim();
  if (!source) return "?";
  const cleaned = source.replace(/<[^>]*>/g, "").trim();
  const parts = (cleaned || source).split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return (cleaned || source).slice(0, 2).toUpperCase();
}

function hasSuspiciousMarkup(msg) {
  if (!msg) return false;
  const combined = `${msg.name || ""} ${msg.message || ""} ${msg.email || ""}`;
  return /<\s*script|onerror\s*=|onload\s*=|javascript:|<\s*img[^>]+on\w+/i.test(combined);
}

function notifyMessagesUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("admin-messages-updated"));
  }
}

const STATUS_TABS = [
  { value: "", label: "All" },
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "done", label: "Done" },
];

const TYPE_PILLS = [
  { value: "", label: "All Types" },
  { value: "contact", label: "General Contact" },
  { value: "request", label: "Note Request" },
];

export default function MessagesInboxClient() {
  const searchParams = useSearchParams();
  const toast = useToast();

  const initialStatusParam = searchParams.get("status") || "";
  const initialTypeParam = searchParams.get("type") || "";
  const initialOpenParam = searchParams.get("open") || "";

  const [statusFilter, setStatusFilter] = useState(
    ["new", "read", "done"].includes(initialStatusParam) ? initialStatusParam : ""
  );
  const [typeFilter, setTypeFilter] = useState(
    ["contact", "request"].includes(initialTypeParam) ? initialTypeParam : ""
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);

  const [messages, setMessages] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  // Active message selection
  const [selectedMessageId, setSelectedMessageId] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Mobile detail view toggle
  const [mobileShowDetail, setMobileShowDetail] = useState(false);

  // Delete dialog
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    message: null,
    loading: false,
  });

  const loadMessages = useCallback(
    async (signal) => {
      setLoading(true);
      setError(null);
      const res = await getAdminMessages(
        {
          status: statusFilter || undefined,
          type: typeFilter || undefined,
          page,
          limit,
        },
        { signal }
      );
      if (signal?.aborted) return;

      if (res.error) {
        setMessages([]);
        setMeta(null);
        setError(res.error);
      } else {
        let list = Array.isArray(res.data) ? res.data : [];
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          list = list.filter(
            (m) =>
              m.name?.toLowerCase().includes(q) ||
              m.email?.toLowerCase().includes(q) ||
              m.message?.toLowerCase().includes(q)
          );
        }
        setMessages(list);
        setMeta(res.meta || null);

        // Select first message or matched message from URL
        if (list.length > 0) {
          if (initialOpenParam && /^[1-9]\d*$/.test(initialOpenParam)) {
            const match = list.find((m) => m.id === Number(initialOpenParam));
            if (match) setSelectedMessageId(match.id);
            else setSelectedMessageId(list[0].id);
          } else {
            setSelectedMessageId((prev) => (list.some((m) => m.id === prev) ? prev : list[0].id));
          }
        } else {
          setSelectedMessageId(null);
        }
      }
      setLoading(false);
    },
    [statusFilter, typeFilter, searchQuery, page, limit, initialOpenParam]
  );

  useEffect(() => {
    const controller = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadMessages(controller.signal);
    return () => controller.abort();
  }, [loadMessages, reloadTick]);

  const activeMessage = useMemo(() => {
    return messages.find((m) => m.id === selectedMessageId) || null;
  }, [messages, selectedMessageId]);

  const activeIndex = useMemo(() => {
    if (!activeMessage) return -1;
    return messages.findIndex((m) => m.id === activeMessage.id);
  }, [messages, activeMessage]);

  // Summary counts from loaded messages
  const stats = useMemo(() => {
    const total = meta?.total ?? messages.length;
    const unreadCount = messages.filter((m) => m.status === "new").length;
    const doneCount = messages.filter((m) => m.status === "done").length;
    const requestCount = messages.filter((m) => m.type === "request").length;
    return { total, unreadCount, doneCount, requestCount };
  }, [messages, meta]);

  const activeMessageId = activeMessage?.id;
  const activeMessageStatus = activeMessage?.status;

  // When a message with status "new" is selected, mark it as read automatically
  useEffect(() => {
    if (!activeMessageId || activeMessageStatus !== "new") return;

    let isSubscribed = true;
    updateAdminMessageStatus(activeMessageId, "read").then((res) => {
      if (isSubscribed && !res.error) {
        setMessages((prev) =>
          prev.map((m) => (m.id === activeMessageId ? { ...m, status: "read" } : m))
        );
        notifyMessagesUpdated();
      }
    });

    return () => {
      isSubscribed = false;
    };
  }, [activeMessageId, activeMessageStatus]);

  // Keyboard navigation: j (next) and k (previous)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        deleteDialog.open
      ) {
        return;
      }

      if (e.key === "j" || e.key === "ArrowDown") {
        e.preventDefault();
        if (!messages.length) return;
        const currentIdx = messages.findIndex((m) => m.id === selectedMessageId);
        if (currentIdx < messages.length - 1) {
          setSelectedMessageId(messages[currentIdx + 1].id);
        }
      } else if (e.key === "k" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!messages.length) return;
        const currentIdx = messages.findIndex((m) => m.id === selectedMessageId);
        if (currentIdx > 0) {
          setSelectedMessageId(messages[currentIdx - 1].id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [messages, selectedMessageId, deleteDialog.open]);

  const handleSetStatus = async (msgId, nextStatus) => {
    if (updatingStatus) return;
    setUpdatingStatus(true);

    const res = await updateAdminMessageStatus(msgId, nextStatus);
    setUpdatingStatus(false);

    if (res.error) {
      toast.error(res.error);
      return;
    }

    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, status: nextStatus } : m))
    );
    notifyMessagesUpdated();
    toast.success(`Message marked as ${nextStatus}.`);
  };

  const handleCopyEmail = async (emailText) => {
    if (!emailText) return;
    try {
      await navigator.clipboard.writeText(emailText);
      setCopiedEmail(true);
      toast.info("Email copied to clipboard.");
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Could not copy email.");
    }
  };

  const handleConfirmDelete = async () => {
    const target = deleteDialog.message;
    if (!target) return;
    setDeleteDialog((prev) => ({ ...prev, loading: true }));
    const res = await deleteAdminMessage(target.id);
    if (res.error) {
      toast.error(res.error);
      setDeleteDialog((prev) => ({ ...prev, loading: false }));
      return;
    }

    toast.success("Message deleted.");
    setDeleteDialog({ open: false, message: null, loading: false });
    notifyMessagesUpdated();
    setMobileShowDetail(false);
    setReloadTick((t) => t + 1);
  };

  const hasActiveFilters = Boolean(statusFilter || typeFilter || searchQuery.trim());

  const resetAllFilters = () => {
    setStatusFilter("");
    setTypeFilter("");
    setSearchQuery("");
    setPage(1);
  };

  const totalPages =
    meta?.totalPages || Math.max(1, Math.ceil((meta?.total ?? messages.length) / limit));

  return (
    <div className="space-y-5">
      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteDialog.open}
        title="Delete this message?"
        message="Are you sure you want to delete this inquiry from the inbox? This cannot be undone."
        confirmText="Delete Message"
        danger
        loading={deleteDialog.loading}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteDialog({ open: false, message: null, loading: false })}
      />

      {/* Unified Email Client Shell */}
      <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] shadow-[var(--admin-shadow-sm)] overflow-hidden flex flex-col">
        {/* Top Mail Bar: Search, Category Filter & Refresh */}
        <div className="px-4 py-3 border-b border-[var(--admin-border-subtle)] bg-[var(--admin-bg-page)]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[var(--admin-text-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search mail by sender, email, or keyword..."
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] text-xs sm:text-sm text-[var(--admin-text-main)] placeholder:text-[var(--admin-text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--admin-accent)]/25 focus:border-[var(--admin-accent)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setPage(1);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] p-0.5">
              {TYPE_PILLS.map((pill) => {
                const active = typeFilter === pill.value;
                return (
                  <button
                    key={pill.label}
                    type="button"
                    onClick={() => {
                      setTypeFilter(pill.value);
                      setPage(1);
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--admin-accent-subtle)] text-[var(--admin-accent)]"
                        : "text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)]"
                    }`}
                  >
                    {pill.value === "request" && <FileQuestion className="w-3 h-3" />}
                    {pill.value === "contact" && <MessageSquare className="w-3 h-3" />}
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:opacity-90 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setReloadTick((t) => t + 1)}
              disabled={loading}
              className="p-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)] hover:bg-[var(--admin-bg-subtle)] transition-colors cursor-pointer disabled:opacity-50"
              title="Refresh inbox"
              aria-label="Refresh inbox"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-[var(--admin-accent)]" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Mailbox Folder Strip */}
        <div className="lg:hidden px-4 py-2 border-b border-[var(--admin-border-subtle)] bg-[var(--admin-bg-surface)] flex items-center gap-1.5 overflow-x-auto">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.value;
            const badgeVal =
              tab.value === ""
                ? stats.total
                : tab.value === "new"
                  ? stats.unreadCount
                  : tab.value === "done"
                    ? stats.doneCount
                    : null;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.value);
                  setPage(1);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--admin-accent)] text-white"
                    : "bg-[var(--admin-bg-page)] text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)]"
                }`}
              >
                <span>{tab.label === "All" ? "All Mail" : tab.label === "New" ? "Unread" : tab.label}</span>
                {badgeVal !== null && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${active ? "bg-white/20 text-white" : "bg-[var(--admin-bg-subtle)] text-[var(--admin-text-main)]"}`}>
                    {badgeVal}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 3-Pane Email Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[620px]">
          {/* Left Mailbox Folders Rail (Desktop) */}
          <aside className="hidden lg:flex lg:col-span-2 border-r border-[var(--admin-border-subtle)] bg-[var(--admin-bg-page)]/40 p-3 flex-col justify-between">
            <div className="space-y-1">
              <p className="px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--admin-text-subtle)]">
                Mailboxes
              </p>
              {[
                { label: "All Mail", value: "", icon: Inbox, count: stats.total, highlight: false },
                { label: "Unread", value: "new", icon: Sparkles, count: stats.unreadCount, highlight: stats.unreadCount > 0 },
                { label: "Read", value: "read", icon: Mail, count: null, highlight: false },
                { label: "Done", value: "done", icon: CheckCircle2, count: stats.doneCount, highlight: false },
              ].map((folder) => {
                const active = statusFilter === folder.value;
                const Icon = folder.icon;
                return (
                  <button
                    key={folder.label}
                    type="button"
                    onClick={() => {
                      setStatusFilter(folder.value);
                      setPage(1);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--admin-accent-subtle)] text-[var(--admin-accent)] font-bold"
                        : "text-[var(--admin-text-main)] font-medium hover:bg-[var(--admin-bg-surface)]"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{folder.label}</span>
                    </span>
                    {folder.count !== null && (
                      <span
                        className={`text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded-full ${
                          folder.highlight
                            ? "bg-[var(--admin-accent)] text-white"
                            : "text-[var(--admin-text-subtle)]"
                        }`}
                      >
                        {folder.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="px-2.5 pt-3 border-t border-[var(--admin-border-subtle)] text-[11px] text-[var(--admin-text-subtle)] space-y-1">
              <p className="font-medium">Shortcuts</p>
              <p>
                <kbd className="font-mono text-[10px] px-1 py-0.5 rounded border border-[var(--admin-border)] bg-[var(--admin-bg-surface)]">j</kbd> /{" "}
                <kbd className="font-mono text-[10px] px-1 py-0.5 rounded border border-[var(--admin-border)] bg-[var(--admin-bg-surface)]">k</kbd>{" "}
                next / prev
              </p>
            </div>
          </aside>

          {/* Middle Pane: Email Thread List */}
          <div
            className={`md:col-span-5 lg:col-span-4 border-r border-[var(--admin-border-subtle)] flex flex-col bg-[var(--admin-bg-surface)] ${
              mobileShowDetail ? "hidden md:flex" : "flex"
            }`}
          >
            <div className="px-4 py-2.5 border-b border-[var(--admin-border-subtle)] flex items-center justify-between text-[11px] text-[var(--admin-text-subtle)]">
              <span className="font-semibold text-[var(--admin-text-main)]">
                {meta?.total ?? messages.length} conversation{(meta?.total ?? messages.length) === 1 ? "" : "s"}
              </span>
              <span>Page {page} / {totalPages}</span>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[var(--admin-border-subtle)]/70">
              {loading ? (
                <div className="p-4 space-y-2.5">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} className="h-16 rounded-xl" />
                  ))}
                </div>
              ) : error ? (
                <div className="p-8 text-center space-y-3">
                  <p className="text-xs font-semibold text-rose-500">{error}</p>
                  <button
                    type="button"
                    onClick={() => setReloadTick((t) => t + 1)}
                    className="px-3 py-1.5 rounded-lg bg-[var(--admin-accent)] text-white text-xs font-semibold cursor-pointer"
                  >
                    Retry
                  </button>
                </div>
              ) : messages.length === 0 ? (
                <div className="py-16 px-6 text-center text-xs text-[var(--admin-text-subtle)]">
                  <div className="w-12 h-12 rounded-2xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] flex items-center justify-center mx-auto mb-3">
                    <Inbox className="w-6 h-6 opacity-50" />
                  </div>
                  <p className="font-bold text-sm text-[var(--admin-text-main)]">Your inbox is empty</p>
                  <p className="text-[11px] mt-1 max-w-[220px] mx-auto">
                    {hasActiveFilters
                      ? "No messages match your current search or filter."
                      : "Student messages and note requests will arrive here."}
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="mt-3 px-3 py-1.5 rounded-lg bg-[var(--admin-accent)] text-white text-xs font-semibold cursor-pointer"
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              ) : (
                messages.map((m) => {
                  const isSelected = m.id === selectedMessageId;
                  const isNew = m.status === "new";
                  const isDone = m.status === "done";
                  const isRequest = m.type === "request";
                  const suspicious = hasSuspiciousMarkup(m);
                  const initials = getInitials(m.name, m.email);

                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setSelectedMessageId(m.id);
                        setMobileShowDetail(true);
                      }}
                      className={`w-full px-4 py-3 cursor-pointer transition-colors relative text-left flex items-start gap-3 ${
                        isSelected
                          ? "bg-orange-50/70 dark:bg-orange-950/25 border-l-3 border-l-[var(--admin-accent)]"
                          : "hover:bg-[var(--admin-bg-page)]/80 border-l-3 border-l-transparent"
                      }`}
                    >
                      {/* Unread dot + Avatar */}
                      <div className="flex items-center gap-2 shrink-0 mt-0.5">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            isNew ? "bg-[var(--admin-accent)]" : "bg-transparent"
                          }`}
                        />
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold tracking-tight ${
                            isRequest
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                              : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          }`}
                        >
                          {initials}
                        </div>
                      </div>

                      {/* Email Row Preview */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-xs truncate ${
                              isNew
                                ? "font-bold text-[var(--admin-text-main)]"
                                : "font-medium text-[var(--admin-text-main)]"
                            }`}
                          >
                            {m.name || "Anonymous Student"}
                          </span>
                          <span className="text-[10px] text-[var(--admin-text-subtle)] shrink-0">
                            {formatRelativeTime(m.createdAt)}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-[var(--admin-text-subtle)]">
                          <span className="truncate font-medium">
                            {isRequest ? "Note Request" : "Contact"}
                          </span>
                          {isDone && (
                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                              • Done
                            </span>
                          )}
                          {suspicious && (
                            <ShieldAlert className="w-3 h-3 text-rose-500 shrink-0" title="Escaped HTML input" />
                          )}
                        </div>

                        <p
                          className={`text-[11px] line-clamp-1 mt-1 ${
                            isNew
                              ? "text-[var(--admin-text-main)] font-medium"
                              : "text-[var(--admin-text-subtle)]"
                          }`}
                        >
                          {m.message}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Thread List Footer Pagination */}
            <div className="px-3.5 py-2 border-t border-[var(--admin-border-subtle)] bg-[var(--admin-bg-page)]/60 text-xs text-[var(--admin-text-subtle)] flex items-center justify-between gap-2 shrink-0">
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                aria-label="Messages per page"
                className="bg-[var(--admin-bg-surface)] border border-[var(--admin-border)] rounded-lg px-2 py-1 text-[11px] text-[var(--admin-text-main)] font-semibold cursor-pointer"
              >
                <option value={20}>20 / page</option>
                <option value={50}>50 / page</option>
                <option value={100}>100 / page</option>
              </select>

              <div className="inline-flex rounded-lg overflow-hidden border border-[var(--admin-border)]">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-2.5 py-1 bg-[var(--admin-bg-surface)] text-[var(--admin-text-main)] text-[11px] font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--admin-bg-subtle)] cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-2.5 py-1 border-l border-[var(--admin-border)] bg-[var(--admin-bg-surface)] text-[var(--admin-text-main)] text-[11px] font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--admin-bg-subtle)] cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Right Pane: Email Reading View */}
          <div
            className={`md:col-span-7 lg:col-span-6 flex flex-col bg-[var(--admin-bg-surface)] ${
              !mobileShowDetail ? "hidden md:flex" : "flex"
            }`}
          >
            {activeMessage ? (
              <div className="flex flex-col h-full">
                {/* Email Reading Toolbar */}
                <div className="px-5 py-3 border-b border-[var(--admin-border-subtle)] flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMobileShowDetail(false)}
                      className="md:hidden p-1.5 rounded-lg text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)] hover:bg-[var(--admin-bg-subtle)] cursor-pointer"
                      aria-label="Back to list"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>

                    <span className="text-xs font-bold text-[var(--admin-text-main)]">
                      {activeMessage.type === "request"
                        ? "Study Material Request"
                        : "General Contact"}
                    </span>

                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                        activeMessage.status === "done"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : activeMessage.status === "read"
                            ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            : "bg-orange-50 text-[var(--admin-accent)] dark:bg-orange-950/50"
                      }`}
                    >
                      {activeMessage.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div className="hidden sm:inline-flex items-center rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg-page)] overflow-hidden mr-1">
                      <button
                        type="button"
                        disabled={activeIndex <= 0}
                        onClick={() =>
                          activeIndex > 0 && setSelectedMessageId(messages[activeIndex - 1].id)
                        }
                        className="p-1.5 text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                        title="Previous message (k)"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={activeIndex < 0 || activeIndex >= messages.length - 1}
                        onClick={() =>
                          activeIndex < messages.length - 1 &&
                          setSelectedMessageId(messages[activeIndex + 1].id)
                        }
                        className="p-1.5 border-l border-[var(--admin-border)] text-[var(--admin-text-subtle)] hover:text-[var(--admin-text-main)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                        title="Next message (j)"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {activeMessage.status !== "done" ? (
                      <button
                        type="button"
                        disabled={updatingStatus}
                        onClick={() => handleSetStatus(activeMessage.id, "done")}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Done</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={updatingStatus}
                        onClick={() => handleSetStatus(activeMessage.id, "read")}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-bg-page)] text-[var(--admin-text-main)] text-xs font-semibold hover:bg-[var(--admin-bg-subtle)] transition-colors cursor-pointer disabled:opacity-60"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reopen</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setDeleteDialog({ open: true, message: activeMessage, loading: false })
                      }
                      className="p-1.5 rounded-xl text-[var(--admin-text-subtle)] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                      title="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Email Sender Header */}
                <div className="px-6 py-4 border-b border-[var(--admin-border-subtle)] flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        activeMessage.type === "request"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                          : "bg-orange-100 text-[var(--admin-accent)] dark:bg-orange-950/60"
                      }`}
                    >
                      {getInitials(activeMessage.name, activeMessage.email)}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-bold text-[var(--admin-text-main)] break-words">
                        {activeMessage.name || "Anonymous Student"}
                      </h2>
                      <div className="flex items-center gap-2 flex-wrap mt-0.5 text-xs text-[var(--admin-text-subtle)]">
                        <span className="font-mono">{activeMessage.email || "No email"}</span>
                        {activeMessage.email && (
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(activeMessage.email)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--admin-accent)] hover:underline cursor-pointer"
                          >
                            {copiedEmail ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-500" />
                                <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <span className="text-[11px] text-[var(--admin-text-subtle)] flex items-center gap-1.5 shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    {formatDateTime(activeMessage.createdAt)}
                  </span>
                </div>

                {/* Compact Security Strip if raw markup was submitted */}
                {hasSuspiciousMarkup(activeMessage) && (
                  <div className="mx-6 mt-4 px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 flex items-center gap-2 text-[11px] text-rose-700 dark:text-rose-300">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    <span>Raw HTML/script syntax detected — safely escaped as plain text.</span>
                  </div>
                )}

                {/* Email Body */}
                <div className="p-6 flex-1 overflow-y-auto flex flex-col justify-between gap-6">
                  <div className="text-sm text-[var(--admin-text-main)] leading-relaxed whitespace-pre-wrap break-words font-sans">
                    {activeMessage.message}
                  </div>

                  {/* Email Reply Action Bar */}
                  <div className="pt-4 border-t border-[var(--admin-border-subtle)] flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-[11px] text-[var(--admin-text-subtle)]">
                      Inquiry #{activeMessage.id} • Safe plain-text mode
                    </span>

                    {isSafeMailtoEmail(activeMessage.email) && (
                      <a
                        href={`mailto:${activeMessage.email.trim()}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--admin-accent)] hover:opacity-90 text-white text-xs font-semibold transition-opacity shadow-xs"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Reply via Email</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-[var(--admin-bg-page)] border border-[var(--admin-border-subtle)] flex items-center justify-center mb-3">
                  <Mail className="w-6 h-6 text-[var(--admin-text-subtle)] opacity-60" />
                </div>
                <p className="font-bold text-sm text-[var(--admin-text-main)]">
                  Select a message to read
                </p>
                <p className="text-xs text-[var(--admin-text-subtle)] mt-1 max-w-xs">
                  Choose any conversation from the inbox list to inspect details, reply, or mark it done.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { getAdminSettings, updateAdminSetting } from "@/lib/adminApi";
import {
  isSafeRelativeOrHttpsUrl as isValidLinkUrl,
  isSafeHttpsUrl,
} from "@/lib/adminValidation";
import Switch from "@/components/admin/ui/Switch";
import FormField from "@/components/admin/ui/FormField";
import Input from "@/components/admin/ui/Input";
import ErrorState from "@/components/admin/ui/ErrorState";
import { useToast } from "@/components/admin/Toast";
import {
  Megaphone,
  ToggleRight,
  Mail,
  ShieldCheck,
  ExternalLink,
  Save,
  Loader2,
  AlertTriangle,
  RotateCcw,
  Check,
  Globe,
  MessageCircle,
  Youtube,
  Instagram,
  Facebook,
  ChevronRight,
  Zap,
  Lock,
  Settings,
  Bell,
  Users,
  BarChart2,
} from "lucide-react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SETTINGS_TABS = [
  {
    id: "general",
    label: "General",
    icon: Megaphone,
    description: "Announcement banner & platform info",
    color: "text-amber-500",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
    borderColor: "border-amber-200 dark:border-amber-800",
  },
  {
    id: "features",
    label: "Forms & Features",
    icon: Zap,
    description: "Public forms & feature toggles",
    color: "text-purple-500",
    bgColor: "bg-purple-50 dark:bg-purple-950/30",
    borderColor: "border-purple-200 dark:border-purple-800",
  },
  {
    id: "contact",
    label: "Contact & Social",
    icon: Globe,
    description: "Helpdesk email & social links",
    color: "text-blue-500",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    borderColor: "border-blue-200 dark:border-blue-800",
  },
  {
    id: "account",
    label: "Account & Security",
    icon: Lock,
    description: "Credentials & admin sessions",
    color: "text-emerald-500",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
    borderColor: "border-emerald-200 dark:border-emerald-800",
  },
];

// ─── Reusable Setting Row ─────────────────────────────────────────────────────
function SettingRow({ icon: Icon, iconColor = "text-orange-500", iconBg = "bg-orange-50 dark:bg-orange-950/40", label, description, control }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-center gap-3 min-w-0">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{label}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{description}</p>
        </div>
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  );
}

// ─── Section Card ─────────────────────────────────────────────────────────────
function SectionCard({ title, description, icon: Icon, iconColor = "text-orange-500", iconBg = "bg-orange-50 dark:bg-orange-950/40", badge, children, action }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-5 py-4 bg-slate-50/60 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${iconBg}`}>
            <Icon className={`w-4 h-4 ${iconColor}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
              {badge && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                  {badge}
                </span>
              )}
            </div>
            {description && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{description}</p>
            )}
          </div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="px-5 py-5">{children}</div>
    </div>
  );
}

// ─── URL Input with prefix icon ───────────────────────────────────────────────
function UrlInputField({ id, label, value, onChange, placeholder, error, helperText, icon: Icon }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
        {Icon && <Icon className="w-3.5 h-3.5 text-slate-400" />}
        {label}
      </label>
      <input
        id={id}
        type="url"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-colors ${
          error
            ? "border-rose-400 focus:ring-rose-400"
            : "border-slate-200 dark:border-slate-700 focus:ring-[#12264F] dark:focus:ring-[#F5B82E]"
        }`}
      />
      {error && <p className="text-[11px] text-rose-500 font-medium">{error}</p>}
      {helperText && !error && <p className="text-[11px] text-slate-400">{helperText}</p>}
    </div>
  );
}

export default function AdminSettingsClient() {
  const toast = useToast();
  const [activeTab, setActiveTab] = useState("general");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [initialSettings, setInitialSettings] = useState(null);

  const [announcementForm, setAnnouncementForm] = useState({ enabled: false, text: "", linkUrl: "" });
  const [announcementErrors, setAnnouncementErrors] = useState({});
  const [savingAnnouncement, setSavingAnnouncement] = useState(false);

  const [contactForm, setContactForm] = useState({
    email: "",
    secondaryEmail: "",
    telegramUrl: "",
    whatsappUrl: "",
    facebookUrl: "",
    instagramUrl: "",
    youtubeUrl: "",
  });
  const [contactErrors, setContactErrors] = useState({});
  const [savingContact, setSavingContact] = useState(false);

  const [featureFlagsForm, setFeatureFlagsForm] = useState({
    contactFormEnabled: true,
    requestFormEnabled: true,
    analyticsEnabled: true,
  });
  const [savingFlags, setSavingFlags] = useState(false);

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const res = await getAdminSettings();
    setLoading(false);
    if (res.error) { setLoadError(res.error); return; }
    const data = res.data || {};
    const ann = data.announcement || { enabled: false, text: "", linkUrl: "" };
    const con = data.contact || {};
    const flags = data.featureFlags || { contactFormEnabled: true, requestFormEnabled: true, analyticsEnabled: true };
    setInitialSettings({ announcement: { ...ann }, contact: { ...con }, featureFlags: { ...flags } });
    setAnnouncementForm({ enabled: Boolean(ann.enabled), text: ann.text || "", linkUrl: ann.linkUrl || "" });
    setContactForm({
      email: con.email || "", secondaryEmail: con.secondaryEmail || "", telegramUrl: con.telegramUrl || "", whatsappUrl: con.whatsappUrl || "",
      facebookUrl: con.facebookUrl || "", instagramUrl: con.instagramUrl || "", youtubeUrl: con.youtubeUrl || "",
    });
    setFeatureFlagsForm({
      contactFormEnabled: flags.contactFormEnabled !== false,
      requestFormEnabled: flags.requestFormEnabled !== false,
      analyticsEnabled: flags.analyticsEnabled !== false,
    });
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { fetchSettings(); }, [fetchSettings]);

  const isAnnouncementDirty = useMemo(() => {
    if (!initialSettings?.announcement) return false;
    const init = initialSettings.announcement;
    return (
      Boolean(announcementForm.enabled) !== Boolean(init.enabled) ||
      announcementForm.text.trim() !== (init.text || "").trim() ||
      announcementForm.linkUrl.trim() !== (init.linkUrl || "").trim()
    );
  }, [announcementForm, initialSettings]);

  const isContactDirty = useMemo(() => {
    if (!initialSettings?.contact) return false;
    const init = initialSettings.contact;
    return Object.keys(contactForm).some((k) => (contactForm[k] || "").trim() !== (init[k] || "").trim());
  }, [contactForm, initialSettings]);

  const isFlagsDirty = useMemo(() => {
    if (!initialSettings?.featureFlags) return false;
    const init = initialSettings.featureFlags;
    return Object.keys(featureFlagsForm).some((k) => Boolean(featureFlagsForm[k]) !== Boolean(init[k]));
  }, [featureFlagsForm, initialSettings]);

  const hasUnsavedChanges = isAnnouncementDirty || isContactDirty || isFlagsDirty;
  const savingCurrent = savingAnnouncement || savingContact || savingFlags;

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) { e.preventDefault(); e.returnValue = ""; }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const handleSaveAnnouncement = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    if (savingAnnouncement) return;
    const errors = {};
    const textTrimmed = announcementForm.text.trim();
    if (announcementForm.enabled && !textTrimmed) errors.text = "Announcement text is required when enabled.";
    else if (textTrimmed.length > 160) errors.text = "Text must be 160 characters or fewer.";
    if (announcementForm.linkUrl && !isValidLinkUrl(announcementForm.linkUrl)) errors.linkUrl = "Link must be an internal path (/) or https:// URL.";
    if (Object.keys(errors).length > 0) { setAnnouncementErrors(errors); toast.error("Please fix the highlighted errors."); return false; }
    setAnnouncementErrors({});
    setSavingAnnouncement(true);
    const payload = { enabled: Boolean(announcementForm.enabled), text: textTrimmed, linkUrl: announcementForm.linkUrl.trim() || null };
    const res = await updateAdminSetting("announcement", payload);
    setSavingAnnouncement(false);
    if (res.error) { if (res.fields) setAnnouncementErrors(res.fields); toast.error(res.error); return false; }
    toast.success("Announcement banner saved.");
    setInitialSettings((prev) => ({ ...prev, announcement: { ...payload } }));
    return true;
  };

  const handleSaveContact = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    if (savingContact) return;
    const errors = {};
    const emailTrimmed = contactForm.email.trim();
    if (emailTrimmed && !EMAIL_REGEX.test(emailTrimmed)) errors.email = "Please enter a valid email address.";
    const secondaryEmailTrimmed = (contactForm.secondaryEmail || "").trim();
    if (secondaryEmailTrimmed && !EMAIL_REGEX.test(secondaryEmailTrimmed)) errors.secondaryEmail = "Please enter a valid email address.";
    for (const key of ["telegramUrl", "whatsappUrl", "facebookUrl", "instagramUrl", "youtubeUrl"]) {
      if (contactForm[key] && !isSafeHttpsUrl(contactForm[key])) errors[key] = "Must be a valid https:// URL.";
    }
    if (Object.keys(errors).length > 0) { setContactErrors(errors); toast.error("Please fix the highlighted errors."); return false; }
    setContactErrors({});
    setSavingContact(true);
    const payload = {
      email: emailTrimmed || null,
      secondaryEmail: secondaryEmailTrimmed || null,
      telegramUrl: contactForm.telegramUrl.trim() || null,
      whatsappUrl: contactForm.whatsappUrl.trim() || null,
      facebookUrl: contactForm.facebookUrl.trim() || null,
      instagramUrl: contactForm.instagramUrl.trim() || null,
      youtubeUrl: contactForm.youtubeUrl.trim() || null,
    };
    const res = await updateAdminSetting("contact", payload);
    setSavingContact(false);
    if (res.error) { if (res.fields) setContactErrors(res.fields); toast.error(res.error); return false; }
    toast.success("Contact & social links updated.");
    setInitialSettings((prev) => ({ ...prev, contact: { ...payload } }));
    return true;
  };

  const handleSaveFlags = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    if (savingFlags) return;
    setSavingFlags(true);
    const payload = {
      contactFormEnabled: Boolean(featureFlagsForm.contactFormEnabled),
      requestFormEnabled: Boolean(featureFlagsForm.requestFormEnabled),
      analyticsEnabled: Boolean(featureFlagsForm.analyticsEnabled),
    };
    const res = await updateAdminSetting("featureFlags", payload);
    setSavingFlags(false);
    if (res.error) { toast.error(res.error); return false; }
    toast.success("Feature flags updated.");
    setInitialSettings((prev) => ({ ...prev, featureFlags: { ...payload } }));
    return true;
  };

  const handleDiscard = () => {
    if (!initialSettings) return;
    if (activeTab === "general" && initialSettings.announcement) {
      setAnnouncementForm({ enabled: Boolean(initialSettings.announcement.enabled), text: initialSettings.announcement.text || "", linkUrl: initialSettings.announcement.linkUrl || "" });
      setAnnouncementErrors({});
    } else if (activeTab === "features" && initialSettings.featureFlags) {
      setFeatureFlagsForm({ ...initialSettings.featureFlags });
    } else if (activeTab === "contact" && initialSettings.contact) {
      setContactForm({ ...initialSettings.contact });
      setContactErrors({});
    }
    toast.info("Changes discarded.");
  };

  const handleSaveActiveTab = async () => {
    if (activeTab === "general") await handleSaveAnnouncement();
    else if (activeTab === "features") await handleSaveFlags();
    else if (activeTab === "contact") await handleSaveContact();
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-orange-500" />
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-slate-900 dark:text-white">Loading settings</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Fetching platform configuration...</p>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
        <ErrorState title="Could not load settings" message={loadError} onRetry={fetchSettings} />
      </div>
    );
  }

  const activeTabConfig = SETTINGS_TABS.find((t) => t.id === activeTab);

  return (
    <div className="max-w-5xl mx-auto pb-24">
      {/* ─── Instagram-Style Two-Column Settings Shell ───────────────────── */}
      <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] shadow-[var(--admin-shadow-sm)] overflow-hidden flex flex-col lg:flex-row min-h-[620px]">
        {/* ── Left Settings Menu Rail ─── */}
        <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-[var(--admin-border-subtle)] bg-[var(--admin-bg-page)]/40 p-4 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="px-2 pt-1">
              <h1 className="text-lg font-bold text-[var(--admin-text-main)] tracking-tight">
                Settings
              </h1>
              <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">
                Configure your platform
              </p>
            </div>

            <nav aria-label="Settings navigation" className="space-y-1">
              {SETTINGS_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                let isTabDirty = false;
                if (tab.id === "general") isTabDirty = isAnnouncementDirty;
                if (tab.id === "features") isTabDirty = isFlagsDirty;
                if (tab.id === "contact") isTabDirty = isContactDirty;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[var(--admin-bg-surface)] text-[var(--admin-text-main)] font-semibold shadow-2xs border border-[var(--admin-border)]"
                        : "text-[var(--admin-text-subtle)] hover:bg-[var(--admin-bg-surface)]/70 hover:text-[var(--admin-text-main)] border border-transparent"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-[var(--admin-accent)]" : "text-[var(--admin-text-subtle)]"
                        }`}
                      />
                      <span className="text-xs sm:text-[13px] truncate">{tab.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      {isTabDirty && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--admin-accent)]" title="Unsaved changes" />
                      )}
                      <ChevronRight
                        className={`w-3.5 h-3.5 ${
                          isActive ? "text-[var(--admin-text-main)]" : "text-[var(--admin-text-subtle)]/50"
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Account Center Shortcut (Instagram-style bottom card) */}
          <Link
            href="/admin/account"
            className="p-3 rounded-xl border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-surface)] hover:border-[var(--admin-border)] transition-colors flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="text-xs font-bold text-[var(--admin-text-main)] truncate">
                Account Center
              </p>
              <p className="text-[11px] text-[var(--admin-text-subtle)] truncate">
                Theme, 2FA & sessions
              </p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-[var(--admin-text-subtle)] shrink-0" />
          </Link>
        </aside>

        {/* ── Right Content Pane ─── */}
        <div className="flex-1 p-5 sm:p-8">
          <div className="max-w-2xl space-y-6">
            {/* Clean Section Title */}
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[var(--admin-text-main)]">
                  {activeTabConfig?.label}
                </h2>
                <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">
                  {activeTabConfig?.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/50 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Live
              </span>
            </div>

            {/* ═══════════════════════════════════════════════════════════ */}
            {/* TAB: GENERAL                                                 */}
            {/* ═══════════════════════════════════════════════════════════ */}
            {activeTab === "general" && (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveAnnouncement}
                  className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] divide-y divide-[var(--admin-border-subtle)]"
                >
                  {/* Toggle Row */}
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[var(--admin-text-main)]">
                        Announcement Banner
                      </p>
                      <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">
                        Show a top alert strip across the public site for exam updates & notices.
                      </p>
                    </div>
                    <Switch
                      id="announcement-enabled"
                      checked={announcementForm.enabled}
                      onChange={(val) => setAnnouncementForm((prev) => ({ ...prev, enabled: val }))}
                      aria-label="Enable announcement banner"
                    />
                  </div>

                  {/* Preview + Inputs */}
                  <div className="p-4 sm:p-5 space-y-4">
                    <div className="rounded-xl bg-[var(--admin-bg-page)] p-3 border border-[var(--admin-border-subtle)]">
                      {announcementForm.enabled ? (
                        <div className="bg-[#F5B82E] text-[#12264F] h-9 rounded-lg px-3 flex items-center justify-center text-xs font-bold gap-2 select-none">
                          <Megaphone className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">
                            {announcementForm.text.trim() || "Your announcement will appear here..."}
                          </span>
                        </div>
                      ) : (
                        <div className="h-9 flex items-center justify-center gap-2 text-xs text-[var(--admin-text-subtle)] select-none">
                          <Bell className="w-3.5 h-3.5" />
                          <span>Banner is turned off</span>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        label="Banner Message"
                        htmlFor="announcement-text"
                        error={announcementErrors.text}
                        required={announcementForm.enabled}
                        helperText={`${announcementForm.text.length}/160 characters`}
                      >
                        <Input
                          id="announcement-text"
                          value={announcementForm.text}
                          maxLength={160}
                          onChange={(e) => setAnnouncementForm((prev) => ({ ...prev, text: e.target.value }))}
                          placeholder="e.g., TU 2024 Exam Papers now uploaded!"
                        />
                      </FormField>

                      <FormField
                        label="Destination Link (Optional)"
                        htmlFor="announcement-url"
                        error={announcementErrors.linkUrl}
                        helperText="/resources/past-questions or https://..."
                      >
                        <Input
                          id="announcement-url"
                          value={announcementForm.linkUrl}
                          onChange={(e) => setAnnouncementForm((prev) => ({ ...prev, linkUrl: e.target.value }))}
                          placeholder="/resources/past-questions"
                        />
                      </FormField>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        disabled={savingAnnouncement || !isAnnouncementDirty}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--admin-accent)] hover:opacity-90 text-white text-xs font-semibold transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {savingAnnouncement ? (
                          <><Loader2 className="w-3.5 h-3.5 animate-spin" /><span>Saving...</span></>
                        ) : (
                          <><Save className="w-3.5 h-3.5" /><span>Save Banner</span></>
                        )}
                      </button>
                    </div>
                  </div>
                </form>

                {/* Platform Environment List */}
                <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] divide-y divide-[var(--admin-border-subtle)]">
                  <div className="px-4 py-3.5 sm:px-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--admin-text-subtle)]">
                      Platform Info
                    </p>
                  </div>
                  {[
                    { label: "Platform Name", value: "BBA Easy Notes" },
                    { label: "Timezone", value: "Asia/Kathmandu (NPT)" },
                    { label: "Curricula", value: "TU, PU, PoU, KU" },
                  ].map((row) => (
                    <div key={row.label} className="px-4 py-3 sm:px-5 flex items-center justify-between text-xs">
                      <span className="text-[var(--admin-text-subtle)]">{row.label}</span>
                      <span className="font-semibold text-[var(--admin-text-main)]">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ═══════════════════════════════════════════════════════════ */}
            {/* TAB: FEATURES                                                */}
            {/* ═══════════════════════════════════════════════════════════ */}
            {activeTab === "features" && (
              <form
                onSubmit={handleSaveFlags}
                className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] divide-y divide-[var(--admin-border-subtle)]"
              >
                {[
                  {
                    id: "toggle-contact-form",
                    title: "Public Contact & Feedback Form",
                    desc: "Show the message modal in the footer for student questions.",
                    checked: featureFlagsForm.contactFormEnabled,
                    onChange: (val) => setFeatureFlagsForm((prev) => ({ ...prev, contactFormEnabled: val })),
                  },
                  {
                    id: "toggle-request-form",
                    title: "Student Note & Material Requests",
                    desc: "Allow students to request missing notes or suggest study resources.",
                    checked: featureFlagsForm.requestFormEnabled,
                    onChange: (val) => setFeatureFlagsForm((prev) => ({ ...prev, requestFormEnabled: val })),
                  },
                  {
                    id: "toggle-analytics",
                    title: "Cookie-Free Analytics Collection",
                    desc: "Record anonymous page views, searches, and resource clicks.",
                    checked: featureFlagsForm.analyticsEnabled,
                    onChange: (val) => setFeatureFlagsForm((prev) => ({ ...prev, analyticsEnabled: val })),
                  },
                ].map((item) => (
                  <div key={item.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--admin-text-main)]">{item.title}</p>
                      <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">{item.desc}</p>
                    </div>
                    <Switch
                      id={item.id}
                      checked={item.checked}
                      onChange={item.onChange}
                      aria-label={item.title}
                    />
                  </div>
                ))}

                <div className="p-4 sm:p-5 flex justify-end bg-[var(--admin-bg-page)]/40">
                  <button
                    type="submit"
                    disabled={savingFlags || !isFlagsDirty}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--admin-accent)] hover:opacity-90 text-white text-xs font-semibold transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {savingFlags ? (
                      <><Loader2 className="w-3.5 h-3.5 animate-spin" /><span>Saving...</span></>
                    ) : (
                      <><Save className="w-3.5 h-3.5" /><span>Save Preferences</span></>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* ═══════════════════════════════════════════════════════════ */}
            {/* TAB: CONTACT & SOCIAL                                        */}
            {/* ═══════════════════════════════════════════════════════════ */}
            {activeTab === "contact" && (
              <form
                onSubmit={handleSaveContact}
                className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] divide-y divide-[var(--admin-border-subtle)]"
              >
                <div className="p-4 sm:p-5 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--admin-text-subtle)]">
                    Support Emails
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      label="Primary Support Email"
                      htmlFor="contact-email"
                      error={contactErrors.email}
                    >
                      <Input
                        id="contact-email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="contact.us@bbaeasynotes.com"
                      />
                    </FormField>

                    <FormField
                      label="Backup Email"
                      htmlFor="contact-secondary-email"
                      error={contactErrors.secondaryEmail}
                    >
                      <Input
                        id="contact-secondary-email"
                        type="email"
                        value={contactForm.secondaryEmail}
                        onChange={(e) => setContactForm((prev) => ({ ...prev, secondaryEmail: e.target.value }))}
                        placeholder="bbaeasynotess@gmail.com"
                      />
                    </FormField>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--admin-text-subtle)]">
                    Community & Social Links
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <UrlInputField
                      id="contact-telegram"
                      label="Telegram"
                      value={contactForm.telegramUrl}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, telegramUrl: e.target.value }))}
                      placeholder="https://t.me/bbaeasynotes"
                      error={contactErrors.telegramUrl}
                    />
                    <UrlInputField
                      id="contact-whatsapp"
                      label="WhatsApp"
                      value={contactForm.whatsappUrl}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, whatsappUrl: e.target.value }))}
                      placeholder="https://chat.whatsapp.com/..."
                      error={contactErrors.whatsappUrl}
                    />
                    <UrlInputField
                      id="contact-facebook"
                      label="Facebook"
                      value={contactForm.facebookUrl}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, facebookUrl: e.target.value }))}
                      placeholder="https://facebook.com/bbaeasynotes"
                      error={contactErrors.facebookUrl}
                    />
                    <UrlInputField
                      id="contact-instagram"
                      label="Instagram"
                      value={contactForm.instagramUrl}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, instagramUrl: e.target.value }))}
                      placeholder="https://instagram.com/bbaeasynotes"
                      error={contactErrors.instagramUrl}
                    />
                    <UrlInputField
                      id="contact-youtube"
                      label="YouTube"
                      value={contactForm.youtubeUrl}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, youtubeUrl: e.target.value }))}
                      placeholder="https://youtube.com/@bbaeasynotes"
                      error={contactErrors.youtubeUrl}
                    />
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex justify-end bg-[var(--admin-bg-page)]/40">
                  <button
                    type="submit"
                    disabled={savingContact || !isContactDirty}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--admin-accent)] hover:opacity-90 text-white text-xs font-semibold transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {savingContact ? (
                      <><Loader2 className="w-3.5 h-3.5 animate-spin" /><span>Saving...</span></>
                    ) : (
                      <><Save className="w-3.5 h-3.5" /><span>Save Links</span></>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* ═══════════════════════════════════════════════════════════ */}
            {/* TAB: ACCOUNT & SECURITY                                      */}
            {/* ═══════════════════════════════════════════════════════════ */}
            {activeTab === "account" && (
              <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] divide-y divide-[var(--admin-border-subtle)]">
                <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[var(--admin-text-main)]">
                      Two-Tier Email Verification
                    </p>
                    <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">
                      Every sign-in requires sequential Step 1 & Step 2 verification codes.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                    Active
                  </span>
                </div>

                {[
                  { label: "Sign-in Method", value: "Passwordless Email + 2FA OTP" },
                  { label: "Session Cookie", value: "HTTP-only Browser Session" },
                ].map((row) => (
                  <div key={row.label} className="px-4 py-3 sm:px-5 flex items-center justify-between text-xs">
                    <span className="text-[var(--admin-text-subtle)]">{row.label}</span>
                    <span className="font-semibold text-[var(--admin-text-main)]">{row.value}</span>
                  </div>
                ))}

                <div className="p-4 sm:p-5 flex items-center justify-between gap-3 bg-[var(--admin-bg-page)]/40">
                  <span className="text-xs text-[var(--admin-text-subtle)]">
                    Manage theme or log out all devices
                  </span>
                  <Link
                    href="/admin/account"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--admin-accent)] hover:opacity-90 text-white text-xs font-semibold transition-opacity whitespace-nowrap"
                  >
                    <span>Open Account Center</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ─── Sticky Unsaved Changes Bar ──────────────────────────────────── */}
      {hasUnsavedChanges && (
        <div className="fixed bottom-6 inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[460px] z-50 bg-[var(--admin-bg-surface)] rounded-2xl shadow-2xl border border-[var(--admin-border)] p-3.5 flex items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[var(--admin-accent)] shrink-0 animate-pulse" />
            <span className="text-xs font-semibold text-[var(--admin-text-main)] truncate">
              Unsaved changes in {activeTabConfig?.label}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDiscard}
              disabled={savingCurrent}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--admin-border)] text-xs font-semibold text-[var(--admin-text-main)] hover:bg-[var(--admin-bg-page)] transition-colors cursor-pointer disabled:opacity-50"
            >
              <span>Discard</span>
            </button>
            <button
              type="button"
              onClick={handleSaveActiveTab}
              disabled={savingCurrent}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--admin-accent)] text-white hover:opacity-90 text-xs font-semibold shadow-xs transition-opacity cursor-pointer disabled:opacity-50"
            >
              {savingCurrent ? (
                <><Loader2 className="w-3.5 h-3.5 animate-spin" /><span>Saving...</span></>
              ) : (
                <><Save className="w-3.5 h-3.5" /><span>Save</span></>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

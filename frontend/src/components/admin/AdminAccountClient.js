"use client";

import { useState } from "react";
import { adminLogoutAll } from "@/lib/adminApi";
import { useAdminTheme } from "@/components/admin/ThemeContext";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import { useToast } from "@/components/admin/Toast";
import {
  ShieldCheck,
  MailCheck,
  LogOut,
  Sun,
  Moon,
  Laptop,
  Check,
  Lock,
} from "lucide-react";

export default function AdminAccountClient({ admin }) {
  const toast = useToast();
  const { theme, setTheme } = useAdminTheme();

  // Global logout confirmation dialog
  const [logoutAllDialog, setLogoutAllDialog] = useState({
    open: false,
    loading: false,
  });

  const handleConfirmLogoutAll = async () => {
    setLogoutAllDialog((prev) => ({ ...prev, loading: true }));
    const res = await adminLogoutAll();

    if (res.error) {
      toast.error(res.error);
      setLogoutAllDialog({ open: false, loading: false });
      return;
    }

    if (typeof window !== "undefined") {
      sessionStorage.removeItem("admin_tab_session");
    }
    toast.info("Logged out of all active devices and sessions.");
    window.location.assign("/admin/login");
  };

  return (
    <div className="max-w-5xl space-y-6">
      {/* Logout All Confirm Dialog */}
      <ConfirmDialog
        open={logoutAllDialog.open}
        title="Log out of all devices?"
        message="This will immediately invalidate all active admin sessions across all computers, browsers, and mobile devices. You will be redirected to sign in again."
        confirmText="Log Out Everywhere"
        danger
        loading={logoutAllDialog.loading}
        onConfirm={handleConfirmLogoutAll}
        onCancel={() => setLogoutAllDialog({ open: false, loading: false })}
      />

      {/* Page Header */}
      <div className="pb-2 border-b border-[var(--admin-border-subtle)]">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--admin-text-main)] tracking-tight flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-[var(--admin-accent)]" />
          <span>Account & Security</span>
        </h1>
        <p className="text-xs sm:text-sm text-[var(--admin-text-subtle)] mt-1">
          Manage your two-tier authentication status, session tokens, and admin interface appearance.
        </p>
      </div>

      {/* 1. Account Identity Summary Card */}
      <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-surface)] p-5 sm:p-6 shadow-[var(--admin-shadow-sm)]">
        <h2 className="text-sm font-bold text-[var(--admin-text-main)] mb-3">
          Administrator Profile
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <span className="text-[11px] font-bold text-[var(--admin-text-subtle)] uppercase">
              Full Name
            </span>
            <p className="font-bold text-[var(--admin-text-main)] mt-0.5">
              {admin?.name || "Administrator"}
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-[var(--admin-text-subtle)] uppercase">
              Email Address
            </span>
            <p className="font-bold text-[var(--admin-text-main)] mt-0.5 font-mono">
              {admin?.email || "bbaeasynotess@gmail.com"}
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-[var(--admin-text-subtle)] uppercase">
              Role & Permissions
            </span>
            <p className="font-bold text-[var(--admin-text-main)] mt-0.5 capitalize">
              {admin?.role || "Super Admin"}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Appearance & Theme Selection Card */}
      <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-surface)] p-5 sm:p-6 shadow-[var(--admin-shadow-sm)] space-y-4">
        <div>
          <h2 className="text-sm font-bold text-[var(--admin-text-main)]">
            Interface Appearance
          </h2>
          <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">
            Choose your preferred dashboard color scheme or match your operating system.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              id: "light",
              title: "Light Mode",
              desc: "Clean high-contrast theme",
              icon: Sun,
            },
            {
              id: "dark",
              title: "Dark Mode",
              desc: "Low-light slate surface",
              icon: Moon,
            },
            {
              id: "system",
              title: "System Preference",
              desc: "Syncs with your device",
              icon: Laptop,
            },
          ].map((option) => {
            const isSelected = theme === option.id;
            const Icon = option.icon;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setTheme(option.id)}
                className={`p-4 rounded-[var(--admin-radius-input)] border text-left flex items-start justify-between gap-3 transition-all cursor-pointer ${
                  isSelected
                    ? "border-[var(--admin-accent)] bg-[var(--admin-bg-subtle)] ring-1 ring-[var(--admin-accent)] shadow-xs"
                    : "border-[var(--admin-border-subtle)] hover:bg-[var(--admin-bg-page)]"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-[var(--admin-text-main)]" />
                    <span className="text-xs font-bold text-[var(--admin-text-main)]">
                      {option.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--admin-text-subtle)]">
                    {option.desc}
                  </p>
                </div>

                {isSelected && (
                  <span className="w-5 h-5 rounded-full bg-[var(--admin-accent)] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Two-Tier Passwordless Authentication Card */}
      <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-surface)] p-5 sm:p-6 shadow-[var(--admin-shadow-sm)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[var(--admin-text-main)] flex items-center gap-2">
              <MailCheck className="w-4 h-4 text-[var(--admin-accent)]" />
              <span>Two-Tier Passwordless Authentication</span>
            </h2>
            <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5">
              Admin sign-in is protected by sequential 6-digit email verification without static passwords.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 self-start">
            <Lock className="w-3 h-3" />
            <span>Active Protection</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-[var(--admin-radius-input)] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-page)] space-y-1">
            <p className="font-bold text-[var(--admin-text-main)]">Step 1 • Account Inbox Code</p>
            <p className="text-[11px] text-[var(--admin-text-subtle)] leading-relaxed">
              A 10-minute OTP code is dispatched directly to your registered admin email before access begins.
            </p>
          </div>
          <div className="p-3.5 rounded-[var(--admin-radius-input)] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-page)] space-y-1">
            <p className="font-bold text-[var(--admin-text-main)]">Step 2 • Master Authorization</p>
            <p className="text-[11px] text-[var(--admin-text-subtle)] leading-relaxed">
              A secondary master security code verifies every sign-in and issues a browser-session HTTP-only cookie.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Session Security & Logout Everywhere */}
      <div className="rounded-[var(--admin-radius-card)] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-surface)] p-5 sm:p-6 shadow-[var(--admin-shadow-sm)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-[var(--admin-text-main)] flex items-center gap-2">
            <LogOut className="w-4 h-4 text-rose-500" />
            <span>Active Session Controls</span>
          </h2>
          <p className="text-xs text-[var(--admin-text-subtle)] mt-0.5 max-w-lg leading-relaxed">
            If you suspect unauthorized access or logged in on a shared device, invalidate all active tokens across all machines.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setLogoutAllDialog({ open: true, loading: false })}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--admin-radius-input)] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 transition-colors shrink-0 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Log Out of All Devices</span>
        </button>
      </div>
    </div>
  );
}

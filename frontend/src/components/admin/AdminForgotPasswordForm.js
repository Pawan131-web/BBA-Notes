"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Mail,
  Loader2,
  KeyRound,
  ShieldCheck,
  ArrowLeft,
  RotateCw,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  ShieldAlert,
} from "lucide-react";
import {
  adminForgotPassword,
  adminResetVerifyStep1,
  adminResetVerifyStep2,
  adminResetPassword,
  adminResetResend,
} from "@/lib/adminApi";

// flow: 'email' → 'step1' → 'step2' → 'newpassword' → 'done'
export default function AdminForgotPasswordForm() {
  const [flow, setFlow] = useState("email");

  // Email entry
  const [email, setEmail] = useState("");

  // Verification
  const [resetToken, setResetToken] = useState("");
  const [targetEmail, setTargetEmail] = useState("");
  const [otpStep, setOtpStep] = useState(1);
  const [otpCode, setOtpCode] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resending, setResending] = useState(false);

  // New password
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Status
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");

  const otpInputRef = useRef(null);

  // Resend countdown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setInterval(() => setResendCooldown((p) => (p > 0 ? p - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [resendCooldown]);

  // Focus OTP input when entering verification steps
  useEffect(() => {
    if ((flow === "step1" || flow === "step2") && otpInputRef.current) {
      setTimeout(() => otpInputRef.current?.focus(), 150);
    }
  }, [flow]);

  // ── Step 0: Submit email ──────────────────────────────────────────────────
  const handleEmailSubmit = async (e) => {
    e?.preventDefault?.();
    if (submitting) return;
    const trimmed = email.trim();
    if (!trimmed) {
      setErrorMessage("Please enter your administrator email address.");
      return;
    }
    setSubmitting(true);
    setErrorMessage("");
    setInfoMessage("");

    const res = await adminForgotPassword({ email: trimmed });

    if (res.error || !res.data) {
      setErrorMessage(res.error || "Failed to initiate password reset. Please try again.");
      setSubmitting(false);
      return;
    }

    setResetToken(res.data.resetToken || "");
    setTargetEmail(res.data.targetEmail || trimmed);
    setOtpStep(1);
    setOtpCode("");
    setResendCooldown(60);
    setInfoMessage(res.data.message || `Step 1 code sent to ${res.data.targetEmail}.`);
    setFlow("step1");
    setSubmitting(false);
  };

  // ── Step 1: Verify first code ─────────────────────────────────────────────
  const handleStep1Submit = async (e) => {
    e?.preventDefault?.();
    if (submitting) return;
    const clean = otpCode.replace(/\D/g, "");
    if (clean.length !== 6) {
      setErrorMessage("Please enter the complete 6-digit code.");
      return;
    }
    setSubmitting(true);
    setErrorMessage("");

    const res = await adminResetVerifyStep1({ resetToken, code: clean });

    if (res.error || !res.data) {
      setErrorMessage(res.error || "Invalid or expired code. Please try again.");
      setSubmitting(false);
      return;
    }

    setTargetEmail(res.data.targetEmail || "");
    setOtpStep(2);
    setOtpCode("");
    setResendCooldown(60);
    setInfoMessage(res.data.message || `Step 2 master code sent to ${res.data.targetEmail}.`);
    setFlow("step2");
    setSubmitting(false);
  };

  // ── Step 2: Verify master code ────────────────────────────────────────────
  const handleStep2Submit = async (e) => {
    e?.preventDefault?.();
    if (submitting) return;
    const clean = otpCode.replace(/\D/g, "");
    if (clean.length !== 6) {
      setErrorMessage("Please enter the complete 6-digit master code.");
      return;
    }
    setSubmitting(true);
    setErrorMessage("");

    const res = await adminResetVerifyStep2({ resetToken, code: clean });

    if (res.error || !res.data) {
      setErrorMessage(res.error || "Invalid or expired master code. Please try again.");
      setSubmitting(false);
      return;
    }

    setInfoMessage("Both steps verified! Now set your new password.");
    setFlow("newpassword");
    setSubmitting(false);
  };

  // ── Step 3: Set new password ──────────────────────────────────────────────
  const handlePasswordSubmit = async (e) => {
    e?.preventDefault?.();
    if (submitting) return;

    if (newPassword.length < 10) {
      setErrorMessage("Password must be at least 10 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    const res = await adminResetPassword({ resetToken, newPassword });

    if (res.error || !res.data) {
      setErrorMessage(res.error || "Failed to reset password. Please try again.");
      setSubmitting(false);
      return;
    }

    setFlow("done");
    setSubmitting(false);
  };

  // ── Resend current step code ──────────────────────────────────────────────
  const handleResend = async () => {
    if (resending || resendCooldown > 0) return;
    setResending(true);
    setErrorMessage("");

    const res = await adminResetResend({ resetToken });
    setResending(false);

    if (res.error) {
      setErrorMessage(res.error || "Failed to resend code.");
      return;
    }

    setResendCooldown(60);
    setInfoMessage(res.data?.message || `A fresh code has been sent to ${targetEmail}.`);
  };

  // ── Restart flow ──────────────────────────────────────────────────────────
  const restart = () => {
    setFlow("email");
    setEmail("");
    setResetToken("");
    setOtpCode("");
    setOtpStep(1);
    setErrorMessage("");
    setInfoMessage("");
    setNewPassword("");
    setConfirmPassword("");
  };

  // ── Shared alert blocks ───────────────────────────────────────────────────
  const InfoAlert = () =>
    infoMessage ? (
      <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
        <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500 mt-0.5" />
        <span className="flex-1">{infoMessage}</span>
      </div>
    ) : null;

  const ErrorAlert = () =>
    errorMessage ? (
      <div role="alert" className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 p-3 text-xs font-semibold text-rose-800 dark:text-rose-200">
        <AlertCircle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
        <span className="flex-1">{errorMessage}</span>
      </div>
    ) : null;

  const BackToLogin = () => (
    <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
      <Link
        href="/admin/login?gate=bbaadmin"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-orange-600 dark:hover:text-amber-400 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Sign In</span>
      </Link>
    </div>
  );

  // ── Progress bar (shown during otp steps) ────────────────────────────────
  const ProgressBar = () => (
    <div className="flex items-center gap-2 mb-5">
      <div className={`flex-1 h-1.5 rounded-full transition-all ${flow !== "email" ? "bg-orange-500" : "bg-slate-200 dark:bg-slate-700"}`} />
      <div className={`flex-1 h-1.5 rounded-full transition-all ${flow === "step2" || flow === "newpassword" || flow === "done" ? "bg-orange-500" : "bg-slate-200 dark:bg-slate-700"}`} />
      <div className={`flex-1 h-1.5 rounded-full transition-all ${flow === "newpassword" || flow === "done" ? "bg-emerald-500" : "bg-slate-200 dark:bg-slate-700"}`} />
    </div>
  );

  // ════════════════════════════════════════════════════════════════════════════
  // RENDER FLOWS
  // ════════════════════════════════════════════════════════════════════════════

  if (flow === "done") {
    return (
      <div className="w-full">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Password Reset!</h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xs">
            Your admin password has been successfully updated. All existing sessions have been invalidated.
          </p>
        </div>
        <Link
          href="/admin/login?gate=bbaadmin"
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-orange-500/20"
        >
          Sign In with New Password →
        </Link>
        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-orange-600 dark:hover:text-amber-400 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to BBA Easy Notes website</span>
          </Link>
        </div>
      </div>
    );
  }

  if (flow === "newpassword") {
    return (
      <div className="w-full">
        <ProgressBar />
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Identity Verified • Set New Password</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">New Password</h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Both verification steps passed. Enter your new administrator password below.
          </p>
        </div>

        <InfoAlert />
        <ErrorAlert />

        <form onSubmit={handlePasswordSubmit} noValidate className="space-y-4">
          {/* New Password */}
          <div>
            <label htmlFor="new-password" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
              New Password<span className="text-rose-500 ml-0.5">*</span>
            </label>
            <div className="relative">
              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                disabled={submitting}
                value={newPassword}
                onChange={(e) => { setNewPassword(e.target.value); if (errorMessage) setErrorMessage(""); }}
                placeholder="Min. 10 characters"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 pl-10 pr-10 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 dark:focus:ring-orange-500 transition-all"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <button type="button" onClick={() => setShowPassword((p) => !p)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded cursor-pointer">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirm-password" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
              Confirm Password<span className="text-rose-500 ml-0.5">*</span>
            </label>
            <div className="relative">
              <input
                id="confirm-password"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                required
                disabled={submitting}
                value={confirmPassword}
                onChange={(e) => { setConfirmPassword(e.target.value); if (errorMessage) setErrorMessage(""); }}
                placeholder="Repeat your new password"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 pl-10 pr-10 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 dark:focus:ring-orange-500 transition-all"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <button type="button" onClick={() => setShowConfirm((p) => !p)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded cursor-pointer">
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting || newPassword.length < 10 || newPassword !== confirmPassword}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {submitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /><span>Saving…</span></>
              ) : (
                <span>Reset Password & Sign In →</span>
              )}
            </button>
          </div>
        </form>

        <BackToLogin />
      </div>
    );
  }

  if (flow === "step1" || flow === "step2") {
    const isStep1 = flow === "step1";
    const handleOtpSubmit = isStep1 ? handleStep1Submit : handleStep2Submit;

    return (
      <div className="w-full">
        <ProgressBar />

        <div className="mb-6">
          {isStep1 ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 text-xs font-bold text-orange-700 dark:text-orange-300 mb-3">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Step 1 of 2 • Primary Account Verification</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Step 2 of 2 • Master Security Authorization</span>
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {isStep1 ? "Enter Primary Code" : "Enter Master Code"}
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {isStep1 ? (
              <>We sent a 6-digit code to <strong className="text-slate-800 dark:text-slate-200">{targetEmail}</strong>.</>
            ) : (
              <>Step 1 verified! Enter the master security code sent to <strong className="text-slate-800 dark:text-slate-200">{targetEmail}</strong>.</>
            )}
          </p>
        </div>

        <InfoAlert />
        <ErrorAlert />

        <form onSubmit={handleOtpSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="reset-otp" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
              {isStep1 ? "Step 1 Verification Code" : "Step 2 Master Authorization Code"}
              <span className="text-rose-500 ml-0.5">*</span>
            </label>
            <input
              ref={otpInputRef}
              id="reset-otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              required
              disabled={submitting}
              value={otpCode}
              onChange={(e) => { setOtpCode(e.target.value.replace(/\D/g, "")); if (errorMessage) setErrorMessage(""); }}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleOtpSubmit(e); } }}
              placeholder="• • • • • •"
              className="w-full text-center text-2xl font-mono font-bold tracking-[0.4em] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 py-3.5 px-4 text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-600 dark:focus:ring-orange-500 transition-all shadow-inner"
            />
            <p className="mt-1.5 text-[11px] text-slate-400 text-center">Code expires in 15 minutes. Check your spam folder if not in inbox.</p>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting || otpCode.length !== 6}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {submitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /><span>Verifying…</span></>
              ) : isStep1 ? (
                <span>Verify Step 1 Code →</span>
              ) : (
                <span>Verify Master Code →</span>
              )}
            </button>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <button
              type="button"
              onClick={handleResend}
              disabled={resending || resendCooldown > 0}
              className="inline-flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-amber-400 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <RotateCw className={`w-3.5 h-3.5 ${resending ? "animate-spin" : ""}`} />
              <span>{resendCooldown > 0 ? `Resend in ${resendCooldown}s` : `Resend Step ${otpStep} Code`}</span>
            </button>
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Start Over</span>
            </button>
          </div>
        </form>

        <BackToLogin />
      </div>
    );
  }

  // ── Default: Email entry ───────────────────────────────────────────────────
  return (
    <div className="w-full">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs font-bold text-amber-700 dark:text-amber-300 mb-3">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Secure Password Reset</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Forgot Password?
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Enter your admin email. A 6-digit code will be sent to your account email first, then a second code to the master security email.
        </p>
      </div>

      <ErrorAlert />

      <form onSubmit={handleEmailSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="reset-email" className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
            Admin Email Address<span className="text-rose-500 ml-0.5">*</span>
          </label>
          <div className="relative">
            <input
              id="reset-email"
              type="email"
              autoComplete="email"
              required
              disabled={submitting}
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (errorMessage) setErrorMessage(""); }}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleEmailSubmit(); } }}
              placeholder="bbaeasynotess@gmail.com"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-600 dark:focus:ring-orange-500 transition-all"
            />
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting || !email.trim()}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {submitting ? (
              <><Loader2 className="w-4 h-4 animate-spin" /><span>Sending Code…</span></>
            ) : (
              <span>Send Verification Code →</span>
            )}
          </button>
        </div>
      </form>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-[11px] text-slate-400 dark:text-slate-500">
        Reset requires sequential two-tier email verification.
      </div>

      <BackToLogin />
    </div>
  );
}

import Image from "next/image";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import AdminForgotPasswordForm from "@/components/admin/AdminForgotPasswordForm";

export const metadata = {
  title: "Reset Password | BBA Easy Notes Admin",
  robots: { index: false, follow: false },
};

export default async function AdminForgotPasswordPage({ searchParams }) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const gateParam = params?.gate || params?.access || params?.key;
  const gateCookie = cookieStore.get("admin_gate")?.value;

  const isAuthorizedGate =
    gateParam === "bbaadmin" ||
    gateParam === "bbaeasy2026" ||
    gateCookie === "granted";

  if (!isAuthorizedGate) {
    notFound();
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-6 md:p-8 lg:p-10 bg-[#F4F5F8] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors">
      <div className="relative w-full max-w-5xl rounded-[32px] sm:rounded-[36px] bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col lg:flex-row transition-all">

        {/* Top-Left macOS dots + logo */}
        <div className="absolute top-5 left-6 sm:left-8 z-30 flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/60 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/60 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/60 inline-block" />
          </div>
          <div className="flex items-center pl-2 border-l border-slate-200 dark:border-slate-700">
            <Image
              src="/bbaeasynoteslogo.png"
              alt="BBA Easy Notes"
              width={76}
              height={26}
              className="h-4 sm:h-5 w-auto object-contain"
              priority
            />
          </div>
        </div>

        {/* Left: Form */}
        <div className="w-full lg:w-[48%] xl:w-[46%] pt-16 sm:pt-20 pb-8 px-6 sm:px-10 lg:px-12 flex flex-col justify-center shrink-0">
          <AdminForgotPasswordForm />
        </div>

        {/* Right: Visual panel */}
        <div className="w-full lg:w-[52%] xl:w-[54%] p-3 sm:p-4 lg:p-5 flex flex-col shrink-0 min-h-[420px] lg:min-h-[580px]">
          <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-slate-900 shadow-inner">
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/admin-signup-photo.jpg"
                alt="BBA Easy Notes Admin"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-black/15" />
            </div>

            {/* Scooped corners */}
            <svg className="absolute top-0 left-0 w-24 h-24 sm:w-28 sm:h-28 text-white dark:text-[#121826] fill-current pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 0,0 L 100,0 C 55,0 35,18 35,48 C 35,78 18,100 0,100 Z" />
            </svg>
            <svg className="absolute bottom-0 right-0 w-20 h-20 sm:w-24 sm:h-24 text-white dark:text-[#121826] fill-current pointer-events-none z-10 rotate-180" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 0,0 L 100,0 C 55,0 35,18 35,48 C 35,78 18,100 0,100 Z" />
            </svg>

            {/* Security card */}
            <div aria-hidden="true" className="absolute top-10 right-5 sm:top-12 sm:right-7 z-20 flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-white/15 dark:bg-white/10 backdrop-blur-md border border-white/25 shadow-lg">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-white leading-none">Secure Reset <span className="font-normal opacity-70">@2FA</span></p>
                <p className="text-[10px] text-white/70 mt-0.5 leading-none">Two-tier identity verification</p>
              </div>
            </div>

            {/* Bottom overlay */}
            <div className="absolute bottom-0 left-0 right-0 z-20 px-5 sm:px-7 pb-6 sm:pb-8 pt-20 bg-gradient-to-t from-slate-950/90 via-slate-900/50 to-transparent">
              <p className="text-white font-extrabold text-lg sm:text-xl leading-snug mb-4 drop-shadow">
                Password reset requires{" "}
                <em className="not-italic text-amber-400">dual email verification</em>{" "}
                for maximum security.
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="flex items-start gap-2.5 flex-1 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-2.5">
                  <span className="text-lg leading-none mt-0.5" aria-hidden="true">📧</span>
                  <p className="text-[11px] text-white/90 font-semibold leading-snug">Step 1 code sent to your account email first</p>
                </div>
                <div className="flex items-start gap-2.5 flex-1 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-2.5">
                  <span className="text-lg leading-none mt-0.5" aria-hidden="true">🔐</span>
                  <p className="text-[11px] text-white/90 font-semibold leading-snug">Step 2 master code to secondary security email</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

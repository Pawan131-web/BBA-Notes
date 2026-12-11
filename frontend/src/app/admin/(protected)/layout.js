import Link from "next/link";
import { requireAdminSession } from "@/lib/adminServer";
import AdminShell from "@/components/admin/AdminShell";


export default async function ProtectedAdminLayout({ children }) {
  const { user, error } = await requireAdminSession();

  if (error || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--admin-bg-page)] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-rose-200 dark:border-rose-900 bg-[var(--admin-bg-surface)] p-6 text-center shadow-sm">
          <h1 className="text-lg font-bold text-[var(--admin-text-main)]">
            Could not verify admin session
          </h1>
          <p className="mt-2 text-sm text-[var(--admin-text-subtle)]">
            {error || "The backend server could not be reached. Please try again."}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <Link
              href="/admin"
              className="px-4 py-2 rounded-lg bg-[var(--admin-primary)] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Retry
            </Link>
            <Link
              href="/admin/login"
              className="px-4 py-2 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg-surface)] text-sm font-semibold text-[var(--admin-text-main)] hover:bg-[var(--admin-bg-subtle)] transition-colors"
            >
              Go to login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <AdminShell admin={user}>{children}</AdminShell>;
}


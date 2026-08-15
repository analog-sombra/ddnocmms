"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useTransition } from "react";
import { adminLogoutAction } from "@/actions/admin-dashboard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const navItems = [
    { href: "/dashboard", label: "Overview" },
    { href: "/dashboard/user", label: "Users" },
    { href: "/dashboard/banner", label: "Banner Management" },
    { href: "/dashboard/official-updates", label: "Official Updates" },
    { href: "/dashboard/forms-notifications", label: "Forms & Notifications" },
    { href: "/dashboard/acts-forms", label: "Acts & Rules" },
    { href: "/dashboard/e-governance", label: "E-Governance" },
    { href: "/dashboard/photo-video-gallery", label: "Photo & Video Gallery" },
    { href: "/dashboard/cte-cca", label: "CTE/CCA Fee Calculator" },
    { href: "/dashboard/contact", label: "Office Contacts" },
    { href: "/dashboard/quick_action", label: "Quick Actions" },
  ];

  const isActive = (href: string) => pathname === href;

  const handleLogout = () => {
    startTransition(async () => {
      try {
        await adminLogoutAction();
      } finally {
        router.replace("/admin");
        router.refresh();
      }
    });
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 md:px-6">
        <aside className="hidden h-fit w-64 shrink-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sticky top-6 lg:block">
          <div className="rounded-xl bg-linear-to-r from-green-50 to-emerald-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
              Admin Panel
            </p>
            <h1 className="mt-2 text-lg font-bold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-xs text-slate-600">
              Control center for operations
            </p>
          </div>

          <nav className="mt-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block w-full rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  isActive(item.href)
                    ? "bg-green-50 text-green-700 hover:bg-green-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <hr className="my-4 border-slate-200" />

          <button
            type="button"
            onClick={handleLogout}
            disabled={isPending}
            className="w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Logging out..." : "Logout"}
          </button>
        </aside>

        <section className="min-w-0 flex-1">
          {children}
        </section>
      </div>
    </main>
  );
}

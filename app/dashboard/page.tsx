"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getAdminDashboardSummary,
  getAdminSessionAction,
} from "@/actions/admin-dashboard";

type DashboardSummary = Awaited<ReturnType<typeof getAdminDashboardSummary>>;

type AdminSession = {
  userId: number;
  name: string;
  mobileNumber: string;
  role: "SYSTEM" | "ADMIN" | "USER";
  loggedInAt: string;
};

export default function DashboardClient() {
  const router = useRouter();
  const [session, setSession] = useState<AdminSession | null>(null);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [sessionData, summaryData] = await Promise.all([
          getAdminSessionAction(),
          getAdminDashboardSummary(),
        ]);

        setSession(sessionData);
        setSummary(summaryData);
      } catch (e) {
        console.error("Error loading admin dashboard data.", e);
        router.replace("/admin");
      } finally {
        setLoading(false);
      }
    };

    void loadData();
  }, [router]);

  return (
    <div className="space-y-4">
      <header className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Welcome back
            </p>
            <p className="text-xl font-bold text-slate-900">
              {loading ? "Loading..." : (session?.name ?? "Guest")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-lg bg-slate-100 px-3 py-2 text-slate-700">
              Role: {session?.role ?? "-"}
            </span>
            <span className="rounded-lg bg-slate-100 px-3 py-2 text-slate-700">
              Mobile: {session?.mobileNumber ?? "-"}
            </span>
          </div>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Total Users
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {summary?.totalUsers ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Admin Users
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {summary?.totalAdmins ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Login Time
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-900">
            {session?.loggedInAt
              ? new Date(session.loggedInAt).toLocaleString()
              : "-"}
          </p>
        </div>
      </div>
    </div>
  );
}

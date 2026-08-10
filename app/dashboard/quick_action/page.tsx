"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import {
  adminLogoutAction,
  getAdminSessionAction,
} from "@/actions/admin-dashboard";

type AdminSession = {
  userId: number;
  name: string;
  mobileNumber: string;
  role: "SYSTEM" | "ADMIN" | "USER";
  loggedInAt: string;
};

export default function QuickActionPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [session, setSession] = useState<AdminSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const sessionData = await getAdminSessionAction();
        setSession(sessionData);
      } catch (e) {
        console.error("Error loading admin data.", e);
        router.replace("/admin");
      } finally {
        setLoading(false);
      }
    };

    void loadData();
  }, [router]);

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
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Quick Actions
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Common navigation shortcuts for admin tasks.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link
                href="/"
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-green-400 hover:bg-green-50 hover:text-green-700"
              >
                Go to Home Page
              </Link>
              <Link
                href="/register"
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-green-400 hover:bg-green-50 hover:text-green-700"
              >
                Create New User
              </Link>
              <Link
                href="/forms-notifications"
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-green-400 hover:bg-green-50 hover:text-green-700"
              >
                Forms & Notifications
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isPending}
                className="rounded-xl border border-red-200 bg-red-50 p-4 text-left text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Logout Session
              </button>
            </div>
          </div>
    </div>
  );
}

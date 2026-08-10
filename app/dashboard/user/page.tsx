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

export default function UserPage() {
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
        console.error("Error loading admin data.", e);
        router.replace("/admin");
      } finally {
        setLoading(false);
      }
    };

    void loadData();
  }, [router]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-bold text-slate-900">Recent Users</h2>
            <p className="mt-1 text-sm text-slate-600">
              Latest users from your system.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-slate-500">
                    <th className="px-2 py-2 font-semibold">Name</th>
                    <th className="px-2 py-2 font-semibold">Mobile</th>
                    <th className="px-2 py-2 font-semibold">Role</th>
                    <th className="px-2 py-2 font-semibold">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {summary?.recentUsers.map((user) => (
                    <tr key={user.id} className="border-b border-slate-100">
                      <td className="px-2 py-2 text-slate-800">
                        {user.name}
                      </td>
                      <td className="px-2 py-2 text-slate-700">
                        {user.mobile}
                      </td>
                      <td className="px-2 py-2 text-slate-700">
                        {user.role}
                      </td>
                      <td className="px-2 py-2 text-slate-700">
                        {new Date(user.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {summary && summary.recentUsers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-2 py-4 text-center text-slate-500"
                      >
                        No users found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
    </div>
  );
}

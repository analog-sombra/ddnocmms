"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { Button, DatePicker, Input, Select, Switch } from "antd";
import dayjs from "dayjs";
import {
  adminLogoutAction,
  getAdminDashboardSummary,
  getAdminSessionAction,
} from "@/actions/admin-dashboard";
import {
  createOfficialUpdateAction,
  deleteOfficialUpdateAction,
  getOfficialUpdatesForAdminAction,
  toggleOfficialUpdateStatusAction,
  updateOfficialUpdateAction,
} from "@/actions/official-updates";

type DashboardSummary = Awaited<ReturnType<typeof getAdminDashboardSummary>>;
type OfficialUpdateItem = Awaited<
  ReturnType<typeof getOfficialUpdatesForAdminAction>
>[number];

type OfficialUpdateStatus = NonNullable<OfficialUpdateItem["status"]>;

type Section = "overview" | "users" | "official-updates" | "quick-actions";

type AdminSession = {
  userId: number;
  name: string;
  mobileNumber: string;
  role: "SYSTEM" | "ADMIN" | "USER";
  loggedInAt: string;
};

export default function DashboardClient() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [section, setSection] = useState<Section>("overview");
  const [session, setSession] = useState<AdminSession | null>(null);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [officialUpdates, setOfficialUpdates] = useState<OfficialUpdateItem[]>(
    [],
  );
  const [isSavingUpdate, setIsSavingUpdate] = useState(false);
  const [isMutatingUpdateId, setIsMutatingUpdateId] = useState<number | null>(
    null,
  );
  const [officialMessage, setOfficialMessage] = useState<string>("");
  const [officialError, setOfficialError] = useState<string>("");
  const [editingOfficialUpdateId, setEditingOfficialUpdateId] = useState<
    number | null
  >(null);
  const [officialForm, setOfficialForm] = useState({
    category: "WHATS_NEW" as
      | "WHATS_NEW"
      | "CIRCULAR"
      | "PUBLIC_NOTICE"
      | "TENDER",
    title: "",
    description: "",
    eventDate: "",
    deadline: "",
    status: undefined as OfficialUpdateStatus | undefined,
    linkUrl: "",
    isActive: true,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [sessionData, summaryData, updatesData] = await Promise.all([
          getAdminSessionAction(),
          getAdminDashboardSummary(),
          getOfficialUpdatesForAdminAction(),
        ]);

        setSession(sessionData);
        setSummary(summaryData);
        setOfficialUpdates(updatesData);
      } catch (e) {
        console.error("Error loading admin dashboard data.", e);
        router.replace("/admin");
      } finally {
        setLoading(false);
      }
    };

    void loadData();
  }, [router]);

  const sidebarItems = useMemo(
    () => [
      { id: "overview", label: "Overview" },
      { id: "users", label: "Users" },
      { id: "official-updates", label: "Official Updates" },
      { id: "quick-actions", label: "Quick Actions" },
    ],
    [],
  );

  const loadOfficialUpdates = async () => {
    const updates = await getOfficialUpdatesForAdminAction();
    setOfficialUpdates(updates);
  };

  const resetOfficialForm = () => {
    setEditingOfficialUpdateId(null);
    setOfficialForm({
      category: "WHATS_NEW",
      title: "",
      description: "",
      eventDate: "",
      deadline: "",
      status: undefined,
      linkUrl: "",
      isActive: true,
    });
  };

  const beginEditOfficialUpdate = (item: OfficialUpdateItem) => {
    setSection("official-updates");
    setOfficialMessage("");
    setOfficialError("");
    setEditingOfficialUpdateId(item.id);
    setOfficialForm({
      category: item.category,
      title: item.title,
      description: item.description,
      eventDate: dayjs(item.eventDate).format("YYYY-MM-DDTHH:mm"),
      deadline: item.deadline
        ? dayjs(item.deadline).format("YYYY-MM-DDTHH:mm")
        : "",
      status: item.status ?? undefined,
      linkUrl: item.linkUrl ?? "",
      isActive: item.isActive,
    });
  };

  const handleSubmitOfficialUpdate = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setOfficialMessage("");
    setOfficialError("");
    setIsSavingUpdate(true);

    try {
      const payload = {
        category: officialForm.category,
        title: officialForm.title,
        description: officialForm.description,
        eventDate: officialForm.eventDate,
        deadline: officialForm.deadline || undefined,
        status: officialForm.status,
        linkUrl: officialForm.linkUrl || undefined,
        isActive: officialForm.isActive,
      };

      const result =
        editingOfficialUpdateId === null
          ? await createOfficialUpdateAction(payload)
          : await updateOfficialUpdateAction(editingOfficialUpdateId, payload);

      if (!result.success) {
        setOfficialError(result.error ?? "Unable to save update.");
        return;
      }

      setOfficialMessage(
        result.message ??
          (editingOfficialUpdateId === null
            ? "Official update created."
            : "Official update updated."),
      );
      resetOfficialForm();
      await loadOfficialUpdates();
    } catch {
      setOfficialError("Unable to save update right now.");
    } finally {
      setIsSavingUpdate(false);
    }
  };

  const handleDeleteOfficialUpdate = async (id: number) => {
    setOfficialMessage("");
    setOfficialError("");
    setIsMutatingUpdateId(id);

    try {
      const result = await deleteOfficialUpdateAction(id);

      if (!result.success) {
        setOfficialError(result.error ?? "Unable to delete update.");
        return;
      }

      setOfficialMessage(result.message ?? "Official update deleted.");
      await loadOfficialUpdates();
    } catch {
      setOfficialError("Unable to delete update right now.");
    } finally {
      setIsMutatingUpdateId(null);
    }
  };

  const handleToggleOfficialUpdate = async (
    id: number,
    nextIsActive: boolean,
  ) => {
    setOfficialMessage("");
    setOfficialError("");
    setIsMutatingUpdateId(id);

    try {
      const result = await toggleOfficialUpdateStatusAction(id, nextIsActive);

      if (!result.success) {
        setOfficialError(result.error ?? "Unable to update status.");
        return;
      }

      setOfficialMessage(result.message ?? "Status updated.");
      await loadOfficialUpdates();
    } catch {
      setOfficialError("Unable to update status right now.");
    } finally {
      setIsMutatingUpdateId(null);
    }
  };

  const categoryLabelMap: Record<OfficialUpdateItem["category"], string> = {
    WHATS_NEW: "Whats New",
    CIRCULAR: "Circular",
    PUBLIC_NOTICE: "Public Notice",
    TENDER: "Tender",
  };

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
      <div className="mx-auto flex w-full max-w-7xl gap-4 px-4 py-4 md:px-6 md:py-6">
        <aside className="hidden w-72 shrink-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:block">
          <div className="rounded-xl bg-linear-to-r from-green-50 to-emerald-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
              Admin Panel
            </p>
            <h1 className="mt-1 text-xl font-bold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-600">
              Control center for portal operations
            </p>
          </div>

          <nav className="mt-5 space-y-2">
            {sidebarItems.map((item) => {
              const isActive = section === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id as Section)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition ${
                    isActive
                      ? "bg-green-50 text-green-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isPending}
            className="mt-8 w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Logging out..." : "Logout"}
          </button>
        </aside>

        <section className="min-w-0 flex-1 space-y-4">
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
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isPending}
                  className="rounded-lg bg-red-600 px-3 py-2 font-semibold text-white hover:bg-red-700 lg:hidden"
                >
                  Logout
                </button>
              </div>
            </div>
          </header>

          {section === "overview" ? (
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
          ) : null}

          {section === "users" ? (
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
          ) : null}

          {section === "quick-actions" ? (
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
          ) : null}

          {section === "official-updates" ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Manage Official Updates
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Add updates for What&apos;s New, Circulars, Public Notices and
                  Tenders.
                </p>

                <form
                  className="mt-5 grid gap-4 md:grid-cols-2"
                  onSubmit={handleSubmitOfficialUpdate}
                >
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Category
                    </label>
                    <Select
                      value={officialForm.category}
                      onChange={(value) =>
                        setOfficialForm((previous) => ({
                          ...previous,
                          category: value,
                        }))
                      }
                      className="w-full"
                      size="large"
                      options={[
                        { label: "What's New", value: "WHATS_NEW" },
                        { label: "Circular", value: "CIRCULAR" },
                        { label: "Public Notice", value: "PUBLIC_NOTICE" },
                        { label: "Tender", value: "TENDER" },
                      ]}
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Event Date
                    </label>
                    <DatePicker
                      value={officialForm.eventDate ? dayjs(officialForm.eventDate) : null}
                      onChange={(_, dateString) =>
                        setOfficialForm((previous) => ({
                          ...previous,
                          eventDate: Array.isArray(dateString)
                            ? dateString[0] ?? ""
                            : dateString,
                        }))
                      }
                      className="w-full"
                      size="large"
                      format="YYYY-MM-DDTHH:mm"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Title
                    </label>
                    <Input
                      value={officialForm.title}
                      onChange={(event) =>
                        setOfficialForm((previous) => ({
                          ...previous,
                          title: event.target.value,
                        }))
                      }
                      className="w-full"
                      size="large"
                      placeholder="Enter update title"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Description
                    </label>
                    <Input.TextArea
                      value={officialForm.description}
                      onChange={(event) =>
                        setOfficialForm((previous) => ({
                          ...previous,
                          description: event.target.value,
                        }))
                      }
                      className="w-full"
                      size="large"
                      autoSize={{ minRows: 4, maxRows: 8 }}
                      placeholder="Enter update description"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Deadline (optional)
                    </label>
                    <DatePicker
                      value={officialForm.deadline ? dayjs(officialForm.deadline) : null}
                      onChange={(_, dateString) =>
                        setOfficialForm((previous) => ({
                          ...previous,
                          deadline: Array.isArray(dateString)
                            ? dateString[0] ?? ""
                            : dateString,
                        }))
                      }
                      className="w-full"
                      size="large"
                      format="YYYY-MM-DDTHH:mm"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Status (optional)
                    </label>
                    <Select
                      value={officialForm.status}
                      onChange={(value) =>
                        setOfficialForm((previous) => ({
                          ...previous,
                          status: value,
                        }))
                      }
                      className="w-full"
                      size="large"
                      allowClear
                      placeholder="Select status"
                      options={[
                        { label: "Active", value: "ACTIVE" },
                        { label: "Published", value: "PUBLISHED" },
                        { label: "Open", value: "OPEN" },
                        { label: "Closing Soon", value: "CLOSING_SOON" },
                      ]}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Link URL (optional)
                    </label>
                    <Input
                      value={officialForm.linkUrl}
                      onChange={(event) =>
                        setOfficialForm((previous) => ({
                          ...previous,
                          linkUrl: event.target.value,
                        }))
                      }
                      className="w-full"
                      size="large"
                      placeholder="https://example.com/document"
                    />
                  </div>

                  <label className="md:col-span-2 inline-flex items-center gap-2 text-sm text-slate-700">
                    <Switch
                      checked={officialForm.isActive}
                      onChange={(checked) =>
                        setOfficialForm((previous) => ({
                          ...previous,
                          isActive: checked,
                        }))
                      }
                    />
                    Publish immediately
                  </label>

                  <div className="md:col-span-2">
                    <div className="flex flex-wrap gap-3">
                      <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        loading={isSavingUpdate}
                      >
                        {isSavingUpdate
                          ? "Saving..."
                          : editingOfficialUpdateId === null
                            ? "Create Official Update"
                            : "Update Official Update"}
                      </Button>
                      {editingOfficialUpdateId !== null ? (
                        <Button
                          size="large"
                          onClick={resetOfficialForm}
                          disabled={isSavingUpdate}
                        >
                          Cancel Edit
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </form>

                {officialError ? (
                  <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                    {officialError}
                  </p>
                ) : null}
                {officialMessage ? (
                  <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
                    {officialMessage}
                  </p>
                ) : null}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                <h3 className="text-lg font-bold text-slate-900">Saved Updates</h3>
                <div className="mt-4 overflow-x-auto">
                  <table className="min-w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-left text-slate-500">
                        <th className="px-2 py-2 font-semibold">Category</th>
                        <th className="px-2 py-2 font-semibold">Title</th>
                        <th className="px-2 py-2 font-semibold">Event Date</th>
                        <th className="px-2 py-2 font-semibold">Status</th>
                        <th className="px-2 py-2 font-semibold">Published</th>
                        <th className="px-2 py-2 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {officialUpdates.map((item) => (
                        <tr key={item.id} className="border-b border-slate-100 align-top">
                          <td className="px-2 py-2 text-slate-700">
                            {categoryLabelMap[item.category]}
                          </td>
                          <td className="px-2 py-2 text-slate-800">
                            <p className="font-semibold">{item.title}</p>
                            <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                              {item.description}
                            </p>
                          </td>
                          <td className="px-2 py-2 text-slate-700">
                            {new Date(item.eventDate).toLocaleString()}
                          </td>
                          <td className="px-2 py-2 text-slate-700">
                            {item.status ?? "-"}
                          </td>
                          <td className="px-2 py-2 text-slate-700">
                            {item.isActive ? "Yes" : "No"}
                          </td>
                          <td className="px-2 py-2">
                            <div className="flex flex-wrap gap-2">
                              <Link
                                href={`/dashboard/official-updates/${item.id}`}
                                className="rounded border border-slate-300 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                              >
                                View
                              </Link>
                              <button
                                type="button"
                                onClick={() => beginEditOfficialUpdate(item)}
                                disabled={isMutatingUpdateId === item.id}
                                className="rounded border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-100 disabled:opacity-60"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleOfficialUpdate(item.id, !item.isActive)
                                }
                                disabled={isMutatingUpdateId === item.id}
                                className="rounded border border-slate-300 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
                              >
                                {item.isActive ? "Unpublish" : "Publish"}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteOfficialUpdate(item.id)}
                                disabled={isMutatingUpdateId === item.id}
                                className="rounded border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-60"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {officialUpdates.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-2 py-6 text-center text-slate-500">
                            No official updates created yet.
                          </td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}

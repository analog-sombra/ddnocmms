import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "@/prisma/database";
import Footer from "@/components/home/footer";
import Header from "@/components/home/header";
import NavBar from "@/components/home/nav";

type OfficialUpdateStatus =
  | "ACTIVE"
  | "PUBLISHED"
  | "OPEN"
  | "CLOSING_SOON";

type PageProps = {
  params: Promise<{ id: string }>;
};

const categoryLabelMap: Record<string, string> = {
  WHATS_NEW: "What's New",
  CIRCULAR: "Circular",
  PUBLIC_NOTICE: "Public Notice",
  TENDER: "Tender",
};

const statusLabelMap: Record<OfficialUpdateStatus, string> = {
  ACTIVE: "Active",
  PUBLISHED: "Published",
  OPEN: "Open",
  CLOSING_SOON: "Closing Soon",
};

const statusStyleMap: Record<OfficialUpdateStatus, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  PUBLISHED: "bg-slate-100 text-slate-700",
  OPEN: "bg-blue-100 text-blue-700",
  CLOSING_SOON: "bg-amber-100 text-amber-700",
};

export default async function PublicOfficialUpdateDetailPage({ params }: PageProps) {
  const { id } = await params;
  const updateId = Number(id);

  if (!Number.isInteger(updateId)) {
    notFound();
  }

  const official_update = await prisma.official_update.findFirst({
    where: {
      id: updateId,
      isActive: true,
    },
  });

  if (!official_update) {
    notFound();
  }

  const status = official_update.status as OfficialUpdateStatus | null;

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <Header />
      <NavBar />

      <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-6 md:py-10">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
              Official Updates
            </p>
            <h1 className="mt-1 text-3xl font-bold text-slate-900">
              Update Details
            </h1>
          </div>
          <Link
            href="/#official-updates"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Back to Home
          </Link>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              {categoryLabelMap[official_update.category] ?? official_update.category}
            </span>
            {status ? (
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyleMap[status]}`}
              >
                {statusLabelMap[status]}
              </span>
            ) : null}
          </div>

          <h2 className="mt-4 text-2xl font-bold text-slate-900">
            {official_update.title}
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Event Date
              </p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {new Date(official_update.eventDate).toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Deadline
              </p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {official_update.deadline
                  ? new Date(official_update.deadline).toLocaleString()
                  : "-"}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Description
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-700">
              {official_update.description}
            </p>
          </div>

          {official_update.linkUrl ? (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Reference Link
              </p>
              <a
                href={official_update.linkUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-green-700 underline-offset-4 hover:underline"
              >
                Open Reference Document
              </a>
            </div>
          ) : null}
        </section>
      </div>

      <Footer />
    </main>
  );
}

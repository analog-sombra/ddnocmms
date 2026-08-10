"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Footer from "@/components/home/footer";
import Header from "@/components/home/header";
import NavBar from "@/components/home/nav";
import { getActsFormsByCategoryAction } from "@/actions/acts-forms";

const sidebarItems = [
  { id: "acts-epa", label: "EPA", category: "EPA" as const },
  { id: "acts-water", label: "Water", category: "WATER" as const },
  { id: "acts-air", label: "Air", category: "AIR" as const },
  {
    id: "acts-other",
    label: "All other rules",
    category: "OTHER" as const,
  },
] as const;

type SectionId = (typeof sidebarItems)[number]["id"];

interface ActsForm {
  id: number;
  category: string;
  title: string;
  description: string;
  name: string;
  file: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export default function FormsAndNotificationsPage() {
  const [activeSection, setActiveSection] = useState<SectionId>("acts-epa");
  const [actsFormsData, setActsFormsData] = useState<Record<string, ActsForm[]>>({
    EPA: [],
    WATER: [],
    AIR: [],
    OTHER: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadActsForms = async () => {
      try {
        setLoading(true);
        const categories: Array<"EPA" | "WATER" | "AIR" | "OTHER"> = ["EPA", "WATER", "AIR", "OTHER"];
        
        const results = await Promise.all(
          categories.map((cat) => getActsFormsByCategoryAction(cat))
        );

        const data: Record<string, ActsForm[]> = {
          EPA: results[0],
          WATER: results[1],
          AIR: results[2],
          OTHER: results[3],
        };

        setActsFormsData(data);
      } catch (error) {
        console.error("Error loading acts forms:", error);
      } finally {
        setLoading(false);
      }
    };

    void loadActsForms();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <Header />
      <NavBar />

      <section className="border-b border-slate-300 bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                Acts and Rules
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Access the latest guidelines, notifications, checklists, and
                downloadable forms.
              </p>
            </div>
            <Link
              href="/demo2"
              className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 md:grid-cols-[260px_1fr] md:px-6">
        <aside className="h-fit overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm md:sticky md:top-6">
          <h2 className="border-b border-green-200 bg-linear-to-r from-green-50 to-emerald-50 px-4 py-3 text-center text-sm font-semibold uppercase tracking-wide text-green-800">
            Environmental Acts &amp; Rules
          </h2>
          <ul className="bg-slate-50 p-2">
            {sidebarItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id} className="mt-2 first:mt-0">
                  <button
                    type="button"
                    onClick={() => setActiveSection(item.id)}
                    className={`flex w-full items-center rounded-lg border px-4 py-3 text-sm font-semibold transition-all ${
                      isActive
                        ? "border-green-300 bg-green-50 text-green-700"
                        : "border-slate-200 bg-white text-slate-700 hover:border-green-300 hover:bg-green-50 hover:text-green-700"
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="space-y-5">
          <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3">
              <h3 className="text-xl font-semibold text-slate-900 md:text-2xl">
                {sidebarItems.find((item) => item.id === activeSection)?.label}
              </h3>
            </div>

            <div className="px-4 py-4 md:px-5 md:py-5">
              {loading ? (
                <p className="text-center text-sm text-slate-500">Loading...</p>
              ) : actsFormsData[sidebarItems.find((item) => item.id === activeSection)?.category as keyof typeof actsFormsData]?.length === 0 ? (
                <p className="text-center text-sm text-slate-500">
                  No items found in this category.
                </p>
              ) : (
                <div className="space-y-3">
                  {actsFormsData[sidebarItems.find((item) => item.id === activeSection)?.category as keyof typeof actsFormsData]?.map((form) => (
                    <div
                      key={form.id}
                      className="border-l-4 border-sky-500 pb-3 pl-3"
                    >
                      <h4 className="text-base font-semibold text-slate-900">
                        {form.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-700">
                        {form.description}
                      </p>

                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => window.open(form.file, "_blank")}
                          className="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                        >
                          {form.name}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </main>
  );
}

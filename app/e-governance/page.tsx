"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Footer from "@/components/home/footer";
import Header from "@/components/home/header";
import NavBar from "@/components/home/nav";
import { getEGovernanceByCategoryAction } from "@/actions/e-governance";
import { EGovernanceCategory } from "../generated/prisma/enums";

const sidebarItems = [
  {
    id: "ENVIRONMENT_PROTECTION",
    label: "Environment Protection",
    category: "ENVIRONMENT_PROTECTION" as const,
  },
  {
    id: "WATER_POLLUTION",
    label: "Water Pollution",
    category: "WATER_POLLUTION" as const,
  },
  {
    id: "AIR_POLLUTION",
    label: "Air Pollution",
    category: "AIR_POLLUTION" as const,
  },
  {
    id: "NOISE_POLLUTION",
    label: "Noise Pollution",
    category: "NOISE_POLLUTION" as const,
  },
  {
    id: "HAZARDOUS_WASTE",
    label: "Hazardous Waste",
    category: "HAZARDOUS_WASTE" as const,
  },
  {
    id: "MUNICIPAL_SOLID_WASTE",
    label: "Municipal Solid Waste",
    category: "MUNICIPAL_SOLID_WASTE" as const,
  },
  {
    id: "BIOMEDICAL_WASTE",
    label: "Biomedical Waste",
    category: "BIOMEDICAL_WASTE" as const,
  },
  {
    id: "PLASTIC_WASTE",
    label: "Plastic Waste",
    category: "PLASTIC_WASTE" as const,
  },
  {
    id: "E_WASTE",
    label: "E-Waste",
    category: "E_WASTE" as const,
  },
  {
    id: "CONSTRUCTION_DEMOLITION_WASTE",
    label: "Construction & Demolition Waste",
    category: "CONSTRUCTION_DEMOLITION_WASTE" as const,
  },
] as const;

type SectionId = EGovernanceCategory;

const isImageFile = (filename: string): boolean => {
  if (!filename) return false;
  const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
  return imageExtensions.some((ext) => filename.toLowerCase().endsWith(ext));
};

interface EGovernanceItem {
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

export default function EGovernancePage() {
  const [activeSection, setActiveSection] = useState<SectionId>("ENVIRONMENT_PROTECTION");
  const [items, setItems] = useState<EGovernanceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadItems = async () => {
      try {
        setLoading(true);
        const data = await getEGovernanceByCategoryAction(activeSection);
        setItems(data);
      } catch (error) {
        console.error("Error loading e-governance items:", error);
      } finally {
        setLoading(false);
      }
    };

    void loadItems();
  }, [activeSection]);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <Header />
      <NavBar />

      <section className="border-b border-slate-300 bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                E-Governance
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Online services and information on environmental governance and compliance.
              </p>
            </div>
            <Link
              href="/"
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
            Categories
          </h2>
          <ul className="bg-slate-50 p-2">
            {sidebarItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id} className="mt-2 first:mt-0">
                  <button
                    type="button"
                    onClick={() => setActiveSection(item.category)}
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
              ) : items.length === 0 ? (
                <p className="text-center text-sm text-slate-500">
                  No items found in this category.
                </p>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="border-l-4 border-sky-500 pb-3 pl-3"
                    >
                      <h4 className="text-base font-semibold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-700">
                        {item.description}
                      </p>

                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => window.open(item.file, "_blank")}
                          className="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                        >
                          {item.name}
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

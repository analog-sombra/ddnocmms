"use client";

import Link from "next/link";
import { useState } from "react";
import Footer from "@/components/home/footer";
import Header from "@/components/home/header";
import NavBar from "@/components/home/nav";

const sidebarItems = [
  { id: "acts-epa", label: "EPA" },
  { id: "acts-water", label: "Water" },
  { id: "acts-air", label: "Air" },
  {
    id: "acts-other",
    label: "All other rules",
  },
] as const;

type SectionId = (typeof sidebarItems)[number]["id"];

export default function FormsAndNotificationsPage() {
  const [activeSection, setActiveSection] =
    useState<SectionId>("acts-epa");

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <Header />
      <NavBar />

      <section className="border-b border-slate-300 bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                Forms & Notifications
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
          {activeSection === "acts-epa" ? (
            <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3">
                <h3 className="text-xl font-semibold text-slate-900 md:text-2xl">
                  New Guidelines
                </h3>
                <p className="text-xs font-medium tracking-wide text-slate-500">
                  Updated: 08 Apr 2025
                </p>
              </div>

              <div className="space-y-7 border-l-4 border-sky-500 px-5 py-5 md:px-6 md:py-6">
                <p className="text-sm leading-7 text-slate-700 md:text-base">
                  The <strong>Air (Prevention and Control of Pollution)</strong>{" "}
                  Act was enacted in 1981 and amended in 1987 to provide for the
                  prevention, control and abatement of air pollution in India.
                </p>

                <div>
                  <h4 className="text-lg font-semibold text-slate-900">
                    Rules
                  </h4>
                  <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                    <li>
                      <a
                        href="https://cpcb.nic.in/uploads/Rules/Air_Pollution_Guidelines_2025.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-start gap-3 px-2 py-3 text-sm leading-6 text-slate-700 transition-colors hover:bg-green-50 hover:text-green-700 md:text-base"
                      >
                        <span className="mt-1 text-xs text-slate-400">▸</span>
                        <span>
                          <span className="mr-1 rounded bg-fuchsia-600 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white">
                            NEW
                          </span>
                          GSR 84 (E), dated January 29, 2025 : Control of Air
                          Pollution (Grant, Refusal or Cancellation of Consent)
                          Guidelines, 2025
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://cpcb.nic.in/uploads/Rules/GSR_702E_2024.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-start gap-3 px-2 py-3 text-sm leading-6 text-slate-700 transition-colors hover:bg-green-50 hover:text-green-700 md:text-base"
                      >
                        <span className="mt-1 text-xs text-slate-400">▸</span>
                        <span>
                          <span className="mr-1 rounded bg-fuchsia-600 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white">
                            NEW
                          </span>
                          GSR 702 (E), dated Nov 12, 2024 : Exemption of
                          Industrial Plants from application of provision of the
                          Section 21 of Air (Prevention &amp; Control of
                          Pollution) Act, 1981
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://cpcb.nic.in/uploads/Rules/Air_UT_Rules_1983.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-start gap-3 px-2 py-3 text-sm leading-6 text-slate-700 transition-colors hover:bg-green-50 hover:text-green-700 md:text-base"
                      >
                        <span className="mt-1 text-xs text-slate-400">▸</span>
                        <span>
                          G.S.R.6(E), [21/12/1983] - The Air (Prevention and
                          Control of Pollution) (Union Territories) Rules, 1983
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          ) : null}

          {activeSection === "acts-water" ? (
            <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Acts Water
                </h3>
              </div>
              <div className="border-l-4 border-sky-500 px-5 py-4">
                <p className="text-sm leading-7 text-slate-700">
                  Official notices, circular updates, and policy notifications
                  are published here with date-wise ordering.
                </p>
              </div>
            </section>
          ) : null}

          {activeSection === "acts-air" ? (
            <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Acts Air
                </h3>
              </div>
              <div className="border-l-4 border-sky-500 px-5 py-4">
                <p className="text-sm leading-7 text-slate-700">
                  Use this area to verify required documents and submission
                  steps before filing applications.
                </p>
              </div>
            </section>
          ) : null}

          {activeSection === "acts-other" ? (
            <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">
                <h3 className="text-lg font-semibold text-slate-900">Acts Other</h3>
              </div>
              <div className="border-l-4 border-sky-500 px-5 py-4">
                <p className="text-sm leading-7 text-slate-700">
                  Downloadable forms and reporting formats for submissions are
                  made available in this section.
                </p>
              </div>
            </section>
          ) : null}
        </div>
      </section>

      <Footer />
    </main>
  );
}

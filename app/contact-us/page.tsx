"use client";

import Link from "next/link";
import { useState } from "react";
import Footer from "@/components/home/footer";
import Header from "@/components/home/header";
import NavBar from "@/components/home/nav";

type OfficeKey = "head" | "regional" | "lab";

const officeDetails: Record<
  OfficeKey,
  {
    tabLabel: string;
    title: string;
    address: string[];
    phone: string;
    fax: string;
  }
> = {
  head: {
    tabLabel: "Head Office (DAMAN)",
    title: "Head Office (DAMAN)",
    address: [
      "Pollution Control Committee",
      "U.T. Administration of Dadra & Nagar Haveli and Daman & Diu",
      "Daman - 396210",
    ],
    phone: "(079)2323 2152",
    fax: "(079)2323 2152",
  },
  regional: {
    tabLabel: "Regional Office (DNH)",
    title: "Regional Office (DNH)",
    address: [
      "Regional Pollution Control Office",
      "Silvassa, Dadra & Nagar Haveli",
      "DNH - 396230",
    ],
    phone: "(0260)2644 123",
    fax: "(0260)2644 124",
  },
  lab: {
    tabLabel: "Laboratory (DAMAN)",
    title: "Laboratory (DAMAN)",
    address: [
      "PCC Environmental Laboratory",
      "Fort Area, Daman",
      "Daman - 396210",
    ],
    phone: "(0260)2230 901",
    fax: "(0260)2230 902",
  },
};

const chairmanEmails = [
  "gpcbchairman[at]gmail[dot]com",
  "chairman[hyphen]gpcb[at]gujarat[dot]gov[dot]in",
];

const memberSecretaryEmails = [
  "membersecretarygpcb[at]gmail[dot]com",
  "ms[hyphen]gpcb[at]gujarat[dot]gov[dot]in",
];

export default function ContactUsPage() {
  const [activeOffice, setActiveOffice] = useState<OfficeKey>("head");
  const office = officeDetails[activeOffice];

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <NavBar />

      <section className="py-10">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
          <div className="mb-6">
            <div className="mt-3 flex items-center gap-3">
              <div className="h-1 w-1 rounded-full bg-green-600"></div>
              <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                Contact Us
              </h1>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Office locations, contact details, and key department emails.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:p-5">
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {(Object.keys(officeDetails) as OfficeKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveOffice(key)}
                    className={`rounded-md px-3 py-2 text-left text-xs font-semibold leading-tight whitespace-normal wrap-break-word transition-colors md:text-sm ${
                      activeOffice === key
                        ? "bg-green-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {officeDetails[key].tabLabel}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="min-w-0 rounded-md border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">
                    Address
                  </p>
                  <p className="mt-2 text-sm text-slate-700 wrap-break-word">
                    {office.title}
                  </p>
                  <div className="mt-1 space-y-1 text-sm text-slate-700 wrap-break-word">
                    {office.address.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 rounded-md border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">
                    Contact
                  </p>
                  <p className="mt-2 text-sm text-slate-700 wrap-break-word">
                    <span className="font-semibold text-slate-900">Phone:</span>{" "}
                    {office.phone}
                  </p>
                  <p className="mt-2 text-sm text-slate-700 wrap-break-word">
                    <span className="font-semibold text-slate-900">Fax:</span>{" "}
                    {office.fax}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="min-w-0 rounded-md border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">
                    Emails : Chairman :
                  </p>
                  <div className="mt-2 space-y-2 text-xs text-slate-700 underline break-all md:text-sm">
                    {chairmanEmails.map((email) => (
                      <p key={email}>{email}</p>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 rounded-md border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">
                    Emails : Member Secretary :
                  </p>
                  <div className="mt-2 space-y-2 text-xs text-slate-700 underline break-all md:text-sm">
                    {memberSecretaryEmails.map((email) => (
                      <p key={email}>{email}</p>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Head Office Location"
                src="https://www.google.com/maps?q=20.4251386,72.8580178&z=15&output=embed"
                className="h-130 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

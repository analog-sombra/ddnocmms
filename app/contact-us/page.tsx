"use client";

import { useState, useEffect } from "react";
import Footer from "@/components/home/footer";
import Header from "@/components/home/header";
import NavBar from "@/components/home/nav";
import { getOfficeContactsAction } from "@/actions/office-contact";
import { OfficeType } from "../generated/prisma/enums";

type OfficeContact = {
  id: number;
  type: OfficeType;
  address: string;
  phone: string;
  fax: string;
  chairmanEmail: string;
  memberEmail: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export default function ContactUsPage() {
  const [contacts, setContacts] = useState<OfficeContact[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    setIsLoading(true);
    const result = await getOfficeContactsAction();
    if (result.success && result.data) {
      const activeContacts = result.data.filter((c: OfficeContact) => c.isActive);
      setContacts(activeContacts);
      if (activeContacts.length > 0) {
        setActiveId(activeContacts[0].id);
      }
    }
    setIsLoading(false);
  };

  const activeContact = contacts.find((c) => c.id === activeId);

  const getOfficeLabel = (type: OfficeType): string => {
    const labels: Record<OfficeType, string> = {
      HEAD_OFFICE: "Head Office",
      REGIONAL_OFFICE: "Regional Office",
      LABORATORY: "Laboratory",
    };
    return labels[type];
  };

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

          {isLoading ? (
            <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
              <p className="text-slate-600">Loading contact information...</p>
            </div>
          ) : contacts.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
              <p className="text-slate-600">No office contacts available.</p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:p-5">
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {contacts.map((contact) => (
                    <button
                      key={contact.id}
                      type="button"
                      onClick={() => setActiveId(contact.id)}
                      className={`rounded-md px-3 py-2 text-left text-xs font-semibold leading-tight whitespace-normal wrap-break-word transition-colors md:text-sm ${
                        activeId === contact.id
                          ? "bg-green-600 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {getOfficeLabel(contact.type)}
                    </button>
                  ))}
                </div>

                {activeContact && (
                  <>
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <div className="min-w-0 rounded-md border border-slate-200 bg-slate-50 p-4">
                        <p className="text-sm font-semibold text-slate-900">
                          Address
                        </p>
                        <p className="mt-2 text-sm text-slate-700 wrap-break-word">
                          {getOfficeLabel(activeContact.type)}
                        </p>
                        <div className="mt-1 space-y-1 text-sm text-slate-700 wrap-break-word">
                          <p>{activeContact.address}</p>
                        </div>
                      </div>

                      <div className="min-w-0 rounded-md border border-slate-200 bg-slate-50 p-4">
                        <p className="text-sm font-semibold text-slate-900">
                          Contact
                        </p>
                        <p className="mt-2 text-sm text-slate-700 wrap-break-word">
                          <span className="font-semibold text-slate-900">
                            Phone:
                          </span>{" "}
                          {activeContact.phone}
                        </p>
                        <p className="mt-2 text-sm text-slate-700 wrap-break-word">
                          <span className="font-semibold text-slate-900">
                            Fax:
                          </span>{" "}
                          {activeContact.fax}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <div className="min-w-0 rounded-md border border-slate-200 bg-slate-50 p-4">
                        <p className="text-sm font-semibold text-slate-900">
                          Email: Chairman
                        </p>
                        <div className="mt-2 space-y-2 text-xs text-slate-700 underline break-all md:text-sm">
                          <p>{activeContact.chairmanEmail}</p>
                        </div>
                      </div>

                      <div className="min-w-0 rounded-md border border-slate-200 bg-slate-50 p-4">
                        <p className="text-sm font-semibold text-slate-900">
                          Email: Member Secretary
                        </p>
                        <div className="mt-2 space-y-2 text-xs text-slate-700 underline break-all md:text-sm">
                          <p>{activeContact.memberEmail}</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </section>

              <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <iframe
                  title="Office Location"
                  src="https://www.google.com/maps?q=20.4251386,72.8580178&z=15&output=embed"
                  className="h-130 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </section>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

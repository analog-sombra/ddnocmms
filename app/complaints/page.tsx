"use client";

import Link from "next/link";
import { Modal, Select } from "antd";
import { useState } from "react";
import Footer from "@/components/home/footer";
import Header from "@/components/home/header";
import NavBar from "@/components/home/nav";

const categoryOptions = [
  { label: "Air Pollution", value: "air" },
  { label: "Water Pollution", value: "water" },
  { label: "Noise Pollution", value: "noise" },
  { label: "Waste Management", value: "waste" },
];

const subcategoryMap: Record<string, { label: string; value: string }[]> = {
  air: [
    { label: "Industrial Emissions", value: "industrial-emissions" },
    { label: "Construction Dust", value: "construction-dust" },
    { label: "Vehicle Smoke", value: "vehicle-smoke" },
  ],
  water: [
    { label: "Sewage Discharge", value: "sewage-discharge" },
    { label: "Chemical Dumping", value: "chemical-dumping" },
    { label: "Oil Leakage", value: "oil-leakage" },
  ],
  noise: [
    { label: "Industrial Noise", value: "industrial-noise" },
    { label: "Loudspeakers", value: "loudspeakers" },
    { label: "Traffic Noise", value: "traffic-noise" },
  ],
  waste: [
    { label: "Hazardous Waste", value: "hazardous-waste" },
    { label: "Open Burning", value: "open-burning" },
    { label: "Improper Disposal", value: "improper-disposal" },
  ],
};

const districtOptions = [
  { label: "Daman", value: "daman" },
  { label: "Diu", value: "diu" },
  { label: "Dadra & Nagar Haveli", value: "dnh" },
];

export default function ComplaintRegistrationPage() {
  const [fullName, setFullName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [category, setCategory] = useState<string>();
  const [subcategory, setSubcategory] = useState<string>();
  const [district, setDistrict] = useState<string>();
  const [description, setDescription] = useState("");
  const [document, setDocument] = useState<File | null>(null);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [ticketNo, setTicketNo] = useState("");

  const subcategoryOptions = category ? subcategoryMap[category] : [];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const ticket = `PCC-${Date.now().toString().slice(-8)}`;
    setTicketNo(ticket);
    setIsSuccessOpen(true);
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <Header />
      <NavBar />

      <section className="py-10">
        <div className="mx-auto w-full max-w-3xl px-4 md:px-6">
          <div className="mb-6">
            <h1 className="mt-3 text-2xl font-bold text-slate-900 md:text-3xl">
              Register New Complaint
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Fill in the details below to submit your environmental complaint.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8"
          >
            <div className="grid gap-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-500 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Mobile No.
                </label>
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  value={mobileNo}
                  onChange={(event) =>
                    setMobileNo(event.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Enter 10-digit mobile number"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-500 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Category
                  </label>
                  <Select
                    value={category}
                    onChange={(value) => {
                      setCategory(value);
                      setSubcategory(undefined);
                    }}
                    options={categoryOptions}
                    placeholder="Select category"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Subcategory
                  </label>
                  <Select
                    value={subcategory}
                    onChange={(value) => setSubcategory(value)}
                    options={subcategoryOptions}
                    placeholder="Select subcategory"
                    disabled={!category}
                    className="w-full"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  District
                </label>
                <Select
                  value={district}
                  onChange={(value) => setDistrict(value)}
                  options={districtOptions}
                  placeholder="Select district"
                  className="w-full"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Description
                </label>
                <textarea
                  required
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={4}
                  placeholder="Write complaint details"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-500 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Upload Document
                </label>
                <input
                  required
                  type="file"
                  onChange={(event) =>
                    setDocument(event.target.files?.[0] ?? null)
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-green-600 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-green-700"
                />
                {document && (
                  <p className="mt-2 text-xs text-slate-600">
                    Selected: {document.name}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
              >
                Submit Complaint
              </button>
            </div>
          </form>
        </div>
      </section>

      <Modal
        open={isSuccessOpen}
        onCancel={() => setIsSuccessOpen(false)}
        onOk={() => setIsSuccessOpen(false)}
        okText="Close"
        cancelButtonProps={{ style: { display: "none" } }}
        title="Complaint Submitted"
      >
        <p className="text-sm text-slate-700">
          Thank you! Your complaint has been registered successfully.
        </p>
        <p className="mt-3 text-sm font-semibold text-green-700">
          Ticket No: {ticketNo}
        </p>
      </Modal>

      <Footer />
    </main>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { Carousel, Dropdown, Select } from "antd";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { CarouselRef } from "antd/es/carousel";
import type { MenuProps } from "antd";

const navItems = [
  "Home",
  "About Us",
  "Acts and Rules",
  "Information",
  "E-Governance",
  "E-Citizen",
  "Contact Us",
];

const FooterItems = [
  "Home",
  "About Us",
  "Acts and Rules",
  "Information",
  "E-Governance",
  "E-Citizen",
  "Contact Us",
  "Complaints",
];

const navDropdownMenus: Record<string, MenuProps["items"]> = {
  "Acts and Rules": [
    { key: "acts-epa", label: <a href="#">EPA Act</a> },
    { key: "acts-water", label: <a href="#">Water Act</a> },
    { key: "acts-air", label: <a href="#">Air Act</a> },
    {
      key: "acts-other",
      label: <a href="#">All other rules & amendments</a>,
    },
  ],
  Information: [
    { key: "info-categorisation", label: <a href="#">Categorisation</a> },
    { key: "info-checklist", label: <a href="#">Checklist</a> },
    {
      key: "info-fee",
      label: <a href="#fee-calculator">Consent Fee Structure/Calculator</a>,
    },
    {
      key: "info-circulars",
      label: <a href="#official-updates">Circulars/Public Notices</a>,
    },
  ],
  "E-Governance": [
    {
      key: "egov-daman",
      label: <a href="#">Daman Single Window Portal</a>,
    },
    {
      key: "egov-ocmms",
      label: <a href="#">OCMMS/UCAMS Portal</a>,
    },
  ],
  "E-Citizen": [
    { key: "ecitizen-rti", label: <a href="#">RTI Act</a> },
    { key: "ecitizen-eseva", label: <a href="#">E-Seva</a> },
    {
      key: "ecitizen-grievance",
      label: <Link href="/demo2/complaints">Public Grievances</Link>,
    },
  ],
};

const sliderImages = [
  "/slider/01.png",
  "/slider/02.png",
  "/slider/03.png",
  "/slider/04.png",
  "/slider/05.png",
];

const supporterLogos = [
  {
    src: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=500&q=80",
    alt: "Supporter 1",
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=500&q=80",
    alt: "Supporter 2",
  },
  {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80",
    alt: "Supporter 3",
  },
  {
    src: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=500&q=80",
    alt: "Supporter 4",
  },
  {
    src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=500&q=80",
    alt: "Supporter 5",
  },
  {
    src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=500&q=80",
    alt: "Supporter 6",
  },
];

const galleryImages = [
  {
    id: 1,
    title: "River Monitoring",
    description: "Field team collecting baseline river water quality samples.",
    type: "photo",
    src: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Air Quality Check",
    description:
      "Real-time particulate monitoring at a high-traffic urban zone.",
    type: "photo",
    src: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Environmental Awareness",
    description: "Community outreach session on cleaner and safer practices.",
    type: "video",
    src: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Water Testing Lab",
    description: "Laboratory verification of sampled water quality parameters.",
    type: "photo",
    src: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Inspection Team",
    description: "On-site compliance inspection of industrial control systems.",
    type: "photo",
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Community Meeting",
    description: "Stakeholder meeting to review local environmental concerns.",
    type: "video",
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  },
];

const feeCalculatorData = {
  consentTypes: [
    { id: "cte", label: "CTE (Consent to Establish)" },
    { id: "cca", label: "CCA (Consent to Operate)" },
  ],
  categories: [
    { id: "industries", label: "Industries" },
    { id: "hotels", label: "Hotels & Hospitality" },
  ],
  yieldRates: {
    cte: {
      industries: { base: 5000, perLakh: 500 },
      hotels: { base: 3000, perLakh: 300 },
    },
    cca: {
      industries: { base: 8000, perLakh: 750 },
      hotels: { base: 5000, perLakh: 450 },
    },
  },
};

const investmentOptions = [
  { label: "2 to 5 lacs", value: 5 },
  { label: "6 to 10 lacs", value: 10 },
  { label: "10 to 15 lacs", value: 15 },
  { label: "16 to 20 lacs", value: 20 },
];

const tabbedContent = {
  whatsNew: [
    {
      id: 1,
      title: "Online Consent Dashboard Upgrade Released",
      date: "01 Mar 2024",
      description:
        "Improved tracking for application status, compliance timelines, and document updates.",
    },
    {
      id: 2,
      title: "Single-Window Helpdesk Support Added",
      date: "28 Feb 2024",
      description:
        "Applicants can now raise and monitor support requests directly from their portal account.",
    },
    {
      id: 3,
      title: "Revised Format for Quarterly Compliance Reports",
      date: "26 Feb 2024",
      description:
        "A simplified reporting format is now available for industries under standard monitoring categories.",
    },
  ],
  news: [
    {
      id: 1,
      title: "Updated Guidelines for Industrial Emission Control 2024",
      date: "25 Feb 2024",
      category: "Circular",
      description:
        "New comprehensive guidelines issued for monitoring and controlling industrial emissions.",
    },
    {
      id: 2,
      title: "Press Release: Air Quality Improvement Initiative",
      date: "22 Feb 2024",
      category: "Press Release",
      description:
        "PCC announces new monitoring stations to track air quality across 5 major zones.",
    },
    {
      id: 3,
      title: "Circular: Mandatory Compliance Audit Schedule",
      date: "20 Feb 2024",
      category: "Circular",
      description:
        "All industries must complete compliance audits as per the revised timeline.",
    },
  ],
  notices: [
    {
      id: 1,
      title: "Public Notice: Environmental Impact Assessment Meeting",
      date: "25 Feb 2024",
      status: "Active",
      description:
        "Public participation invited for EIA review of proposed industrial project in Zone A.",
    },
    {
      id: 2,
      title: "Notice: Water Quality Testing Results Published",
      date: "23 Feb 2024",
      status: "Published",
      description:
        "Quarterly water quality testing results for all monitored water bodies now available.",
    },
    {
      id: 3,
      title: "Public Hearing: Pollution Control Measures Review",
      date: "18 Feb 2024",
      status: "Active",
      description:
        "Open forum to discuss the effectiveness of current pollution control measures.",
    },
  ],
  tenders: [
    {
      id: 1,
      title: "Tender: Supply of Air Quality Monitoring Equipment",
      date: "25 Feb 2024",
      deadline: "15 Mar 2024",
      status: "Open",
      description:
        "Seeking suppliers for advanced real-time air quality monitoring instruments.",
    },
    {
      id: 2,
      title: "Tender: Environmental Impact Assessment Services",
      date: "20 Feb 2024",
      deadline: "10 Mar 2024",
      status: "Open",
      description:
        "Contract for conducting comprehensive environmental assessments for new projects.",
    },
    {
      id: 3,
      title: "Tender: Water Treatment Facility Maintenance",
      date: "15 Feb 2024",
      deadline: "28 Feb 2024",
      status: "Closing Soon",
      description:
        "Annual maintenance contract for water treatment and testing facilities.",
    },
  ],
};

const servicesData = [
  {
    title: "Consent to Establish",
    description: "Get permission to establish new industrial units",
    icon: "📝",
  },
  {
    title: "Consent to Operate",
    description: "Obtain approval to operate existing facilities",
    icon: "🏢",
  },
  {
    title: "Environmental Audit",
    description: "Third-party compliance verification",
    icon: "🔬",
  },
  {
    title: "Monitoring Reports",
    description: "Real-time air and water quality data",
    icon: "📊",
  },
];

const departmentLeadership = [
  {
    name: "Prime Minister",
    position: "Government of India",
    department: "National Leadership",
    photo: "/person/person1.jpg",
  },
  {
    name: "Administrator of the U.T.",
    position: "Dadra & Nagar Haveli and Daman & Diu",
    department: "Union Territory Administration",
    photo: "/person/person2.jpg",
  },
  {
    name: "Chairman",
    position: "Pollution Control Committee",
    department: "Department Leadership",
  },
  {
    name: "Member Secretary",
    position: "Pollution Control Committee",
    department: "Department Leadership",
  },
];

export default function Home() {
  const galleryCarouselRef = useRef<CarouselRef>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [consentType, setConsentType] = useState<"cte" | "cca">("cte");
  const [category, setCategory] = useState<"industries" | "hotels">(
    "industries",
  );
  const [investment, setInvestment] = useState<string>("");
  const [years, setYears] = useState(1);
  const [activeTab, setActiveTab] = useState<
    "whatsNew" | "news" | "notices" | "tenders"
  >("whatsNew");

  const calculateFee = (): number => {
    if (!investment || isNaN(Number(investment))) return 0;
    const rates = feeCalculatorData.yieldRates[consentType][category];
    return Math.round(rates.base + Number(investment) * rates.perLakh * years);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((previous) => (previous + 1) % sliderImages.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-300 bg-white shadow-sm">
        <div className="mx-auto w-full max-w-7xl px-4 py-4 md:px-6">
          <div className="flex items-center justify-between gap-4 md:gap-6">
            <div className="flex items-center gap-3 shrink-0">
              <div className="relative h-12 w-12 md:h-16 md:w-16 overflow-hidden rounded-full ring-2 ring-slate-200">
                <Image
                  src="/pcc_logo.jpg"
                  alt="PCC Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs md:text-sm font-semibold text-slate-800">
                  Pollution Control Committee
                </p>
                <p className="text-xs text-slate-600">
                  Daman & Diu and Dadra & Nagar Haveli
                </p>
              </div>
            </div>

            <div className="flex-1 text-center">
              <h1 className="text-balance text-sm md:text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
                Pollution Control Committee
              </h1>
              <p className="hidden sm:block mt-1 text-xs md:text-sm text-slate-600">
                U.T. Administration of Dadra & Nagar Haveli and Daman & Diu.
              </p>
            </div>

            <div className="shrink-0">
              <div className="relative h-12 w-10 md:h-16 md:w-12">
                <Image
                  src="/emblem.png"
                  alt="Government Emblem"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <nav className="border-b border-slate-700 bg-slate-900 text-white">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
          <div className="flex items-center justify-between py-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white hover:text-green-400 transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    mobileMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>

            <ul className="hidden md:flex items-center gap-x-5 gap-y-2 text-xs lg:text-sm font-medium flex-wrap justify-center flex-1">
              {navItems.map((item) => (
                <li key={item}>
                  {navDropdownMenus[item] ? (
                    <Dropdown
                      menu={{ items: navDropdownMenus[item] }}
                      trigger={["hover"]}
                      placement="bottomLeft"
                    >
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-green-400"
                      >
                        {item}
                        <span className="text-[10px]">▾</span>
                      </button>
                    </Dropdown>
                  ) : item === "Contact Us" ? (
                    <Link
                      href="/demo2/contact-us"
                      className="transition-colors duration-200 hover:text-green-400"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a
                      href="#"
                      className="transition-colors duration-200 hover:text-green-400"
                    >
                      {item}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 ml-auto">
              <a
                href="#login"
                className="hidden sm:block rounded-md border border-green-500 px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-green-400 transition-colors duration-200 hover:bg-green-500/10"
              >
                Login
              </a>
              <a
                href="#register"
                className="rounded-md bg-green-600 px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-white transition-colors duration-200 hover:bg-green-700"
              >
                Register
              </a>
            </div>
          </div>

          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-700 py-3"
            >
              <ul className="flex flex-col gap-3 text-sm font-medium">
                {navItems.map((item) => (
                  <li key={item}>
                    {navDropdownMenus[item] ? (
                      <details className="px-2">
                        <summary className="cursor-pointer list-none transition-colors duration-200 hover:text-green-400">
                          {item}
                        </summary>
                        <ul className="mt-2 ml-3 space-y-2 border-l border-slate-700 pl-3 text-xs text-slate-300">
                          {navDropdownMenus[item]?.map((menuItem, index) => {
                            if (!menuItem || !("label" in menuItem)) {
                              return null;
                            }

                            return (
                              <li
                                key={String(menuItem.key ?? `${item}-${index}`)}
                              >
                                {menuItem.label}
                              </li>
                            );
                          })}
                        </ul>
                      </details>
                    ) : item === "Contact Us" ? (
                      <Link
                        href="/demo2/contact-us"
                        className="block px-2 transition-colors duration-200 hover:text-green-400"
                      >
                        {item}
                      </Link>
                    ) : (
                      <a
                        href="#"
                        className="block px-2 transition-colors duration-200 hover:text-green-400"
                      >
                        {item}
                      </a>
                    )}
                  </li>
                ))}
                <li className="border-t border-slate-700 pt-3 mt-2">
                  <a
                    href="#login"
                    className="block px-2 text-green-400 font-medium hover:text-green-300"
                  >
                    Login
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </div>
      </nav>

      <section className="w-full">
        <div className="relative h-57.5 overflow-hidden border-b border-slate-300 bg-slate-200 shadow-sm md:h-100">
          <AnimatePresence mode="wait">
            <motion.div
              key={sliderImages[activeSlide]}
              initial={{ opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.3, scale: 0.99 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={sliderImages[activeSlide]}
                alt={`Pollution control awareness slide ${activeSlide + 1}`}
                fill
                priority={activeSlide === 0}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/35 px-3 py-2 backdrop-blur-sm">
            {sliderImages.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  activeSlide === index
                    ? "bg-white"
                    : "bg-white/45 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-300 bg-linear-to-r from-green-50 to-emerald-50 py-3">
        <div className="overflow-hidden">
          <motion.div
            animate={{ x: ["100%", "-100%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="whitespace-nowrap text-sm font-medium text-green-800"
          >
            📢 Important: All industrial units must renew their environmental
            compliance certificates by March 31, 2024. • New online application
            portal now open for BRAP registrations. • Public consultation on
            updated emission standards: Feb 28, 2024. • Download updated
            guidelines from FORMS & NOTIFICATIONS section.
          </motion.div>
        </div>
      </section>

      <section id="official-updates" className="bg-slate-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-green-600"></div>
                <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
                  Official Updates
                </h2>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                What&apos;s New, Circulars, Public Notices, and Tender
                Announcements
              </p>

              <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-300">
                {[
                  { id: "whatsNew", label: "✨ What's New" },
                  { id: "news", label: "📰 Circulars" },
                  { id: "notices", label: "📋 Public Notices" },
                  { id: "tenders", label: "🏆 Tenders" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() =>
                      setActiveTab(
                        tab.id as "whatsNew" | "news" | "notices" | "tenders",
                      )
                    }
                    className={`relative px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                      activeTab === tab.id
                        ? "text-green-700"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-1 bg-green-600"
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 space-y-4"
                >
                  {(activeTab === "whatsNew"
                    ? tabbedContent.whatsNew
                    : activeTab === "news"
                      ? tabbedContent.news
                      : activeTab === "notices"
                        ? tabbedContent.notices
                        : tabbedContent.tenders
                  ).map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-5 transition-all duration-200 hover:border-green-400 hover:shadow-md sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-lg font-semibold text-slate-900">
                            {item.title}
                          </h3>
                          <div className="flex gap-2">
                            {activeTab === "news" && (
                              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                {
                                  (item as (typeof tabbedContent.news)[0])
                                    .category
                                }
                              </span>
                            )}
                            {activeTab === "notices" && (
                              <span
                                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                  (item as (typeof tabbedContent.notices)[0])
                                    .status === "Active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-slate-100 text-slate-700"
                                }`}
                              >
                                {
                                  (item as (typeof tabbedContent.notices)[0])
                                    .status
                                }
                              </span>
                            )}
                            {activeTab === "tenders" && (
                              <span
                                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                  (item as (typeof tabbedContent.tenders)[0])
                                    .status === "Closing Soon"
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-green-100 text-green-700"
                                }`}
                              >
                                {
                                  (item as (typeof tabbedContent.tenders)[0])
                                    .status
                                }
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="mt-2 text-slate-600">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2 sm:text-right">
                        {activeTab === "tenders" && (
                          <>
                            <p className="text-xs text-slate-600">
                              <span className="font-semibold">Posted:</span>{" "}
                              {item.date}
                            </p>
                            <p className="text-xs text-slate-600">
                              <span className="font-semibold">Deadline:</span>{" "}
                              {
                                (item as (typeof tabbedContent.tenders)[0])
                                  .deadline
                              }
                            </p>
                          </>
                        )}
                        {activeTab !== "tenders" && (
                          <p className="text-xs text-slate-600">
                            <span className="font-semibold">Date:</span>{" "}
                            {item.date}
                          </p>
                        )}
                        <a
                          href="#"
                          className="text-sm font-medium text-green-600 transition-colors hover:text-green-700"
                        >
                          View Details →
                        </a>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <aside className="rounded-lg border border-slate-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-900">
                Department Leadership
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Key officials and department heads
              </p>

              <div className="mt-5 space-y-4">
                {departmentLeadership.map((person, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-md border border-slate-200 p-3"
                  >
                    {person.photo ? (
                      <div className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-slate-300">
                        <Image
                          src={person.photo}
                          alt={person.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600 ring-1 ring-slate-300">
                        {person.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {person.name}
                      </p>
                      <p className="text-xs font-medium text-green-700">
                        {person.position}
                      </p>
                      <p className="text-xs text-slate-600">
                        {person.department}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-10 md:py-14">
        <Image
          src="/warli.jpg"
          alt="Warli art background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/85" />

        <div className="relative mx-auto w-full max-w-7xl px-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-1 rounded-full bg-green-600"></div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              About the Committee
            </h2>
          </div>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700 md:text-base">
            Pollution Control Committee, U.T. Administration of Dadra & Nagar
            Haveli and Daman & Diu, works to protect air, water, and land
            quality through scientific monitoring, regulatory compliance, and
            citizen-focused environmental governance.
          </p>
        </div>
      </section>

      <section id="fee-calculator" className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-green-600"></div>
                <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
                  Photo & Video Gallery
                </h2>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Visual documentation of pollution control initiatives and
                environmental activities
              </p>

              <div className="mt-6 relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <Carousel ref={galleryCarouselRef} autoplay dots>
                  {galleryImages.map((item) => (
                    <div key={item.id}>
                      <div className="group relative aspect-video w-full">
                        <Image
                          src={item.src}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3">
                          <div className="flex items-end justify-between gap-2">
                            <span className="text-sm font-semibold text-white text-balance">
                              {item.title}
                            </span>
                            <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-700">
                              {item.type}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-white/90 line-clamp-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </Carousel>

                <button
                  type="button"
                  onClick={() => galleryCarouselRef.current?.prev()}
                  aria-label="Previous gallery item"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 px-3 py-2 text-white transition-colors hover:bg-black/60"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => galleryCarouselRef.current?.next()}
                  aria-label="Next gallery item"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 px-3 py-2 text-white transition-colors hover:bg-black/60"
                >
                  →
                </button>
              </div>

              <p className="mt-3 text-sm text-slate-600">
                Browse recent photos and videos from monitoring, inspections,
                and public outreach activities.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-green-600"></div>
                <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
                  CTE/CCA Application Fee Calculator
                </h2>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Calculate the consent application fee based on your requirements
              </p>

              <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-3">
                      Consent Type
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {feeCalculatorData.consentTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() =>
                            setConsentType(type.id as "cte" | "cca")
                          }
                          className={`rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                            consentType === type.id
                              ? "border-green-600 bg-green-50 text-green-700"
                              : "border-slate-300 bg-white text-slate-700 hover:border-green-400"
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-3">
                      Category
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {feeCalculatorData.categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() =>
                            setCategory(cat.id as "industries" | "hotels")
                          }
                          className={`rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                            category === cat.id
                              ? "border-green-600 bg-green-50 text-green-700"
                              : "border-slate-300 bg-white text-slate-700 hover:border-green-400"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-2">
                      Capital Investment (in Lakhs)
                    </label>
                    <Select
                      value={investment || undefined}
                      onChange={(value) => setInvestment(String(value))}
                      placeholder="Select investment range"
                      options={investmentOptions}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="years"
                      className="block text-sm font-semibold text-slate-800 mb-2"
                    >
                      Number of Years
                    </label>
                    <select
                      id="years"
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                    >
                      {[1, 2, 3, 4, 5].map((year) => (
                        <option key={year} value={year}>
                          {year} {year === 1 ? "Year" : "Years"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-green-200 bg-linear-to-br from-green-50 to-emerald-50 p-8">
                  <p className="text-xs text-slate-600 font-medium">
                    Estimated Consent Fee
                  </p>
                  <p className="mt-3 text-3xl font-bold text-green-600">
                    ₹ {calculateFee().toLocaleString()}
                  </p>
                  <p className="mt-3 text-center text-xs text-slate-600 max-w-xs">
                    This is an estimated fee. Actual fee may vary based on
                    additional factors and current regulations. Please contact
                    the office for confirmation.
                  </p>
                  <button className="mt-6 rounded-lg bg-green-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700">
                    Proceed to Application
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
          <div className="mt-5 overflow-hidden py-2">
            <motion.div
              className="flex w-max gap-4"
              initial={{ x: "-50%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            >
              {[...supporterLogos, ...supporterLogos].map((logo, index) => (
                <div
                  key={`${logo.src}-${index}`}
                  className="relative h-20 w-36"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="mt-8 border-t border-slate-700 bg-slate-900 text-slate-200">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 md:grid-cols-2 md:px-6">
          <div className="flex items-start gap-4">
            <div className="relative h-14 w-14 overflow-hidden rounded-full ring-1 ring-slate-500/70">
              <Image
                src="/pcc_logo.jpg"
                alt="PCC Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-white">
                Pollution Control Committee
              </p>
              <p className="text-sm text-slate-300">
                Daman & Diu and Dadra & Nagar Haveli
              </p>
              <p className="text-xs text-slate-400">
                Government of India Portal
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-green-400">
              Important Links
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-y-2 text-sm sm:grid-cols-2">
              {FooterItems.map((item) => (
                <li key={`footer-${item}`}>
                  {item === "Complaints" ? (
                    <Link
                      href="/demo2/complaints"
                      className="transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  ) : item === "Contact Us" ? (
                    <Link
                      href="/demo2/contact-us"
                      className="transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a href="#" className="transition-colors hover:text-white">
                      {item}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700/80 bg-slate-950/50">
          <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-2 px-4 py-3 text-xs text-slate-300 md:flex-row md:px-6">
            <p>Design and Development by Smart Technologies</p>
            <p>Last Update: 25/02/2026</p>
          </div>
        </div>

        <div className="border-t border-slate-700/80 px-4 py-3 text-center text-xs text-slate-400 md:px-6">
          Copyright © 2026 Pollution Control Committee, Daman & Diu and Dadra &
          Nagar Haveli. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

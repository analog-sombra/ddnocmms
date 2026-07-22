"use client";

import Image from "next/image";
import Link from "next/link";
import { Carousel, Select } from "antd";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { CarouselRef } from "antd/es/carousel";
import Footer from "@/components/home/footer";
import Header from "@/components/home/header";
import NavBar from "@/components/home/nav";
import { getOfficialUpdatesForPublicAction } from "@/actions/official-updates";

type OfficialUpdatesTab = "whatsNew" | "circularsNotices" | "tenders";

type OfficialUpdateCard = {
  id: number;
  title: string;
  date: string;
  description: string;
  category?: string;
  status?: string;
  deadline?: string;
  linkUrl?: string;
};

type OfficialUpdatesContent = Record<OfficialUpdatesTab, OfficialUpdateCard[]>;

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

const tabbedContent: OfficialUpdatesContent = {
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
  circularsNotices: [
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
    {
      id: 4,
      title: "Public Notice: Environmental Impact Assessment Meeting",
      date: "25 Feb 2024",
      category: "Public Notice",
      status: "Active",
      description:
        "Public participation invited for EIA review of proposed industrial project in Zone A.",
    },
    {
      id: 5,
      title: "Notice: Water Quality Testing Results Published",
      date: "23 Feb 2024",
      category: "Public Notice",
      status: "Published",
      description:
        "Quarterly water quality testing results for all monitored water bodies now available.",
    },
    {
      id: 6,
      title: "Public Hearing: Pollution Control Measures Review",
      date: "18 Feb 2024",
      category: "Public Notice",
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

const departmentLeadership = [
  // {
  //   name: "Prime Minister",
  //   position: "Government of India",
  //   department: "National Leadership",
  //   photo: "/person/person1.jpg",
  // },
  {
    name: "Administrator of the U.T.",
    position: "Dadra & Nagar Haveli and Daman & Diu",
    department: "Union Territory Administration",
    // photo: "/person/person2.jpg",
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
  const [consentType, setConsentType] = useState<"cte" | "cca">("cte");
  const [category, setCategory] = useState<"industries" | "hotels">(
    "industries",
  );
  const [investment, setInvestment] = useState<string>("");
  const [years, setYears] = useState(1);
  const [activeTab, setActiveTab] = useState<OfficialUpdatesTab>("whatsNew");
  const [officialUpdatesContent, setOfficialUpdatesContent] =
    useState<OfficialUpdatesContent>(tabbedContent);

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

  useEffect(() => {
    const loadOfficialUpdates = async () => {
      try {
        const updates = await getOfficialUpdatesForPublicAction();
        const whatsNewUpdates = updates?.whatsNew ?? [];
        const newsUpdates = updates?.news ?? [];
        const noticeUpdates = updates?.notices ?? [];
        const tenderUpdates = updates?.tenders ?? [];

        const hasRecords =
          whatsNewUpdates.length > 0 ||
          newsUpdates.length > 0 ||
          noticeUpdates.length > 0 ||
          tenderUpdates.length > 0;

        if (!hasRecords) {
          return;
        }

        setOfficialUpdatesContent({
          whatsNew: whatsNewUpdates.map((item) => ({
            id: item.id,
            title: item.title,
            date: new Date(item.eventDate).toLocaleDateString(),
            description: item.description,
            status: item.status ?? undefined,
            linkUrl: item.linkUrl ?? undefined,
          })),
          circularsNotices: [
            ...newsUpdates.map((item) => ({
              id: item.id,
              title: item.title,
              date: new Date(item.eventDate).toLocaleDateString(),
              description: item.description,
              category: "Circular",
              status: item.status ?? undefined,
              linkUrl: item.linkUrl ?? undefined,
            })),
            ...noticeUpdates.map((item) => ({
              id: item.id,
              title: item.title,
              date: new Date(item.eventDate).toLocaleDateString(),
              description: item.description,
              category: "Public Notice",
              status: item.status ?? "Published",
              linkUrl: item.linkUrl ?? undefined,
            })),
          ],
          tenders: tenderUpdates.map((item) => ({
            id: item.id,
            title: item.title,
            date: new Date(item.eventDate).toLocaleDateString(),
            description: item.description,
            status: item.status ?? "Open",
            deadline: item.deadline
              ? new Date(item.deadline).toLocaleDateString()
              : undefined,
            linkUrl: item.linkUrl ?? undefined,
          })),
        });
      } catch {
        // Keep fallback demo content on homepage if data loading fails.
      }
    };

    void loadOfficialUpdates();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <Header />
      <NavBar />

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
          <Link 
          href="https://docs.google.com/forms/d/e/1FAIpQLSdkD381tzXctV1ndnUnF1ALtBTNrTKiawtY3S71lYrFwcYp2A/viewform?pli=1"
          target="_blank"
          rel="noopener noreferrer"
          >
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
          </Link>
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
                What&apos;s New, Circulars &amp; Public Notice, and Tender
                Announcements
              </p>

              <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-300">
                {[
                  { id: "whatsNew", label: "✨ What's New" },
                  {
                    id: "circularsNotices",
                    label: "📰 Circulars & Public Notice",
                  },
                  { id: "tenders", label: "🏆 Tenders" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() =>
                      setActiveTab(
                        tab.id as OfficialUpdatesTab,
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
                  {((activeTab === "whatsNew"
                    ? officialUpdatesContent.whatsNew
                    : activeTab === "circularsNotices"
                      ? officialUpdatesContent.circularsNotices
                        : officialUpdatesContent.tenders
                  ) ?? []).map((item) => (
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
                            {activeTab === "circularsNotices" && (
                              <span
                                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                  (item.category ?? "Circular") === "Public Notice"
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-blue-100 text-blue-700"
                                }`}
                              >
                                {item.category ?? "Circular"}
                              </span>
                            )}
                            {activeTab === "tenders" && (
                              <span
                                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                  (item.status ?? "Open") === "Closing Soon"
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-green-100 text-green-700"
                                }`}
                              >
                                {item.status ?? "Open"}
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
                              {item.deadline ?? "-"}
                            </p>
                          </>
                        )}
                        {activeTab !== "tenders" && (
                          <p className="text-xs text-slate-600">
                            <span className="font-semibold">Date:</span>{" "}
                            {item.date}
                          </p>
                        )}
                        <Link
                          href={`/official-updates/${item.id}`}
                          className="text-sm font-medium text-green-600 transition-colors hover:text-green-700"
                        >
                          View Details →
                        </Link>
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
                    {/* {person.photo ? (
                      <div className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-slate-300">
                        <Image
                          src={person.photo}
                          alt={person.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : ( */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600 ring-1 ring-slate-300">
                        {person.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                    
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
      <Footer />
    </main>
  );
}

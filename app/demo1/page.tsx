"use client";

import Image from "next/image";
import { CalendarOutlined, HomeOutlined, PhoneOutlined } from "@ant-design/icons";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const accentColor = "#8C3B2F";

const navItems = [
  "Home",
  "BRAP",
  "EODB",
  "Events",
  "Contact Us",
];
const complaintCategories = [
  { name: "Air Pollution", icon: "☁️", count: 234 },
  { name: "Water Pollution", icon: "🌊", count: 156 },
  { name: "Noise Pollution", icon: "🔊", count: 89 },
  { name: "Waste Management", icon: "🗑️", count: 145 },
];

const sliderImages = [
  "/slider/01.png",
  "/slider/02.png",
  "/slider/03.png",
  "/slider/04.png",
  "/slider/05.png",
];

const galleryImages = [
  {
    id: 1,
    title: "River Monitoring",
    type: "photo",
    src: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Air Quality Check",
    type: "photo",
    src: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Environmental Awareness",
    type: "video",
    src: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Water Testing Lab",
    type: "photo",
    src: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Inspection Team",
    type: "photo",
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Community Meeting",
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

const tabbedContent = {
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

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [consentType, setConsentType] = useState<"cte" | "cca">("cte");
  const [category, setCategory] = useState<"industries" | "hotels">(
    "industries",
  );
  const [investment, setInvestment] = useState("");
  const [years, setYears] = useState(1);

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
    <main className="warli-theme min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-300 bg-white shadow-sm py-2">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-4 md:gap-6 md:px-6 lg:px-10">
          <div className="relative h-12 w-10 md:h-16 md:w-12">
            <Image
              src="/emblem.png"
              alt="Government Emblem"
              fill
              className="object-contain"
            />
          </div>
          <div className="text-left">
            <h1 className="text-balance text-sm md:text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
              Online Consent Management & Monitoring System
            </h1>
            <p className="hidden sm:block mt-1 text-xs md:text-sm text-slate-600">
              Ministry of Environment, Forest and Climate Change, Government of
              India
            </p>
          </div>
        </div>
      </header>

      <nav className="border-b border-[#3A3A3A] bg-[#1C1C1C] text-[#F5F0E6]">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-10">
          <div className="flex items-center justify-between py-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#F5F0E6] hover:text-[#8C3B2F] transition-colors"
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

            <div className="flex items-center gap-3 shrink-0">
              <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-[#8C3B2F]/40">
                <Image
                  src="/pcc_logo.jpg"
                  alt="PCC Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs md:text-sm font-semibold text-[#F5F0E6]">
                  Pollution Control Committee
                </p>
                <p className="text-xs text-[#D8D1C9]">
                  Daman & Diu and Dadra & Nagar Haveli
                </p>
              </div>
            </div>
            <div className="grow"></div>

            <ul className="hidden md:flex items-center gap-x-5 gap-y-2 text-xs lg:text-sm font-medium justify-center flex-1 shrink-0">
              {navItems.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-200 hover:text-[#8C3B2F]"
                    aria-label={item}
                    title={item}
                  >
                    {item === "Home" ? (
                      <>
                        <HomeOutlined className="text-base" />
                        <span className="sr-only">Home</span>
                      </>
                    ) : (
                      <>
                        {item === "Events" && <CalendarOutlined className="text-sm" />}
                        {item === "Contact Us" && <PhoneOutlined className="text-sm" />}
                        <span>{item}</span>
                      </>
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <div className="w-6"></div>
            <div className="flex items-center gap-2 ml-auto">
              <a
                href="#login"
                className="hidden sm:block rounded-md border border-[#8C3B2F] px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-[#F5F0E6] transition-colors duration-200 hover:bg-[#8C3B2F]/20"
              >
                Login
              </a>
              <a
                href="#register"
                className="rounded-md bg-[#8C3B2F] px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-[#F5F0E6] transition-colors duration-200 hover:bg-[#6F2F25]"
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
              className="md:hidden border-t border-[#3A3A3A] py-3"
            >
              <ul className="flex flex-col gap-3 text-sm font-medium">
                {navItems.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="flex items-center gap-2 whitespace-nowrap px-2 transition-colors duration-200 hover:text-[#8C3B2F]"
                      aria-label={item}
                      title={item}
                    >
                      {item === "Home" ? (
                        <>
                          <HomeOutlined className="text-base" />
                          <span className="sr-only">Home</span>
                        </>
                      ) : (
                        <>
                          {item === "Events" && <CalendarOutlined className="text-sm" />}
                          {item === "Contact Us" && <PhoneOutlined className="text-sm" />}
                          <span>{item}</span>
                        </>
                      )}
                    </a>
                  </li>
                ))}
                <li className="border-t border-[#3A3A3A] pt-3 mt-2">
                  <a
                    href="#login"
                    className="block px-2 text-[#F5F0E6] font-medium hover:text-[#8C3B2F]"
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

      <section className="border-y border-[#1C1C1C]/15 bg-white py-3">
        <div className="mx-auto w-full max-w-7xl overflow-hidden px-4 md:px-6 lg:px-10">
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="whitespace-nowrap text-sm font-medium text-[#1C1C1C]"
          >
            📢 Important: All industrial units must renew their environmental
            compliance certificates by March 31, 2024. • New online application
            portal now open for BRAP registrations. • Public consultation on
            updated emission standards: Feb 28, 2024. • Download updated
            guidelines from FORMS & NOTIFICATIONS section.
          </motion.div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-green-600"></div>
                <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
                  News & Press Releases
                </h2>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Latest updates and announcements from Pollution Control
                Committee
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                {[
                  {
                    title: "New Environmental Guidelines Released",
                    date: "23 Feb 2024",
                    excerpt:
                      "Updated standards for industrial emission control and monitoring procedures.",
                  },
                  {
                    title: "Public Consultation on Air Quality Standards",
                    date: "20 Feb 2024",
                    excerpt:
                      "Invitation for stakeholder feedback on proposed air quality improvement measures.",
                  },
                  {
                    title: "Water Body Restoration Project Launched",
                    date: "18 Feb 2024",
                    excerpt:
                      "Initiative to restore and monitor water quality across critical pollution zones.",
                  },
                  {
                    title: "Digital Emission Tracking Dashboard Rolled Out",
                    date: "16 Feb 2024",
                    excerpt:
                      "A new dashboard enables industries to submit and monitor emission data online in real time.",
                  },
                  {
                    title: "District Inspection Drive Completed",
                    date: "14 Feb 2024",
                    excerpt:
                      "Joint inspection teams reviewed compliance status of key industrial clusters across the district.",
                  },
                  {
                    title: "Workshop on Hazardous Waste Handling",
                    date: "12 Feb 2024",
                    excerpt:
                      "Training workshop conducted for operators and safety officers on updated hazardous waste protocols.",
                  },
                ].map((item, index) => (
                  <article
                    key={index}
                    className="group flex flex-col rounded-lg border border-[#8C3B2F] bg-slate-50 p-4 transition-all duration-200 hover:border-green-400 hover:shadow-md"
                  >
                    <span className="inline-block w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      Press Release
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                      {item.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <time className="text-xs text-slate-500">{item.date}</time>
                      <a
                        href="#"
                        className="text-sm font-medium text-green-600 transition-colors"
                      >
                        Read More →
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="h-1 w-1 rounded-full bg-green-600"></div>
                <h2 className="text-2xl font-bold text-slate-900 md:text-3xl lg:text-2xl">
                  Department Leadership
                </h2>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Meet the heads and key officials of Pollution Control Committee
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    name: "Dr. Rajesh Kumar",
                    position: "Chief Executive Officer",
                    department: "Administration",
                    photo: "/person/person1.jpg",
                  },
                  {
                    name: "Ms. Priya Singh",
                    position: "Head of Environmental Monitoring",
                    department: "Monitoring & Compliance",
                    photo: "/person/person2.jpg",
                  },
                  {
                    name: "Sh. Amit Patel",
                    position: "Director, Air Quality Management",
                    department: "Air Quality",
                    photo: "/person/person3.jpg",
                  },
                  {
                    name: "Dr. Neha Sharma",
                    position: "Head of Water Resources",
                    department: "Water Quality",
                    photo: "/person/person4.png",
                  },
                ].map((person, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-lg border border-[#8C3B2F] bg-slate-50 p-4 transition-all duration-300 hover:border-green-400 hover:shadow-md"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-slate-300">
                      <Image
                        src={person.photo}
                        alt={person.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {person.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-green-700">
                        {person.position}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        {person.department}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="h-1 w-1 rounded-full bg-[#8C3B2F]"></div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Official Updates
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            News, Public Notices, and Tender Announcements
          </p>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            <div className="rounded-lg border border-[#8C3B2F] bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-900">📰 Circulars</h3>
              <div className="mt-4 space-y-4">
                {tabbedContent.news.map((item) => (
                  <article key={item.id} className="border-b border-[#8C3B2F] pb-4 last:border-b-0 last:pb-0">
                    <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-xs text-slate-600">{item.description}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-blue-100 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                        {item.category}
                      </span>
                      <span className="text-xs text-slate-500">{item.date}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#8C3B2F] bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-900">📋 Public Notices</h3>
              <div className="mt-4 space-y-4">
                {tabbedContent.notices.map((item) => (
                  <article key={item.id} className="border-b border-[#8C3B2F] pb-4 last:border-b-0 last:pb-0">
                    <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-xs text-slate-600">{item.description}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          item.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-xs text-slate-500">{item.date}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#8C3B2F] bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-900">🏆 Tenders</h3>
              <div className="mt-4 space-y-4">
                {tabbedContent.tenders.map((item) => (
                  <article key={item.id} className="border-b border-[#8C3B2F] pb-4 last:border-b-0 last:pb-0">
                    <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-xs text-slate-600">{item.description}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          item.status === "Closing Soon"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-xs text-slate-500">Posted: {item.date}</span>
                      <span className="text-xs text-slate-500">Deadline: {item.deadline}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 lg:px-10">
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

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((item) => (
              <motion.article
                key={item.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group overflow-hidden rounded-xl border border-[#8C3B2F] bg-white shadow-sm"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700">
                    {item.type}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-sm font-semibold text-white md:text-base">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5">
                  <p className="text-xs text-slate-600">Environmental Documentation</p>
                  <span className="text-xs font-medium text-green-700">View</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="h-1 w-1 rounded-full bg-green-600"></div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              CTE/CCA Application Fee Calculator
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Calculate the consent application fee based on your requirements
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-3">
                  Consent Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {feeCalculatorData.consentTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setConsentType(type.id as "cte" | "cca")}
                      className={`rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                        consentType === type.id
                          ? "border-[#8C3B2F] bg-[#8C3B2F] text-[#F5F0E6]"
                          : "border-slate-300 bg-white text-slate-700 hover:border-[#8C3B2F]"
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
                          ? "border-[#8C3B2F] bg-[#8C3B2F] text-[#F5F0E6]"
                          : "border-slate-300 bg-white text-slate-700 hover:border-[#8C3B2F]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="investment"
                  className="block text-sm font-semibold text-slate-800 mb-2"
                >
                  Capital Investment (in Lakhs)
                </label>
                <input
                  id="investment"
                  type="number"
                  min="0"
                  step="0.5"
                  value={investment}
                  onChange={(e) => setInvestment(e.target.value)}
                  placeholder="Enter investment amount"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-500 focus:border-[#8C3B2F] focus:outline-none focus:ring-1 focus:ring-[#8C3B2F]"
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
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 focus:border-[#8C3B2F] focus:outline-none focus:ring-1 focus:ring-[#8C3B2F]"
                >
                  {[1, 2, 3, 4, 5].map((year) => (
                    <option key={year} value={year}>
                      {year} {year === 1 ? "Year" : "Years"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-[#8C3B2F]/35 bg-[#F5F0E6] p-8">
              <p className="text-sm text-slate-600 font-medium">
                Estimated Consent Fee
              </p>
              <p className="mt-3 text-5xl font-bold text-[#1C1C1C]">
                ₹ {calculateFee().toLocaleString()}
              </p>
              <p className="mt-3 text-center text-xs text-slate-600 max-w-xs">
                This is an estimated fee. Actual fee may vary based on
                additional factors and current regulations. Please contact the
                office for confirmation.
              </p>
              <button className="mt-6 rounded-lg bg-[#1C1C1C] px-6 py-2.5 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-black">
                Proceed to Application
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-[#8C3B2F] bg-slate-50 py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-lg border border-[#8C3B2F] bg-white p-4">
              <h2 className="text-xl font-bold text-slate-900">Our Services</h2>
              <div className="mt-4 space-y-3">
                {servicesData.map((service, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -3 }}
                    className="rounded-md border border-[#8C3B2F] bg-slate-50 p-3 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-xl">{service.icon}</span>
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                          {service.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#8C3B2F] bg-white p-4">
              <h2 className="text-xl font-bold text-slate-900">Success Stories</h2>
              <div className="mt-4 space-y-3">
                {[
                  {
                    title: "Industry Goes Green",
                    description:
                      "XYZ Manufacturing reduced emissions by 45% through our compliance program.",
                  },
                  {
                    title: "River Restoration",
                    description:
                      "Community cleanup initiative restores water quality in 3 months.",
                  },
                  {
                    title: "Air Quality Improvement",
                    description:
                      "New regulations lead to 30% improvement in AQI scores this year.",
                  },
                ].map((story, index) => (
                  <article
                    key={index}
                    className="rounded-md border border-[#8C3B2F] bg-slate-50 p-3"
                  >
                    <h3 className="text-sm font-semibold text-slate-900">
                      {story.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {story.description}
                    </p>
                    <span
                      className="mt-2 inline-block text-xs font-semibold"
                      style={{ color: accentColor }}
                    >
                      Read Story →
                    </span>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#8C3B2F] bg-white p-4">
              <h2 className="text-xl font-bold text-slate-900">
                Report Pollution Complaint
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {complaintCategories.map((category, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -3 }}
                    className="flex items-center gap-3 rounded-md border border-[#8C3B2F] bg-slate-50 p-3 transition-all"
                  >
                    <div className="text-2xl">{category.icon}</div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {category.name}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {category.count} reports
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <button
                className="mt-4 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                style={{ backgroundColor: accentColor }}
              >
                Register a New Complaint
              </button>
            </div>
          </div>
        </div>
      </section>
      <footer className="mt-8 border-t border-[#3A3A3A] bg-[#1C1C1C] text-[#E8E1D8]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 md:grid-cols-2 md:px-6 lg:px-10">
          <div className="flex items-start gap-4">
            <div className="relative h-14 w-14 overflow-hidden rounded-full ring-1 ring-[#8C3B2F]/50">
              <Image
                src="/pcc_logo.jpg"
                alt="PCC Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#F5F0E6]">
                Pollution Control Committee
              </p>
              <p className="text-sm text-[#D8D1C9]">
                Daman & Diu and Dadra & Nagar Haveli
              </p>
              <p className="text-xs text-[#BEB7AF]">
                Government of India Portal
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#F5F0E6]">
              Important Links
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-y-2 text-sm sm:grid-cols-2">
              {navItems.map((item) => (
                <li key={`footer-${item}`}>
                  <a href="#" className="transition-colors hover:text-[#8C3B2F]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#3A3A3A] bg-[#111111]">
          <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-2 px-4 py-3 text-xs text-[#D8D1C9] md:flex-row md:px-6 lg:px-10">
            <p>Design and Development by Smart Technologies</p>
            <p>Last Update: 25/02/2026</p>
          </div>
        </div>

        <div className="border-t border-[#3A3A3A] px-4 py-3 text-center text-xs text-[#BEB7AF] md:px-6">
          Copyright © 2026 Pollution Control Committee, Daman & Diu and Dadra &
          Nagar Haveli. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

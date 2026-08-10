"use client";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const FooterItems = [
    "Home",
    "Acts and Rules",
    "Forms & Notifications",
    "E-Governance",
    "E-Seva",
    "Contact Us",
    "Complaints",
  ];
  return (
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
            <p className="text-xs text-slate-400">Government of India Portal</p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-green-400">
            Important Links
          </h2>
          <ul className="mt-3 grid grid-cols-1 gap-y-2 text-sm sm:grid-cols-2">
            {FooterItems.map((item) => (
              <li key={`footer-${item}`}>
                {item === "Home" ? (
                  <Link
                    href="/"
                    className="transition-colors duration-200 hover:text-green-400"
                  >
                    {item}
                  </Link>
                ) : item === "Acts and Rules" ? (
                  <Link
                    href="/acts-rules"
                    className="transition-colors duration-200 hover:text-green-400"
                  >
                    {item}
                  </Link>
                ) : item === "Forms & Notifications" ? (
                  <Link
                    href="/forms-notifications"
                    className="transition-colors duration-200 hover:text-green-400"
                  >
                    {item}
                  </Link>
                ) : item === "E-Governance" ? (
                  <Link
                    href="/e-governance"
                    className="transition-colors duration-200 hover:text-green-400"
                  >
                    {item}
                  </Link>
                ) : item === "E-Seva" ? (
                  <Link
                    href="https://docs.google.com/forms/d/e/1FAIpQLSdkD381tzXctV1ndnUnF1ALtBTNrTKiawtY3S71lYrFwcYp2A/viewform?pli=1"
                    target="_blank"
                    className="transition-colors duration-200 hover:text-green-400"
                  >
                    {item}
                  </Link>
                ) : item === "Contact Us" ? (
                  <Link
                    href="/contact-us"
                    className="transition-colors duration-200 hover:text-green-400"
                  >
                    {item}
                  </Link>
                ) : item === "Complaints" ? (
                  <Link
                    href="/complaints"
                    className="transition-colors duration-200 hover:text-green-400"
                  >
                    {item}
                  </Link>
                ) : (
                  <a href="#" className="transition-colors duration-200 hover:text-green-400">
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
  );
};

export default Footer;

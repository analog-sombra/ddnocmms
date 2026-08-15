"use client";

import { Dropdown, MenuProps } from "antd";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";

const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    "Home",
    // "About Us",
    "Acts and Rules",
    "Forms & Notifications",
    "E-Governance",
    "E-Seva",
    "Contact Us",
  ];

  return (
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
                {item === "Home" ? (
                  <Link
                    href="/"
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
                ) : item === "Acts and Rules" ? (
                  <a
                    href="/acts-rules"
                    className="transition-colors duration-200 hover:text-green-400"
                  >
                    {item}
                  </a>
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
              href="/admin"
              className="hidden sm:block rounded-md border border-green-500 px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-green-400 transition-colors duration-200 hover:bg-green-500/10"
            >
              Admin Login
            </a>
            <a
              href="https://ddnocmms.nic.in/"
              className="hidden sm:block rounded-md border border-green-500 px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-green-400 transition-colors duration-200 hover:bg-green-500/10"
            >
              OCMMS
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
                  {item === "Home" ? (
                    <Link
                      href="/"
                      className="block px-2 transition-colors duration-200 hover:text-green-400"
                    >
                      {item}
                    </Link>
                  ) : item === "Contact Us" ? (
                    <Link
                      href="/contact-us"
                      className="block px-2 transition-colors duration-200 hover:text-green-400"
                    >
                      {item}
                    </Link>
                  ) : item === "Forms & Notifications" ? (
                    <Link
                      href="/forms-notifications"
                      className="block px-2 transition-colors duration-200 hover:text-green-400"
                    >
                      {item}
                    </Link>
                  ) : item === "E-Seva" ? (
                    <Link
                      target="_blank"
                      href="https://docs.google.com/forms/d/e/1FAIpQLSdkD381tzXctV1ndnUnF1ALtBTNrTKiawtY3S71lYrFwcYp2A/viewform?pli=1"
                      className="block px-2 transition-colors duration-200 hover:text-green-400"
                    >
                      {item}
                    </Link>
                  ) : item === "Acts and Rules" ? (
                    <a
                      href="/acts-rules"
                      className="block px-2 transition-colors duration-200 hover:text-green-400"
                    >
                      {item}
                    </a>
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
                  href="/admin"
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
  );
};
export default NavBar;

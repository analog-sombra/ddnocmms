"use client";

import { Dropdown, MenuProps } from "antd";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";

const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    "Home",
    "About Us",
    "Acts and Rules",
    "Information",
    "E-Governance",
    "E-Citizen",
    "Contact Us",
  ];

  const navDropdownMenus: Record<string, MenuProps["items"]> = {
    // "Acts and Rules": [
    //   { key: "acts-epa", label: <a href="#">EPA Act</a> },
    //   { key: "acts-water", label: <a href="#">Water Act</a> },
    //   { key: "acts-air", label: <a href="#">Air Act</a> },
    //   {
    //     key: "acts-other",
    //     label: <a href="#">All other rules & amendments</a>,
    //   },
    // ],
    Information: [
      { key: "info-categorisation", label: <a href="#">Categorisation</a> },
      { key: "info-checklist", label: <a href="#">Checklist</a> },
      {
        key: "info-forms-notifications",
        label: <Link href="/forms-notifications">Forms & Notifications</Link>,
      },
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
        label: <Link href="/complaints">Public Grievances</Link>,
      },
    ],
  };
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
                ) : 
                item === "Home" ? (
                  <Link
                    href="/"
                    className="transition-colors duration-200 hover:text-green-400"
                  >
                    {item}
                  </Link>
                ) :
                
                item === "Contact Us" ? (
                  <Link
                    href="/contact-us"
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
  );
};
export default NavBar;

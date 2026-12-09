import React from "react";
import { DownloadIcon, RoshtaaLogo } from "./BrandAssets";

const NAV_LINKS = [
  { label: "الرئيسية", href: "#hero", active: true },
  { label: "عن روشتا", href: "#why-roshtaa", active: false },
  { label: "التخصصات", href: "#specialties", active: false },
  { label: "المميزات", href: "#how-it-works", active: false },
  { label: "الأسئلة الشائعة", href: "#faq", active: false },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FCFCFE]/90 backdrop-blur-md border-b border-[#ECEEFA]/80 transition-colors">
      <div className="animate-nav-in mx-auto max-w-[1140px] px-5 sm:px-8 h-[72px] sm:h-[78px] flex items-center justify-between gap-4">
        {/* Right side (RTL): Brand Logo */}
        <a
          href="#hero"
          className="flex items-center shrink-0"
          aria-label="Roshtaa Home"
        >
          <RoshtaaLogo variant="light" size="md" />
        </a>

        {/* Center: Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative py-1.5 text-[15px] font-bold transition-colors ${
                link.active
                  ? "text-[#050656]"
                  : "text-[#1E2258] hover:text-[#0A2CE1]"
              }`}
            >
              {link.label}
              {link.active && (
                <span
                  className="absolute bottom-0 right-0 left-0 h-[3.5px] rounded-full bg-[#D4F83D]"
                  aria-hidden="true"
                />
              )}
            </a>
          ))}
        </nav>

        {/* Left side (RTL): Download CTA Button */}
        <a
          href="#download"
          className="roshtaa-lime-btn inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-2.5 text-[14px] sm:text-[15px] font-extrabold shrink-0"
        >
          <span>حمّل التطبيق</span>
          <DownloadIcon className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
}

import React from "react";
import { RoshtaaLogo } from "./BrandAssets";
import { Reveal } from "./Reveal";

const FOOTER_LINKS = [
  { label: "الرئيسية", href: "#hero" },
  { label: "عن روشتا", href: "#why-roshtaa" },
  { label: "التخصصات", href: "#specialties" },
  { label: "الأسئلة الشائعة", href: "#faq" },
  { label: "تواصل معنا", href: "#download" },
];

const SOCIALS = [
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "#",
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="w-full rounded-t-[28px] bg-[#232227] text-white">
      <Reveal direction="up" duration={650}>
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8 pt-9 pb-7">
          {/* Top Row: 3 Zones (RTL: Socials right, Links center, Brand left) */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-7">
            {/* Right (RTL): Social Icons */}
            <div className="flex items-center gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full bg-[#E5E5EC] text-[#232227] flex items-center justify-center transition-all duration-200 hover:bg-[#D4F83D] hover:-translate-y-0.5"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Center: Inline Footer Links with Pipe Separators */}
            <nav
              aria-label="روابط التذييل"
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[14.5px] font-semibold text-[#D6D6DF]"
            >
              {FOOTER_LINKS.map((link, index) => (
                <React.Fragment key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#D4F83D] transition-colors"
                  >
                    {link.label}
                  </a>
                  {index < FOOTER_LINKS.length - 1 && (
                    <span className="text-[#5C5B66]" aria-hidden="true">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            {/* Left (RTL): Brand Logo + Arabic Tagline */}
            <a href="#hero" aria-label="Roshtaa">
              <RoshtaaLogo variant="dark" size="md" showTagline />
            </a>
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-[#3A3940]" />

          {/* Copyright */}
          <p className="text-center text-[13px] font-medium text-[#A9A9B5]">
            جميع الحقوق محفوظة ..Roshtaa 2026 ©
          </p>
        </div>
      </Reveal>
    </footer>
  );
}

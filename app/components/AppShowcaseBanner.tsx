import React from "react";
import {
  OutlineHeart,
  RoshtaaLogo,
  SparkRays,
  StoreBadges,
} from "./BrandAssets";
import { Reveal } from "./Reveal";

const PERKS = ["حجز سريع", "إدارة مواعيدك", "تنبيهات بالمواعيد"];

function PhoneMockup() {
  return (
    <div className="animate-phone-float relative w-[225px] sm:w-[248px] -rotate-[11deg] select-none transition-transform duration-300">
      {/* Outer iPhone metallic shell */}
      <div className="rounded-[36px] bg-[#0B0D14] p-[8px] shadow-[0_28px_55px_-12px_rgba(4,10,54,0.6)] ring-1 ring-white/20">
        {/* Screen */}
        <div className="overflow-hidden rounded-[29px] bg-[#F7F8FD] text-[#050656]">
          {/* Blue App Top Bar */}
          <div className="relative bg-gradient-to-b from-[#0C2CE1] to-[#1741F2] px-3.5 pt-2.5 pb-6 text-white">
            {/* Status bar + Dynamic Island */}
            <div
              dir="ltr"
              className="flex items-center justify-between text-[9px] font-semibold text-white/90 mb-2.5 px-1"
            >
              <span>9:41</span>
              <span className="h-[11px] w-[54px] rounded-full bg-[#070910]" />
              <div className="flex items-center gap-1">
                <span className="inline-block w-2.5 h-1.5 rounded-[1px] bg-white/90" />
                <span className="inline-block w-3 h-1.5 rounded-[2px] border border-white/80 bg-white/90" />
              </div>
            </div>

            {/* App Logo */}
            <div className="flex justify-center mb-3">
              <RoshtaaLogo variant="dark" size="sm" />
            </div>

            {/* Search Input Pill */}
            <div className="flex items-center justify-between rounded-full bg-white px-3 py-1.5 text-[#5A6084] shadow-sm">
              <span className="text-[10px] font-semibold">ابحث عن طبيب...</span>
              <svg
                className="w-3.5 h-3.5 text-[#0A2CE1]"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="9"
                  cy="9"
                  r="5.5"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M13.2 13.2L16.5 16.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* App Body */}
          <div className="-mt-3 rounded-t-[20px] bg-white px-3 pt-4 pb-3.5">
            {/* 4 Specialty Quick Tiles */}
            <div className="grid grid-cols-4 gap-1.5 text-center mb-3.5">
              {/* المزيد */}
              <div className="flex flex-col items-center gap-1">
                <span className="w-9 h-9 rounded-xl bg-[#E9F7F8] text-[#179FA8] flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="6" height="6" rx="1.5" />
                    <rect x="11" y="3" width="6" height="6" rx="1.5" />
                    <rect x="3" y="11" width="6" height="6" rx="1.5" />
                    <rect x="11" y="11" width="6" height="6" rx="1.5" />
                  </svg>
                </span>
                <span className="text-[8.5px] font-bold text-[#2E3460]">
                  المزيد
                </span>
              </div>

              {/* أسنان */}
              <div className="flex flex-col items-center gap-1">
                <span className="w-9 h-9 rounded-xl bg-[#FFF6E5] text-[#E69A24] flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M7 4C5 4 3.5 6 4 9C4.5 12 6 19 8 19C9.5 19 10 15 12 15C14 15 14.5 19 16 19C18 19 19.5 12 20 9C20.5 6 19 4 17 4C15 4 14 5.5 12 5.5C10 5.5 9 4 7 4Z" />
                  </svg>
                </span>
                <span className="text-[8.5px] font-bold text-[#2E3460]">
                  أسنان
                </span>
              </div>

              {/* جلدية */}
              <div className="flex flex-col items-center gap-1">
                <span className="w-9 h-9 rounded-xl bg-[#EAF9EE] text-[#28A857] flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 20C5 16.5 8 14 12 14C16 14 19 16.5 19 20" />
                  </svg>
                </span>
                <span className="text-[8.5px] font-bold text-[#2E3460]">
                  جلدية
                </span>
              </div>

              {/* باطنة وقلب */}
              <div className="flex flex-col items-center gap-1">
                <span className="w-9 h-9 rounded-xl bg-[#FDECEF] text-[#E04364] flex items-center justify-center">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 20.5C12 20.5 4 15.2 4 9.3C4 6.4 6.2 4.2 8.8 4.2C10.4 4.2 11.5 5 12 6.2C12.5 5 13.6 4.2 15.2 4.2C17.8 4.2 20 6.4 20 9.3C20 15.2 12 20.5 12 20.5Z" />
                  </svg>
                </span>
                <span className="text-[8.5px] font-bold text-[#2E3460]">
                  باطنة وقلب
                </span>
              </div>
            </div>

            {/* Doctor Featured Card */}
            <div className="rounded-2xl bg-[#EEF2FF] p-2.5 flex items-center justify-between gap-2 border border-[#E0E7FF]">
              <div className="text-right">
                <p className="text-[11px] font-extrabold text-[#050656] leading-tight">
                  د. أحمد محمد
                </p>
                <p className="text-[8.5px] font-medium text-[#525880] mt-0.5">
                  أخصائي أمراض الباطنة
                </p>
                <span className="mt-1.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[#0A2CE1] shadow-xs">
                  <svg
                    className="w-3 h-3"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 8H4M4 8L7.5 4.5M4 8L7.5 11.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              {/* Crisp Illustrated Doctor Mini Avatar */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-[#DCE6FF] to-[#C8D7FF] overflow-hidden shrink-0 flex items-end justify-center">
                <svg
                  className="w-11 h-11"
                  viewBox="0 0 48 48"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Shoulders / white lab coat */}
                  <path
                    d="M8 48C8 37.5 15 32 24 32C33 32 40 37.5 40 48H8Z"
                    fill="#FFFFFF"
                  />
                  {/* Blue shirt V */}
                  <path d="M19 32L24 41L29 32H19Z" fill="#2E6BFF" />
                  {/* Neck */}
                  <rect x="20.5" y="25" width="7" height="8" rx="3" fill="#E6B292" />
                  {/* Head */}
                  <circle cx="24" cy="18.5" r="8.5" fill="#F0C0A0" />
                  {/* Hair */}
                  <path
                    d="M15.5 17C15.5 11.5 19.3 8.5 24 8.5C28.7 8.5 32.5 11.5 32.5 17C31.2 14.2 28.4 12.8 24 12.8C19.6 12.8 16.8 14.2 15.5 17Z"
                    fill="#262938"
                  />
                  {/* Stethoscope */}
                  <path
                    d="M17.5 33.5V40C17.5 42 19 43.5 21 43.5"
                    stroke="#1C2340"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="30" cy="40.5" r="2" fill="#1C2340" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppShowcaseBanner() {
  return (
    <section id="download" className="relative py-8 sm:py-12 bg-[#FCFCFE]">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <Reveal direction="scale" duration={800}>
          <div className="relative">
            {/* Bright Lime Organic Blob Peeking Behind Bottom-Left Corner */}
            <div
              className="pointer-events-none hidden md:block absolute -bottom-3 -left-3 sm:-left-5 w-48 sm:w-64 h-44 sm:h-52 rounded-[44%_56%_48%_52%/55%_45%_55%_45%] bg-[#DAFB4D] z-0"
              aria-hidden="true"
            />

            {/* Main Rounded Royal-Blue Showcase Card */}
            <div className="relative z-10 rounded-[34px] bg-gradient-to-l from-[#1034E9] via-[#0E2FE4] to-[#0A25CB] text-white px-6 sm:px-10 lg:px-12 py-10 sm:py-12 shadow-[0_24px_54px_-16px_rgba(10,44,225,0.42)]">
              {/* Subtle decorative heart outline in top-right */}
              <OutlineHeart
                className="animate-float-slow pointer-events-none absolute top-5 right-6 w-10 h-10 text-white/20"
                strokeWidth={2}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
                {/* Right Zone (RTL): 3-Item Perks Checklist */}
                <ul className="lg:col-span-3 flex flex-row flex-wrap lg:flex-col justify-center lg:items-start gap-4 sm:gap-5">
                  {PERKS.map((perk, index) => (
                    <li key={perk}>
                      <Reveal
                        direction="right"
                        delay={140 + index * 100}
                        className="flex items-center gap-3 text-[16px] sm:text-[18px] font-bold text-white"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#D6FA41] text-[#050656] flex items-center justify-center shrink-0 shadow-sm">
                          <svg
                            className="w-3.5 h-3.5"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M3.5 8.2L6.6 11.3L12.8 4.8"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span>{perk}</span>
                      </Reveal>
                    </li>
                  ))}
                </ul>

                {/* Center Zone: Headline + Subtitle + Store Badges */}
                <Reveal
                  direction="up"
                  delay={120}
                  className="lg:col-span-6 flex flex-col items-center text-center"
                >
                  <div className="relative inline-flex items-center">
                    <h2 className="text-[30px] sm:text-[40px] lg:text-[44px] font-black leading-tight tracking-tight">
                      <span>حمّل تطبيق </span>
                      <span className="text-[#D6FA42]">روشتا</span>
                      <span> الآن</span>
                    </h2>
                    {/* 3-ray lime spark accent on left of headline */}
                    <SparkRays className="animate-spark-pulse pointer-events-none hidden sm:block absolute -top-3 -left-10 w-8 h-8" />
                  </div>

                  <p className="mt-2.5 text-[17px] sm:text-[21px] font-semibold text-white/95">
                    واستمتع بتجربة حجز أسهل وأسرع
                  </p>

                  <StoreBadges size="md" className="mt-6" />
                </Reveal>

                {/* Left Zone (RTL): Tilted Phone Mockup Overlapping Card Edges */}
                <Reveal
                  direction="up"
                  delay={240}
                  className="lg:col-span-3 flex items-center justify-center lg:-my-16"
                >
                  <PhoneMockup />
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

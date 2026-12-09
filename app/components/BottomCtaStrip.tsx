import React from "react";
import { DownloadIcon, OutlineHeart } from "./BrandAssets";
import { Reveal } from "./Reveal";

export function BottomCtaStrip() {
  return (
    <section className="relative pt-4 pb-10 sm:pb-14 bg-[#FCFCFE]">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <Reveal direction="up">
          <div className="rounded-[26px] bg-[#EBEAF8] px-6 sm:px-10 py-6 sm:py-7 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Right (RTL): Lime Pill Button */}
            <a
              href="#download"
              className="roshtaa-lime-btn inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-[17px] font-extrabold shrink-0"
            >
              <span>حمّل التطبيق</span>
              <DownloadIcon className="w-5 h-5" />
            </a>

            {/* Center: Bold Heading & Subtext */}
            <div className="text-center">
              <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#050656] leading-snug">
                اعتني بصحتك مع روشتا
              </h2>
              <p className="mt-1 text-[14.5px] sm:text-[16px] font-semibold text-[#4E5378]">
                حمّل التطبيق الآن وابدأ رحلتك نحو حياة أكثر صحة
              </p>
            </div>

            {/* Left (RTL): Royal Blue Outlined Heart */}
            <div className="hidden md:flex items-center justify-center shrink-0">
              <OutlineHeart
                className="animate-heartbeat w-12 h-12 text-[#1834D3]"
                strokeWidth={2.5}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

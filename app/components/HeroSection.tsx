import Image from "next/image";
import React from "react";
import {
  DownloadIcon,
  LimeSwoosh,
  MedicalPlus,
  OutlineHeart,
  SparkRays,
  StoreBadges,
} from "./BrandAssets";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-bl from-[#0E31E8] via-[#0A2CE1] to-[#0724C8] text-white"
    >
      {/* Layered organic royal-blue waves inside hero background */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-40 500C240 410 470 590 780 470C1060 360 1240 220 1490 280V640H-40V500Z"
          fill="#153BF2"
          fillOpacity="0.45"
        />
        <path
          d="M520 620C670 430 880 280 1160 220C1290 192 1380 185 1470 198V640H520Z"
          fill="#0620B8"
          fillOpacity="0.42"
        />
      </svg>

      {/* Decorative floating medical + and heart outlines */}
      <OutlineHeart
        className="animate-float-slow pointer-events-none absolute top-9 right-8 sm:right-14 w-11 h-11 text-white/25"
        strokeWidth={2}
      />
      <MedicalPlus className="animate-float-reverse pointer-events-none absolute top-[44%] right-[36%] w-7 h-7 text-white/20 hidden md:block" />
      <MedicalPlus className="animate-float-slow pointer-events-none absolute bottom-28 right-8 sm:right-12 w-7 h-7 text-white/25" />

      {/* Main 2-column RTL Hero Container */}
      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8 pt-10 sm:pt-12 pb-20 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-4">
          {/* Right Column in RTL (Doctor Visual) */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative flex items-end justify-center min-h-[340px] sm:min-h-[430px] lg:min-h-[470px]">
            {/* Tilted electric lime organic pill/blob behind the doctor */}
            <div
              className="animate-blob-breath pointer-events-none absolute top-[22%] right-[-8%] sm:right-[-4%] w-[320px] sm:w-[400px] lg:w-[440px] h-[200px] sm:h-[240px] rounded-[999px] bg-[#DBFB4A] -rotate-[18deg] shadow-[0_24px_50px_rgba(0,0,0,0.16)]"
              aria-hidden="true"
            />
            {/* Secondary soft royal-blue highlight curve */}
            <div
              className="pointer-events-none absolute bottom-6 left-4 w-44 h-44 rounded-full bg-[#1C46FF]/35 blur-2xl"
              aria-hidden="true"
            />

            {/* Cutout Doctor Portrait */}
            <div className="animate-doctor-in relative z-10 w-[260px] sm:w-[310px] lg:w-[345px] -mb-20 sm:-mb-24 lg:-mb-28 select-none">
              <Image
                src="/images/hero-doctor.png"
                alt="طبيبة روشتا مبتسمة"
                width={572}
                height={1115}
                priority
                className="w-full h-auto object-contain drop-shadow-[0_18px_32px_rgba(5,12,72,0.28)]"
              />
            </div>

            {/* Floating Glassmorphism Trust Badge 1: Verified Doctors */}
            <div className="animate-float-slow hidden sm:flex items-center gap-2.5 absolute top-[18%] left-0 lg:-left-2 z-20 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(5,12,72,0.22)]">
              <span className="w-8 h-8 rounded-xl bg-[#D6FA41] text-[#050656] flex items-center justify-center font-black text-sm shrink-0">
                ✓
              </span>
              <div className="text-right leading-tight">
                <p className="text-[13px] font-extrabold text-white">+500 طبيب</p>
                <p className="text-[11px] font-medium text-white/80">معتمد وموثوق</p>
              </div>
            </div>

            {/* Floating Glassmorphism Trust Badge 2: Rating */}
            <div className="animate-float-reverse hidden sm:flex items-center gap-2 absolute bottom-8 right-0 lg:-right-2 z-20 rounded-2xl bg-[#050656]/70 backdrop-blur-md border border-white/20 px-3.5 py-2 shadow-[0_12px_30px_rgba(5,12,72,0.28)]">
              <span className="text-[#D6FA41] text-base leading-none">★</span>
              <div className="text-right leading-tight">
                <p className="text-[13px] font-extrabold text-white">4.9 / 5</p>
                <p className="text-[10.5px] font-medium text-white/80">تقييم المرضى</p>
              </div>
            </div>
          </div>

          {/* Left Column in RTL (Headline, Copy & CTAs) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-center text-center lg:pl-4">
            <div
              className="animate-hero-up relative inline-flex flex-col items-center"
              style={{ animationDelay: "80ms" }}
            >
              {/* 3-ray lime spark accent at top-right of headline */}
              <SparkRays
                className="animate-spark-pulse pointer-events-none absolute -top-4 -right-8 sm:-right-11 w-8 h-8 sm:w-10 sm:h-10"
                flip
              />

              <h1 className="text-[clamp(2.35rem,4.5vw,3.85rem)] font-black leading-[1.15] tracking-tight">
                <span className="block text-white">احجز موعد طبيبك</span>
                <span className="block text-[#D6FA42] mt-1">
                  بسهولة وسرعة
                </span>
              </h1>

              {/* Hand-drawn lime curved swoosh beneath "بسهولة وسرعة" */}
              <LimeSwoosh animated className="w-44 sm:w-56 h-5 mt-1 self-end ml-2" />
            </div>

            <p
              className="animate-hero-up mt-5 text-[18px] sm:text-[22px] font-semibold text-white/95 leading-[1.55] max-w-[440px]"
              style={{ animationDelay: "200ms" }}
            >
              رعايتك الصحية أصبحت أقرب إليك
              <br />
              مع روشتا
            </p>

            {/* Primary Lime CTA Pill */}
            <div
              className="animate-hero-up mt-7"
              style={{ animationDelay: "320ms" }}
            >
              <a
                href="#download"
                className="roshtaa-lime-btn inline-flex items-center justify-center gap-3 rounded-full px-9 sm:px-11 py-4 text-[18px] sm:text-[20px] font-extrabold"
              >
                <span>حمّل تطبيق روشتا الآن</span>
                <DownloadIcon className="w-5 h-5" />
              </a>
            </div>

            {/* App Store + Google Play Badges */}
            <div
              className="animate-hero-up mt-5"
              style={{ animationDelay: "440ms" }}
            >
              <StoreBadges />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Organic S-Wave Transition into #FCFCFE page background */}
      <div className="relative z-20 w-full leading-none -mt-1">
        <svg
          className="block w-full h-[54px] sm:h-[78px]"
          viewBox="0 0 1440 110"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 32C260 112 560 95 860 58C1120 26 1310 20 1440 42V110H0V32Z"
            fill="#FCFCFE"
          />
        </svg>
      </div>
    </section>
  );
}

import React from "react";
import { LimeSwoosh, SectionHeading } from "./BrandAssets";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    number: "1",
    badgeStyle: "bg-[#0D2FE4] text-white",
    blobRadius: "rounded-[52%_48%_44%_56%/46%_54%_46%_54%]",
    title: "ابحث عن طبيبك",
    description: "من بين أفضل الأطباء والتخصصات",
    icon: (
      <svg
        className="w-11 h-11 text-[#1834D3]"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="19.5"
          r="10.5"
          stroke="currentColor"
          strokeWidth="2.8"
        />
        <path
          d="M28 27.5L36 35.5"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    number: "2",
    badgeStyle: "bg-[#D4F83D] text-[#050656]",
    blobRadius: "rounded-[45%_55%_54%_46%/52%_46%_54%_48%]",
    title: "احجز موعدك",
    description: "في الوقت المناسب لك",
    icon: (
      <svg
        className="w-11 h-11 text-[#1834D3]"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="8"
          y="11"
          width="28"
          height="24"
          rx="5"
          stroke="currentColor"
          strokeWidth="2.8"
        />
        <path d="M8 18.5H36" stroke="currentColor" strokeWidth="2.6" />
        <path
          d="M15.5 7.5V13.5M28.5 7.5V13.5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <rect x="13.5" y="22.5" width="4" height="3.5" rx="1" fill="currentColor" />
        <rect x="20" y="22.5" width="4" height="3.5" rx="1" fill="currentColor" />
        <rect x="26.5" y="22.5" width="4" height="3.5" rx="1" fill="currentColor" />
        <rect x="13.5" y="28.5" width="4" height="3.5" rx="1" fill="currentColor" />
        <rect x="20" y="28.5" width="4" height="3.5" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: "3",
    badgeStyle: "bg-[#D4F83D] text-[#050656]",
    blobRadius: "rounded-[54%_46%_48%_52%/44%_56%_44%_56%]",
    title: "تم التأكيد",
    description: "واستعد لزيارتك",
    icon: (
      <svg
        className="w-11 h-11 text-[#1834D3]"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r="13.5"
          stroke="currentColor"
          strokeWidth="2.8"
        />
        <path
          d="M16 22.3L20.3 26.6L28.5 17.8"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function StepArrow() {
  return (
    <div
      className="hidden lg:flex items-center justify-center shrink-0 text-[#6F7BB8]"
      aria-hidden="true"
    >
      <svg
        className="w-8 h-8"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M25 16H7M7 16L13.5 9.5M7 16L13.5 22.5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative pt-8 pb-16 sm:pb-24 bg-[#FCFCFE]"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <Reveal direction="up">
          <SectionHeading title="كيف تعمل روشتا؟" />
        </Reveal>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4">
          {STEPS.map((step, index) => (
            <React.Fragment key={step.number}>
              <Reveal
                direction="up"
                delay={index * 130}
                className="relative flex flex-col items-center text-center w-full max-w-[260px] lg:max-w-[235px]"
              >
                {/* Soft Organic Lavender Blob Container */}
                <div
                  className={`group relative w-full min-h-[205px] px-5 pt-9 pb-7 bg-[#EEF0FD] ${step.blobRadius} flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_-14px_rgba(10,44,225,0.16)]`}
                >
                  {/* Step Number Pill at Top */}
                  <span
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[15px] font-extrabold shadow-sm transition-transform duration-300 group-hover:scale-110 ${step.badgeStyle}`}
                  >
                    {step.number}
                  </span>

                  <div className="mb-3 transition-transform duration-300 group-hover:scale-110">
                    {step.icon}
                  </div>

                  <h3 className="text-[19px] font-extrabold text-[#050656] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] font-medium text-[#4E5378] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>

              {index < STEPS.length - 1 && (
                <Reveal direction="fade" delay={index * 130 + 70}>
                  <StepArrow />
                </Reveal>
              )}
            </React.Fragment>
          ))}

          {/* Far-Left Tilted Callout */}
          <Reveal direction="scale" delay={420}>
            <div className="mt-4 lg:mt-0 lg:mr-2 flex flex-col items-center text-center -rotate-6 shrink-0 select-none">
              <p className="text-[22px] sm:text-[25px] font-black text-[#1226A8] leading-snug">
                خطوات بسيطة
                <br />
                لصحة أفضل
              </p>
              <LimeSwoosh className="w-32 sm:w-36 h-4 mt-1" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

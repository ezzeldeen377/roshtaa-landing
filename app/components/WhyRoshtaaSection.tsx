import React from "react";
import { SectionHeading } from "./BrandAssets";
import { Reveal } from "./Reveal";

const FEATURES = [
  {
    title: "حجز سريع وسهل",
    description: "في خطوات بسيطة",
    icon: (
      <svg
        className="w-11 h-11 text-[#1834D3]"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M25.5 5L10.5 24.2H21.2L18.5 39L33.5 19.8H22.8L25.5 5Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "أفضل الأطباء",
    description: "مجموعة مختارة من الأطباء",
    icon: (
      <svg
        className="w-11 h-11 text-[#1834D3]"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Head */}
        <circle cx="22" cy="13.5" r="6.2" fill="currentColor" />
        {/* Shoulders / coat */}
        <path
          d="M9.5 35.5C9.5 28.4 15.1 23 22 23C28.9 23 34.5 28.4 34.5 35.5V37.5H9.5V35.5Z"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
          fill="#EEF0FD"
        />
        {/* Coat lapel V */}
        <path
          d="M17.5 23.8L22 30.8L26.5 23.8"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Stethoscope tube & bell */}
        <path
          d="M16 25.5V30.5C16 32.5 17.6 34 19.5 34"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="28" cy="31" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "أمان وخصوصية",
    description: "بياناتك في أمان معنا",
    icon: (
      <svg
        className="w-11 h-11 text-[#1834D3]"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M22 5.5L9.5 10.6V20.5C9.5 29.2 14.9 36.2 22 38.8C29.1 36.2 34.5 29.2 34.5 20.5V10.6L22 5.5Z"
          fill="currentColor"
        />
        <path
          d="M16.8 22.1L20.5 25.8L27.8 18.2"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "دعم على مدار الساعة",
    description: "نحن هنا لمساعدتك دائماً",
    icon: (
      <svg
        className="w-11 h-11 text-[#1834D3]"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M10.5 23V21C10.5 14.6 15.6 9.5 22 9.5C28.4 9.5 33.5 14.6 33.5 21V23"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <rect
          x="7.5"
          y="21.5"
          width="5.5"
          height="10.5"
          rx="2.75"
          fill="currentColor"
        />
        <rect
          x="31"
          y="21.5"
          width="5.5"
          height="10.5"
          rx="2.75"
          fill="currentColor"
        />
        <path
          d="M33.5 31.5V32.5C33.5 34.9 31.5 36.5 28.8 36.5H23.5"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="22" cy="36.5" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
];

export function WhyRoshtaaSection() {
  return (
    <section
      id="why-roshtaa"
      className="relative py-12 sm:py-16 bg-[#FCFCFE]"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <Reveal direction="up">
          <SectionHeading
            title="لماذا روشتا؟"
            subtitle="لأن صحتك تستحق الأفضل"
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {FEATURES.map((feature, index) => (
            <Reveal
              key={feature.title}
              direction="up"
              delay={index * 95}
              className="h-full"
            >
              <article className="roshtaa-card group h-full rounded-[22px] px-6 py-8 flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-14px_rgba(10,44,225,0.16)]">
                <div className="mb-4 flex items-center justify-center w-14 h-14 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  {feature.icon}
                </div>
                <h3 className="text-[19px] font-extrabold text-[#050656] leading-snug">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-[14px] font-medium text-[#4E5378]">
                  {feature.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

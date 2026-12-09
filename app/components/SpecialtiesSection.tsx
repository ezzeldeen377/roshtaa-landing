import React from "react";
import { SectionHeading } from "./BrandAssets";
import { Reveal } from "./Reveal";

const SPECIALTIES = [
  {
    name: "باطنة وقلب",
    doctors: "+85 طبيب",
    bg: "bg-[#FDECEF]",
    color: "text-[#E04364]",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 20.5C12 20.5 4 15.2 4 9.3C4 6.4 6.2 4.2 8.8 4.2C10.4 4.2 11.5 5 12 6.2C12.5 5 13.6 4.2 15.2 4.2C17.8 4.2 20 6.4 20 9.3C20 15.2 12 20.5 12 20.5Z" />
      </svg>
    ),
  },
  {
    name: "طب الأسنان",
    doctors: "+70 طبيب",
    bg: "bg-[#FFF6E5]",
    color: "text-[#E69A24]",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M7 4C5 4 3.5 6 4 9C4.5 12 6 19 8 19C9.5 19 10 15 12 15C14 15 14.5 19 16 19C18 19 19.5 12 20 9C20.5 6 19 4 17 4C15 4 14 5.5 12 5.5C10 5.5 9 4 7 4Z" />
      </svg>
    ),
  },
  {
    name: "جلدية وتجميل",
    doctors: "+62 طبيب",
    bg: "bg-[#EAF9EE]",
    color: "text-[#28A857]",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M5 20C5 16.5 8 14 12 14C16 14 19 16.5 19 20" />
      </svg>
    ),
  },
  {
    name: "طب الأطفال",
    doctors: "+55 طبيب",
    bg: "bg-[#E9F7F8]",
    color: "text-[#179FA8]",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M9 10.5H9.01M15 10.5H15.01M9.5 14.5C10.2 15.4 11 15.8 12 15.8C13 15.8 13.8 15.4 14.5 14.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "جراحة العظام",
    doctors: "+48 طبيب",
    bg: "bg-[#EEF0FD]",
    color: "text-[#1834D3]",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6.5 5.5A2.5 2.5 0 1 1 9 8L16 15A2.5 2.5 0 1 1 15 19.5A2.5 2.5 0 1 1 11.5 17L7 12.5A2.5 2.5 0 1 1 6.5 5.5Z" />
      </svg>
    ),
  },
  {
    name: "طب العيون",
    doctors: "+42 طبيب",
    bg: "bg-[#F3EEFF]",
    color: "text-[#6D3BE8]",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M2.5 12C4.6 7.8 8 5.5 12 5.5C16 5.5 19.4 7.8 21.5 12C19.4 16.2 16 18.5 12 18.5C8 18.5 4.6 16.2 2.5 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    name: "نساء وتوليد",
    doctors: "+60 طبيبة",
    bg: "bg-[#FFF0F6]",
    color: "text-[#D63384]",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="9" r="5" />
        <path d="M12 14V21M9 18H15" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "الصحة النفسية",
    doctors: "+38 أخصائي",
    bg: "bg-[#F4FCE3]",
    color: "text-[#5C940D]",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 3C7.6 3 4 6.4 4 10.6C4 13.4 5.5 15.8 7.8 17.1V20H16.2V17.1C18.5 15.8 20 13.4 20 10.6C20 6.4 16.4 3 12 3Z" />
        <path d="M9.5 10.5C10.5 9.2 13.5 9.2 14.5 10.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function SpecialtiesSection() {
  return (
    <section
      id="specialties"
      className="relative py-12 sm:py-16 bg-[#FCFCFE]"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <Reveal direction="up">
          <SectionHeading
            title="التخصصات الطبية"
            subtitle="اختر التخصص المناسب واحجز مع نخبة الأطباء بضغطة زر"
          />
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {SPECIALTIES.map((item, index) => (
            <Reveal
              key={item.name}
              direction="up"
              delay={index * 55}
              className="h-full"
            >
              <a
                href="#download"
                className="roshtaa-card group h-full rounded-[22px] p-5 sm:p-6 flex items-center gap-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#0A2CE1]/30 hover:shadow-[0_16px_32px_-14px_rgba(10,44,225,0.16)] active:scale-[0.98]"
              >
                <span
                  className={`w-13 h-13 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110`}
                >
                  {item.icon}
                </span>
                <div className="text-right min-w-0">
                  <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[#050656] truncate">
                    {item.name}
                  </h3>
                  <p className="text-[12.5px] font-semibold text-[#4E5378] mt-0.5">
                    {item.doctors}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

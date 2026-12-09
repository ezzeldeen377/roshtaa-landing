import React from "react";
import { Reveal } from "./Reveal";

const STATS = [
  { value: "+500", label: "طبيب واستشاري معتمد" },
  { value: "+50K", label: "موعد طبي محجوز بنجاح" },
  { value: "4.9★", label: "تقييم المرضى على المتاجر" },
  { value: "24/7", label: "دعم طبي وفني متواصل" },
];

export function StatsStrip() {
  return (
    <section
      aria-label="إحصائيات روشتا"
      className="relative -mt-4 sm:-mt-6 pb-6 sm:pb-8 bg-[#FCFCFE] z-20"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <Reveal direction="up">
          <div className="roshtaa-card rounded-[26px] px-5 sm:px-8 py-6 sm:py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 lg:divide-x lg:divide-x-reverse lg:divide-[#E5E8F7]">
            {STATS.map((stat, index) => (
              <Reveal
                key={stat.label}
                direction="up"
                delay={index * 75}
                className="flex flex-col items-center text-center px-2"
              >
                <span
                  dir="ltr"
                  className="font-brand text-[28px] sm:text-[34px] font-extrabold text-[#0A2CE1] tracking-tight leading-none"
                >
                  {stat.value}
                </span>
                <span className="mt-2 text-[13.5px] sm:text-[14.5px] font-bold text-[#4E5378]">
                  {stat.label}
                </span>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

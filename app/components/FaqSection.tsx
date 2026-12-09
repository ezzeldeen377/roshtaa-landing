"use client";

import React, { useState } from "react";
import { SectionHeading } from "./BrandAssets";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    q: "هل استخدام تطبيق روشتا لحجز المواعيد مجاني؟",
    a: "نعم، تحميل التطبيق والبحث عن الأطباء وحجز المواعيد مجاني بالكامل بدون أي رسوم إضافية، وتدفع فقط قيمة الكشف المعلنة في العيادة.",
  },
  {
    q: "كيف أعدل أو ألغي موعدي بعد الحجز؟",
    a: "يمكنك تعديل أو إلغاء موعدك في أي وقت بضغطة زر من قسم «مواعيدي» داخل التطبيق، وسيتم إشعار العيادة تلقائياً.",
  },
  {
    q: "هل جميع الأطباء في روشتا معتمدون؟",
    a: "بالتأكيد، نراجع ونوثّق التراخيص الطبية والخبرات لكل طبيب قبل انضمامه إلى منصة روشتا لضمان أعلى مستوى من الرعاية الصحية.",
  },
  {
    q: "هل يصلني تنبيه قبل موعد زيارتي؟",
    a: "نعم، يرسل لك التطبيق إشعارات تذكيرية تلقائية قبل موعدك بوقت كافٍ مع موقع العيادة على الخريطة.",
  },
  {
    q: "هل بياناتي الصحية ومعلوماتي الشخصية آمنة؟",
    a: "خصوصيتك أولويتنا القصوى؛ جميع بياناتك مشفّرة بالكامل ومحمية وفق أعلى معايير الأمان والخصوصية الرقمية.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-12 sm:py-16 bg-[#FCFCFE]">
      <div className="mx-auto max-w-[860px] px-5 sm:px-8">
        <Reveal direction="up">
          <SectionHeading
            title="الأسئلة الشائعة"
            subtitle="كل ما تحتاج معرفته عن الحجز عبر روشتا"
          />
        </Reveal>

        <div className="flex flex-col gap-3.5">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={item.q} direction="up" delay={index * 65}>
                <div
                  className={`roshtaa-card rounded-[20px] transition-colors duration-200 ${
                    isOpen ? "border-[#0A2CE1]/35 bg-white" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-right cursor-pointer"
                  >
                    <span className="text-[16px] sm:text-[17.5px] font-extrabold text-[#050656]">
                      {item.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-[#0A2CE1] text-[#D6FA41] rotate-180"
                          : "bg-[#EEF0FD] text-[#0A2CE1]"
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M5 7.5L10 12.5L15 7.5"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>

                  {/* Smooth CSS Grid-Row Accordion Transition */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-7 pb-5 text-[14.5px] sm:text-[15.5px] font-medium text-[#4E5378] leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

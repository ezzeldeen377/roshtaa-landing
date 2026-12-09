import React from "react";
import { SectionHeading } from "./BrandAssets";
import { Reveal } from "./Reveal";

const REVIEWS = [
  {
    name: "سارة محمود",
    role: "حجزت في قسم طب الأطفال",
    initials: "سم",
    quote:
      "تجربة ممتازة وسريعة جداً! حجزت موعد لابني خلال أقل من دقيقة ووصلني تنبيه قبل الموعد بساعة.",
  },
  {
    name: "أحمد عبد الله",
    role: "حجز في قسم الباطنة والقلب",
    initials: "أع",
    quote:
      "التطبيق سهل وبسيط وتقييمات الأطباء ساعدتني أختار أفضل دكتور قريب مني بدون أي تعب أو انتظار.",
  },
  {
    name: "نوران حسن",
    role: "حجزت في قسم الجلدية",
    initials: "نح",
    quote:
      "أفضل تطبيق حجز طبي جربته. قدرت أعدل موعدي بضغطة زر والدعم الفني متجاوب جداً في أي وقت.",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative py-12 sm:py-16 bg-[#FCFCFE]"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <Reveal direction="up">
          <SectionHeading
            title="ماذا يقول مرضانا؟"
            subtitle="ثقة آلاف المرضى هي سر نجاح روشتا"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {REVIEWS.map((review, index) => (
            <Reveal
              key={review.name}
              direction="up"
              delay={index * 100}
              className="h-full"
            >
              <article className="roshtaa-card h-full rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(10,44,225,0.14)]">
                <div>
                  {/* 5 Stars */}
                  <div
                    className="flex items-center gap-1 text-[#F5B301] text-lg mb-4"
                    aria-label="تقييم 5 من 5"
                  >
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>

                  <p className="text-[15px] sm:text-[15.5px] font-medium text-[#2A2E5C] leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECEEFA] flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#0A2CE1] text-[#D6FA41] font-extrabold text-[14px] flex items-center justify-center shrink-0">
                    {review.initials}
                  </span>
                  <div className="text-right">
                    <p className="text-[15px] font-extrabold text-[#050656] leading-tight">
                      {review.name}
                    </p>
                    <p className="text-[12.5px] font-medium text-[#4E5378] mt-0.5">
                      {review.role}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

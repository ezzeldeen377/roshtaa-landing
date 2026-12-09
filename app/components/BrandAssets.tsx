import React from "react";

interface RoshtaaLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

export function RoshtaaLogo({
  variant = "light",
  size = "md",
  showTagline = false,
  className = "",
}: RoshtaaLogoProps) {
  const iconSize = size === "sm" ? 26 : size === "lg" ? 42 : 34;
  const textSize =
    size === "sm"
      ? "text-[17px]"
      : size === "lg"
        ? "text-[26px]"
        : "text-[22px]";
  const textColor = variant === "dark" ? "text-white" : "text-[#0A2CE1]";

  return (
    <div
      dir="ltr"
      className={`inline-flex items-center gap-2 select-none ${className}`}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 44 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="roshtaa-lime"
            x1="4"
            y1="4"
            x2="22"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#DCFC4C" />
            <stop offset="1" stopColor="#B8F028" />
          </linearGradient>
          <linearGradient
            id="roshtaa-blue"
            x1="22"
            y1="4"
            x2="40"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1E4BFF" />
            <stop offset="1" stopColor="#0924C7" />
          </linearGradient>
        </defs>
        {/* Left lime lobe */}
        <path
          d="M22 36.5C21.2 36.5 20.4 36.1 19.6 35.4C11.4 28.4 4.5 22.3 4.5 14.3C4.5 8.5 8.9 4.2 14.4 4.2C17.8 4.2 20.6 5.9 22 8.4V36.5Z"
          fill="url(#roshtaa-lime)"
        />
        {/* Right royal blue lobe */}
        <path
          d="M22 8.4C23.4 5.9 26.2 4.2 29.6 4.2C35.1 4.2 39.5 8.5 39.5 14.3C39.5 22.3 32.6 28.4 24.4 35.4C23.6 36.1 22.8 36.5 22 36.5V8.4Z"
          fill="url(#roshtaa-blue)"
        />
        {/* Inner subtle gloss */}
        <path
          d="M14.2 7.8C11.1 7.8 8.4 10.1 8.2 13.4"
          stroke="white"
          strokeOpacity="0.45"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* ECG pulse heartbeat line */}
        <path
          d="M6.5 20.5H13.8L16.8 14.2L20.5 26.2L24.2 12.2L27.4 22.8L29.8 20.5H37.5"
          stroke={variant === "dark" ? "#232227" : "#FFFFFF"}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 20.5H13.8L16.8 14.2L20.5 26.2L24.2 12.2L27.4 22.8L29.8 20.5H37.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-brand font-extrabold tracking-tight ${textSize} ${textColor}`}
        >
          Roshtaa
        </span>
        {showTagline && (
          <span
            dir="rtl"
            className="text-[11px] font-medium text-[#C8C8D2] mt-1 text-right"
          >
            صحتك .. أولويتنا
          </span>
        )}
      </div>
    </div>
  );
}

export function DownloadIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 3.2V12.6M10 12.6L6.3 8.9M10 12.6L13.7 8.9M4 15.8H16"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StoreBadges({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const pad = size === "sm" ? "px-3.5 py-2" : "px-4 py-2.5";
  const minW = size === "sm" ? "min-w-[138px]" : "min-w-[152px]";

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-3 ${className}`}
    >
      {/* App Store Badge (First in RTL = Right side) */}
      <a
        href="#download"
        aria-label="تنزيل من App Store"
        dir="ltr"
        className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#07080D] border border-white/25 hover:border-white/55 hover:-translate-y-0.5 transition-all duration-200 text-white shadow-lg ${pad} ${minW}`}
      >
        <svg
          className="w-6 h-6 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
        </svg>
        <div className="flex flex-col text-left leading-tight">
          <span className="text-[10px] text-white/80 font-sans">تنزيل من</span>
          <span className="text-[14px] font-brand font-bold tracking-tight">
            App Store
          </span>
        </div>
      </a>

      {/* Google Play Badge (Second in RTL = Left side) */}
      <a
        href="#download"
        aria-label="احصل عليه من Google Play"
        dir="ltr"
        className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#07080D] border border-white/25 hover:border-white/55 hover:-translate-y-0.5 transition-all duration-200 text-white shadow-lg ${pad} ${minW}`}
      >
        <svg
          className="w-6 h-6 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.6 2.4C3.2 2.8 3 3.4 3 4.2V19.8C3 20.6 3.2 21.2 3.6 21.6L3.7 21.7L12.6 12.8V12.6V12.4L3.7 2.3L3.6 2.4Z"
            fill="#00D2FF"
          />
          <path
            d="M15.6 15.8L12.6 12.8V12.6V12.4L15.6 9.4L15.7 9.5L19.3 11.5C20.3 12.1 20.3 13 19.3 13.6L15.7 15.7L15.6 15.8Z"
            fill="#FFD400"
          />
          <path
            d="M15.7 15.7L12.6 12.6L3.6 21.6C3.9 22 4.5 22 5.2 21.6L15.7 15.7Z"
            fill="#FF3A44"
          />
          <path
            d="M15.7 9.5L5.2 3.6C4.5 3.2 3.9 3.2 3.6 3.6L12.6 12.6L15.7 9.5Z"
            fill="#00F076"
          />
        </svg>
        <div className="flex flex-col text-left leading-tight">
          <span className="text-[10px] text-white/80 font-sans">
            احصل عليه من
          </span>
          <span className="text-[14px] font-brand font-bold tracking-tight">
            Google Play
          </span>
        </div>
      </a>
    </div>
  );
}

export function LimeSwoosh({
  className = "w-48 h-5",
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 210 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 16.5C58 4.5 142 3.2 202 10.5"
        stroke="#D6FA41"
        strokeWidth="4.2"
        strokeLinecap="round"
        className={animated ? "animate-swoosh-draw" : undefined}
      />
    </svg>
  );
}

export function SparkRays({
  className = "w-7 h-7",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 5L10 15"
        stroke="#D6FA41"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M25 11L15 20"
        stroke="#D6FA41"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M28 24L17 25"
        stroke="#D6FA41"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OutlineHeart({
  className = "w-10 h-10",
  stroke = "currentColor",
  strokeWidth = 2.2,
}: {
  className?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22 35.8C22 35.8 5.2 25.4 5.2 14.3C5.2 8.7 9.6 4.5 14.8 4.5C18.1 4.5 20.8 6.2 22 8.7C23.2 6.2 25.9 4.5 29.2 4.5C34.4 4.5 38.8 8.7 38.8 14.3C38.8 25.4 22 35.8 22 35.8Z"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MedicalPlus({
  className = "w-7 h-7",
}: {
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 4V24M4 14H24"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <span
          className="h-[4px] w-12 sm:w-20 rounded-full bg-[#D4F83D]"
          aria-hidden="true"
        />
        <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#050656] tracking-tight leading-tight">
          {title}
        </h2>
        <span
          className="h-[4px] w-12 sm:w-20 rounded-full bg-[#D4F83D]"
          aria-hidden="true"
        />
      </div>
      {subtitle && (
        <p className="mt-2 text-[15px] sm:text-[17px] font-semibold text-[#4E5378]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

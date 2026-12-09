import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "روشتا | Roshtaa — احجز موعد طبيبك بسهولة وسرعة",
  description:
    "رعايتك الصحية أصبحت أقرب إليك مع روشتا. احجز موعدك مع أفضل الأطباء في خطوات بسيطة.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FCFCFE] text-[#050656] font-sans overflow-x-hidden selection:bg-[#D6FA41] selection:text-[#050656]">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const vazir = localFont({
  src: [
    { path: "../assets/fonts/vazir/Vazir-Thin.woff2", weight: "100", style: "normal" },
    { path: "../assets/fonts/vazir/Vazir-Light.woff2", weight: "300", style: "normal" },
    { path: "../assets/fonts/vazir/Vazir.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/vazir/Vazir-Medium.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/vazir/Vazir-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "برنامه‌ریزی و مدیریت تولید",
  description: "مرتب‌سازی تسک‌های تولید با بررسی وابستگی‌ها، فیلتر و زمان‌بندی تخمینی",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazir.className} flex min-h-screen flex-col bg-white text-gray-900 antialiased`}>
        <Header title="برنامه‌ریزی و مدیریت تولید" subtitle="ترتیب، وابستگی‌ها و زمان‌بندی تسک‌های کارگاه" />
        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
        <Footer text="Roxana Haghgoo" />
      </body>
    </html>
  );
}
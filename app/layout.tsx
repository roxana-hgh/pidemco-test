import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "برنامه‌ریزی و مدیریت تولید",
  description: "مرتب‌سازی تسک‌های تولید با بررسی وابستگی‌ها، فیلتر و زمان‌بندی تخمینی",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazirmatn.className} flex min-h-screen flex-col bg-white text-gray-900 antialiased`}>
        <Header title="برنامه‌ریزی و مدیریت تولید" subtitle="ترتیب، وابستگی‌ها و زمان‌بندی تسک‌های کارگاه" />
        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
        <Footer text="Roxana Haghgoo" />
      </body>
    </html>
  );
}
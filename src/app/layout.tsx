import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ميكروبليدنغ — البروتوكول الكامل",
  description: "إجراء احترافي - 12 خطوة أساسية - أقصى درجات الأمان - نتيجة مضمونة",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className="h-full antialiased"
    >
      <body className={`${tajawal.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}

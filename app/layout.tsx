import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "QOSYU - Цифровая Экосистема",
  description: "Uber для вторсырья в Казахстане",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        {/* Это место, куда будут вставляться твои страницы (dashboard, admin и т.д.) */}
        {children}
      </body>
    </html>
  );
}
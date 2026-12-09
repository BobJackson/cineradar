import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "影探雷达 · CineRadar — 发掘全网高分好电影与冷门遗珠",
  description:
    "聚合豆瓣、IMDb、烂番茄、TMDB 与 Metacritic 五维评分雷达，发掘全网冷门遗珠、口碑分歧佳片与跨平台共识神作。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${plusJakarta.variable} ${playfair.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#08090C] text-[#F5F2EB] antialiased selection:bg-[#E5A93C]/30 selection:text-[#F5E6C8]">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}

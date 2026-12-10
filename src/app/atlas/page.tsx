import { Suspense } from "react";
import type { Metadata } from "next";
import { AtlasPageClient } from "@/components/AtlasPageClient";
import { AtlasClientWithSearchParams } from "@/components/SearchParamsWrappers";

export const metadata: Metadata = {
  title: "世界电影地理版图 & 1950–2026 胶片时间轴 · 影探雷达 CineRadar",
  description:
    "暗金交互式世界电影地图与可横向拖拽的 1950–2026 35mm 胶片时间轴：一键点亮伊朗、北欧、阿根廷、日本、中国台湾、墨西哥、东欧等 17 大影史地理版块的高分遗珠。",
};

export default function AtlasPage() {
  return (
    <Suspense fallback={<AtlasPageClient initialRegionId="taiwan" />}>
      <AtlasClientWithSearchParams />
    </Suspense>
  );
}

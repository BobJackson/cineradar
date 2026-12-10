import type { Metadata } from "next";
import { ATLAS_REGIONS, AtlasRegionId } from "@/data/cinema-atlas";
import { AtlasPageClient } from "@/components/AtlasPageClient";

export const metadata: Metadata = {
  title: "世界电影地理版图 & 1950–2026 胶片时间轴 · 影探雷达 CineRadar",
  description:
    "暗金交互式世界电影地图与可横向拖拽的 1950–2026 35mm 胶片时间轴：一键点亮伊朗、北欧、阿根廷、日本、中国台湾、墨西哥、东欧等 17 大影史地理版块的高分遗珠。",
};

const VALID_REGIONS = new Set<string>(ATLAS_REGIONS.map((r) => r.id));

export default async function AtlasPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const sp = await searchParams;
  const initialRegionId: AtlasRegionId =
    sp.region && VALID_REGIONS.has(sp.region)
      ? (sp.region as AtlasRegionId)
      : "taiwan";

  return <AtlasPageClient initialRegionId={initialRegionId} />;
}

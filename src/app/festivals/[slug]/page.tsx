import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFestivalBySlug, RESOLVED_FESTIVALS } from "@/data/festivals";
import { FestivalDetailClient } from "@/components/FestivalDetailClient";

export function generateStaticParams() {
  return RESOLVED_FESTIVALS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const festival = getFestivalBySlug(slug);
  if (!festival) {
    return { title: "未找到电影节荣誉 · 影探雷达 CineRadar" };
  }
  return {
    title: `${festival.name}荣誉片单 (${festival.stats.count}部) · 影探雷达 CineRadar`,
    description: `${festival.description} 收录 ${festival.stats.count} 部代表佳作，平均全网综合分 ${festival.stats.avgConsensus}。`,
  };
}

export default async function FestivalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const festival = getFestivalBySlug(slug);
  if (!festival) notFound();

  return <FestivalDetailClient festival={festival} />;
}

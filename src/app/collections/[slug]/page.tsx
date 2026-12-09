import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCollectionBySlug,
  RESOLVED_COLLECTIONS,
} from "@/data/collections";
import { CollectionDetailClient } from "@/components/CollectionDetailClient";

export function generateStaticParams() {
  return RESOLVED_COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) {
    return { title: "未找到策展专题 · 影探雷达 CineRadar" };
  }
  return {
    title: `${collection.title} (${collection.issueNumber}) · 影探策展专题`,
    description: `${collection.tagline} 共精选 ${collection.stats.count} 部高分佳作，平均全网综合分 ${collection.stats.avgConsensus}。`,
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  return <CollectionDetailClient collection={collection} />;
}

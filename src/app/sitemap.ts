import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { works } from "@/data/works";

// 検索エンジンに渡すページ一覧（/sitemap.xml）。作品を足すと自動で増える。
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, priority: 1 },
    ...works.map((work) => ({
      url: `${profile.siteUrl}/works/${work.slug}`,
      priority: 0.8,
    })),
  ];
}

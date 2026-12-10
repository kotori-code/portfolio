import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

// 検索エンジンへの案内（/robots.txt）。すべてのページを見てよいことと、ページ一覧の場所を伝える。
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${profile.siteUrl}/sitemap.xml`,
  };
}

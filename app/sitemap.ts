import type { MetadataRoute } from "next";
import { LEGAL_DOCS, LEGAL_STATUS } from "@/lib/legal";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const home: MetadataRoute.Sitemap[number] = {
    url: SITE_URL,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  };
  // Legal pages are listed once they are final (drafts are kept out of search results).
  if (LEGAL_STATUS === "draft") return [home];
  return [
    home,
    { url: `${SITE_URL}/legal`, changeFrequency: "monthly", priority: 0.4 },
    ...LEGAL_DOCS.map((d) => ({ url: `${SITE_URL}/legal/${d.slug}`, changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}

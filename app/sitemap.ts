import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://lopeselio.online", changeFrequency: "monthly", priority: 1 },
    { url: "https://lopeselio.online/buildforgoa", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://lopeselio.online/blogs", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://lopeselio.online/blogs/exit-value", changeFrequency: "yearly", priority: 0.7 },
    { url: "https://lopeselio.online/two-sides", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://lopeselio.online/two-sides/android", changeFrequency: "monthly", priority: 0.5 },
    { url: "https://lopeselio.online/two-sides/support", changeFrequency: "yearly", priority: 0.4 },
    { url: "https://lopeselio.online/two-sides/privacy", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://lopeselio.online/two-sides/terms", changeFrequency: "yearly", priority: 0.3 },
  ];
}

import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { events } from "@/config/events";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const pages = ["", "/events", "/about", "/faq", "/contact", "/find"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...events.flatMap((e) => [
      { url: `${base}/events/${e.slug}`, changeFrequency: "weekly" as const, priority: 0.9 },
      { url: `${base}/tickets/${e.slug}`, changeFrequency: "weekly" as const, priority: 0.9 },
    ]),
  ];
}

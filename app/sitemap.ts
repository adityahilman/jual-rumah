import type { MetadataRoute } from "next";
import { PROPERTY, SITE_URL } from "./lib/property";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: PROPERTY.images.map((i) => `${SITE_URL}${i.src}`),
    },
  ];
}

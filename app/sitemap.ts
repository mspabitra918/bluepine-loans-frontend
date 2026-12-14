import type { MetadataRoute } from "next";
import { routes, siteConfig } from "@/config/site";
import { legalPages } from "@/data/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.values(routes),
    ...Object.keys(legalPages).map((s) => `/legal/${s}`),
  ];
  return paths.map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified: new Date(),
  }));
}

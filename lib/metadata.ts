import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Build consistent per-page metadata. */
export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
    },
  };
}

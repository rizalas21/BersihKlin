import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, locale: "id_ID", type: "website" },
  };
}

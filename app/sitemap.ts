import type { MetadataRoute } from "next";
import { getBooks } from "@/lib/content";

const base = "https://drmdnurullah.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/about/", "/books/", "/research/", "/training/", "/contact/"].map((p) => ({
    url: `${base}${p || "/"}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const books = (await getBooks()).map((b) => ({ url: `${base}/books/${b.slug}/`, changeFrequency: "yearly" as const, priority: 0.6 }));
  return [...pages, ...books];
}

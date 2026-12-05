import type { MetadataRoute } from "next";
import { getJournal, getProjects } from "@/lib/content";
import { navItems, site } from "@/lib/site";

// Built from the content files, so new posts are included automatically.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ["", ...navItems.map((item) => item.href)].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const projects: MetadataRoute.Sitemap = getProjects().map(({ meta }) => ({
    url: `${site.url}/projects/${meta.slug}`,
    lastModified: meta.date,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const journal: MetadataRoute.Sitemap = getJournal().map(({ meta }) => ({
    url: `${site.url}/journal/${meta.slug}`,
    lastModified: meta.date,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...projects, ...journal];
}

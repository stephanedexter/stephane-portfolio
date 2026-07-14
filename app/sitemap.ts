import type { MetadataRoute } from "next";
import { en } from "@/lib/i18n/en";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://stephane-portfolio.vercel.app";

const staticRoutes = [
  "",
  "/about",
  "/research",
  "/projects",
  "/publications",
  "/certifications",
  "/demos",
  "/blog",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = en.blog.articles.map((article) => ({
    url: `${siteUrl}/blog/${article.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const demoEntries: MetadataRoute.Sitemap = en.demos.items.map((demo) => ({
    url: `${siteUrl}/demos/${demo.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...blogEntries, ...demoEntries];
}

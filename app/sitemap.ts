import { MetadataRoute } from "next";
import { blogPosts } from "./content/blogPosts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = blogPosts.map((post) => post.dateModified).sort().at(-1)!;
  const pages = [
    { path: "", lastModified: latestPost },
    { path: "blog", lastModified: latestPost },
    ...blogPosts.map((post) => ({ path: "blog/" + post.slug, lastModified: post.dateModified })),
    { path: "cute-step-counter", lastModified: "2027-01-02" },
    { path: "download", lastModified: "2026-10-22" },
    { path: "support", lastModified: "2026-11-03" },
    { path: "privacy", lastModified: "2026-11-03" },
    { path: "terms", lastModified: "2026-11-03" },
  ];

  return pages.map(({ path, lastModified }) => ({
    url: "https://getfawnly.com/" + path + (path ? "/" : ""),
    lastModified: new Date(lastModified),
  }));
}

import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";
import { nav, siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/courses", ...courses.map((c) => `/courses/${c.slug}`), ...nav.map((n) => n.href), "/gallery"].map((path) => ({ url: siteUrl + path }));
}

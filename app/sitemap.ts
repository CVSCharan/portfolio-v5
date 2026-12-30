import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site-url";
import { db } from "@/src/prisma/db";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteOrigin();
  const [projects, posts] = await Promise.all([
    db.orm.public.Project.where({ isActive: true }).select("slug").all(),
    db.orm.public.BlogPost.where({ published: true }).select("slug").all(),
  ]);

  const paths = [
    "/", "/about", "/projects", "/skills", "/experience", "/resume",
    "/contact", "/blog", "/lab", "/credentials",
    ...projects.map(({ slug }) => `/projects/${encodeURIComponent(slug)}`),
    ...posts.map(({ slug }) => `/blog/${encodeURIComponent(slug)}`),
  ];

  return paths.map((path) => ({ url: new URL(path, baseUrl).href }));
}

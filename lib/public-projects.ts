import { db } from "@/src/prisma/db";

const projectSummaryFields = [
  "id", "title", "slug", "description", "category", "techStack", "imageUrl", "cachedScreenshotUrl",
] as const;

const featuredSlugs = ["ai-rag-chatbot", "qr-digital-menu", "url-shortener-monolith"] as const;
const editorialOrder = new Map<string, number>(featuredSlugs.map((slug, index) => [slug, index]));

export async function getFeaturedWork() {
  const [assistant, menu, shortener] = featuredSlugs;
  const plan = db.sql.public.project
    .select(...projectSummaryFields)
    .where((p, f) => f.and(
      f.eq(p.isActive, true),
      f.eq(p.isExperiment, false),
      f.or(
        f.eq(p.isFeatured, true),
        f.raw`${p.slug} IN (${assistant}, ${menu}, ${shortener})`.returns("pg/bool@1"),
      ),
    ))
    .orderBy((p) => p.order, { direction: "asc" })
    .orderBy((p) => p.id, { direction: "asc" })
    .build();
  const projects = await db.runtime().query(plan).toArray();

  // Preserve the CMS order among projects without a homepage position.
  return projects.sort((a, b) =>
    (editorialOrder.get(a.slug) ?? editorialOrder.size) - (editorialOrder.get(b.slug) ?? editorialOrder.size)
  );
}

export function getProjectArchive(offset: number, limit: number, tech: string | null) {
  const [assistant, menu, shortener] = featuredSlugs;
  const plan = db.sql.public.project
    .select(...projectSummaryFields)
    .where((p, f) => {
      const isPublicArchive = f.and(
        f.eq(p.isActive, true),
        f.eq(p.isFeatured, false),
        f.eq(p.isExperiment, false),
        f.raw`${p.slug} NOT IN (${assistant}, ${menu}, ${shortener})`.returns("pg/bool@1"),
      );
      return tech ? f.and(isPublicArchive, f.raw`${tech} = ANY(${p.techStack})`.returns("pg/bool@1")) : isPublicArchive;
    })
    .orderBy((p) => p.order, { direction: "asc" })
    .orderBy((p) => p.id, { direction: "asc" })
    .limit(limit)
    .offset(offset)
    .build();

  return db.runtime().query(plan).toArray();
}

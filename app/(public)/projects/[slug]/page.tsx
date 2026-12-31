import { cache } from "react";
import { db } from "@/src/prisma/db";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import { projectOgUrl } from "@/lib/og-url";

export const revalidate = 300;

const getProject = cache((slug: string) =>
  db.orm.public.Project.where({ isActive: true, slug }).first()
);

export async function generateStaticParams() {
  return db.orm.public.Project.where({ isActive: true }).select("slug").all();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project not found", robots: { index: false } };

  const description = project.description || `Details about ${project.title}`;
  return {
    title: project.title,
    description,
    alternates: { canonical: `/projects/${encodeURIComponent(slug)}` },
    openGraph: {
      title: project.title,
      description,
      url: `/projects/${encodeURIComponent(slug)}`,
      type: "article",
      images: [project.imageUrl ?? projectOgUrl(project)],
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const navigation = await db.orm.public.Project
    .where({ isActive: true, isExperiment: project.isExperiment })
    .orderBy([(p) => p.order.asc(), (p) => p.id.asc()])
    .select("title", "slug")
    .all();

  const index = navigation.findIndex((item) => item.slug === slug);
  const next = navigation[index + 1] ?? (navigation.length > 1 ? navigation[0] : undefined);
  return <ProjectDetail project={project} next={next} />;
}

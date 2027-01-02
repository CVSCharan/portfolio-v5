"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";


import { db } from "@/src/prisma/db";
import { revalidatePath } from "next/cache";

function revalidateProjectPages() {
  for (const path of ["/admin/projects", "/", "/projects", "/lab", "/skills", "/resume", "/sitemap.xml"]) {
    revalidatePath(path);
  }
  revalidatePath("/projects/[slug]", "page");
}

export async function getProjects() {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");

  return await db.orm.public.Project.orderBy((p) => p.order.asc()).all();
}

export async function addProject(data?: any) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");

  let techStackArray = data?.techStack || [];
  if (typeof data?.techStack === 'string') {
    techStackArray = data.techStack.split(',').map((s: string) => s.trim()).filter(Boolean);
  }

  let highlightsArray = data?.highlights || [];
  if (typeof data?.highlights === 'string') {
    highlightsArray = data.highlights.split(',').map((s: string) => s.trim()).filter(Boolean);
  }

  const result = await db.orm.public.Project.create({
    title: data?.title || 'New Project',
    slug: data?.slug || 'new-project-' + Date.now(),
    description: data?.description || null,
    techStack: techStackArray,
    highlights: highlightsArray,
    githubUrls: data?.githubUrls || null,
    demoUrl: data?.demoUrl || null,
    imageUrl: data?.imageUrl || null,
    isExperiment: data?.isExperiment || false,
    order: data?.order ?? 999
  });
  revalidateProjectPages();
  return result;
}

export async function updateProject(id: number, data: any) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");

  let techStackArray = data.techStack;
  if (typeof data.techStack === 'string') {
    techStackArray = data.techStack.split(',').map((s: string) => s.trim()).filter(Boolean);
  }

  let highlightsArray = data.highlights;
  if (typeof data.highlights === 'string') {
    highlightsArray = data.highlights.split(',').map((s: string) => s.trim()).filter(Boolean);
  }

  await db.orm.public.Project.where({ id }).update({
    title: data.title,
    slug: data.slug,
    description: data.description || null,
    techStack: techStackArray,
    highlights: highlightsArray,
    githubUrls: data.githubUrls || null,
    demoUrl: data.demoUrl || null,
    imageUrl: data.imageUrl || null,
    isExperiment: data.isExperiment || false
  });
  revalidateProjectPages();
}

export async function deleteProject(id: number) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");

  await db.orm.public.Project.where({ id }).delete();
  revalidateProjectPages();
}

export async function reorderProjects(updates: { id: number; order: number }[]) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");

  for (const update of updates) {
    await db.orm.public.Project.where({ id: update.id }).update({ order: update.order });
  }
  revalidateProjectPages();
}

"use server";

import { db } from "@/src/prisma/db";
import { requireAdmin } from "@/src/lib/requireAdmin";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const skillSchema = z.object({
  name: z.string().min(1).max(100),
  level: z.number().int().min(0).max(100),
  categories: z.array(z.string()).default([]),
});

export async function createSkill(data: {
  name: string;
  level: number;
  categories: string[];
}) {
  await requireAdmin();
  const validated = skillSchema.parse(data);
  await db.orm.public.Skill.create(validated);
  revalidatePath("/admin");
  revalidatePath("/admin/skills");
  revalidatePath("/skills");
  revalidatePath("/");
  revalidatePath("/resume");
}

export async function updateSkill(id: number, data: {
  name?: string;
  level?: number;
  categories?: string[];
}) {
  await requireAdmin();
  const validated = skillSchema.partial().parse(data);
  await db.orm.public.Skill.where({ id }).update(validated);
  revalidatePath("/admin");
  revalidatePath("/admin/skills");
  revalidatePath("/skills");
  revalidatePath("/");
  revalidatePath("/resume");
}

export async function deleteSkill(id: number) {
  await requireAdmin();
  await db.orm.public.Skill.where({ id }).delete();
  revalidatePath("/admin");
  revalidatePath("/admin/skills");
  revalidatePath("/skills");
  revalidatePath("/");
  revalidatePath("/resume");
}
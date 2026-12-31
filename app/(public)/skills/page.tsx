import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { db } from "@/src/prisma/db";
import { normalizeSkill, uniqueSkills } from "@/lib/portfolio-records";
import { ChapterHero } from "@/components/ChapterHero";

export const metadata = {
  alternates: { canonical: "/skills" },
  openGraph: { url: "/skills" },
  title: "Skills",
  description: "Technical skills, tools, and technologies I work with.",
};

const categoryLabels: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  dataanalyticsml: "Data analytics and machine learning",
  aiml: "AI and machine learning",
  devops: "DevOps",
  clouddevops: "Cloud and DevOps",
  programminglanguages: "Programming languages",
  versioncontrol: "Version control",
};

export default async function SkillsPage() {
  const [skills, projects] = await Promise.all([
    db.orm.public.Skill.select("name", "level", "categories").all(),
    db.orm.public.Project.where({ isActive: true, isExperiment: false }).select("techStack").all(),
  ]);

  const evidence = new Map<string, string>();
  for (const { techStack } of projects) {
    for (const tech of techStack) evidence.set(normalizeSkill(tech).toLowerCase(), tech);
  }
  const grouped = new Map<string, Map<string, string>>();
  for (const { name, categories } of uniqueSkills(skills)) {
    const normalized = name;
    if (!normalized) continue;

    for (const rawCategory of categories.length ? categories : ["Other"]) {
      const key = rawCategory.toLowerCase().replace(/[^a-z]/g, "");
      const category = categoryLabels[key] ?? rawCategory.replace(/([a-z])([A-Z])/g, "$1 $2");
      const items = grouped.get(category) ?? new Map<string, string>();
      items.set(normalized.toLowerCase(), normalized);
      grouped.set(category, items);
    }
  }

  return (
    <>
      <div className="-mx-5 md:-mx-10">
        <ChapterHero titlePrefix="Technical skills" description="Tools I work with across software development and data. Linked skills open matching projects." />
      </div>
      {grouped.size === 0 && <p className="text-muted-foreground">No skills are listed yet.</p>}
      {[...grouped].sort(([a], [b]) => a.localeCompare(b)).map(([category, items]) => (
        <section key={category} className="grid gap-3 border-t py-6 md:grid-cols-[15rem_1fr]">
          <h2 className="font-display text-xl font-bold">{category}</h2>
          <ul className="flex flex-wrap gap-2">
            {[...items].sort(([, a], [, b]) => a.localeCompare(b)).map(([key, label]) => {
              const tech = evidence.get(key);
              return <li key={key}>{tech
                ? <Link href={`/projects?${new URLSearchParams({ tech })}`} className="flex min-h-11 items-center gap-1 rounded-lg border bg-card px-3 text-sm font-semibold hover:border-secondary hover:text-secondary">{label} <ArrowUpRight size={14} aria-hidden /></Link>
                : <span className="flex min-h-11 items-center px-3 text-sm text-muted-foreground">{label}</span>}</li>;
            })}
          </ul>
        </section>
      ))}
    </>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCover } from "./ProjectCover";

export interface ProjectSummary {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  category: string | null;
  techStack: readonly string[];
  imageUrl: string | null;
  cachedScreenshotUrl: string | null;
}

export function ProjectCard({ project, compact = false, eager = false }: { project: ProjectSummary; compact?: boolean; eager?: boolean }) {
  const { title, slug, description, category, techStack } = project;
  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-secondary">
      <div className="relative aspect-[16/9] overflow-hidden border-b bg-muted">
        <ProjectCover
          project={project}
          eager={eager}
          sizes={compact
            ? "(max-width: 639px) 95vw, (max-width: 1023px) 48vw, 380px"
            : "(max-width: 767px) 95vw, (max-width: 1280px) 48vw, 590px"}
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {category && <p className="portfolio-kicker mb-2">{category}</p>}
        <h3 className="font-display text-2xl font-bold leading-tight tracking-tight">
          <Link href={`/projects/${slug}`} className="flex justify-between gap-3 after:absolute after:inset-0 hover:text-secondary">
            {title}
            <ArrowUpRight size={21} aria-hidden className="mt-0.5 shrink-0 text-secondary" />
          </Link>
        </h3>
        {description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{description}</p>}
        {techStack.length > 0 && (
          <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-5 font-mono text-xs text-muted-foreground">
            {[...new Set(techStack)].slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        )}
      </div>
    </article>
  );
}

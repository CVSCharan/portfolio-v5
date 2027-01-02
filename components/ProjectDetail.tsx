import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectCover } from "./ProjectCover";
import type { ProjectSummary } from "./ProjectCard";

interface Project extends ProjectSummary {
  fullDescription: string | null;
  role: string | null;
  timeline: string | null;
  highlights: readonly string[];
  metrics: unknown;
  githubUrls: readonly string[];
  demoUrl: string | null;
}

function getMetrics(raw: unknown): { label: string; value: string | number }[] {
  try {
    const items: unknown = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!Array.isArray(items)) return [];
    return items.filter((item) => item && typeof item.label === "string"
      && (typeof item.value === "string" || typeof item.value === "number"));
  } catch {
    return [];
  }
}

export function ProjectDetail({ project, next }: { project: Project; next?: Pick<Project, "slug" | "title"> }) {
  const metrics = getMetrics(project.metrics);
  const paragraphs = project.fullDescription?.trim().split(/\n\s*\n/) ?? [];

  return (
    <article>
      <Link href="/projects" className="portfolio-text-link"><ArrowLeft size={16} aria-hidden /> All projects</Link>
      <header className="mt-6 max-w-4xl">
        {project.category && <p className="portfolio-kicker mb-3">{project.category}</p>}
        <h1 className="portfolio-page-heading">{project.title}</h1>
        {project.description && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>}
        {(project.role || project.timeline) && (
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {project.role && <div><dt className="portfolio-kicker mb-1">Role</dt><dd>{project.role}</dd></div>}
            {project.timeline && <div><dt className="portfolio-kicker mb-1">Timeline</dt><dd>{project.timeline}</dd></div>}
          </dl>
        )}
        {(project.demoUrl || project.githubUrls.length > 0) && (
          <div className="mt-5 flex flex-wrap gap-2.5">
            {project.demoUrl && <a href={project.demoUrl} className="portfolio-button portfolio-button-primary">Live demo <ArrowUpRight size={16} aria-hidden /></a>}
            {[...new Set(project.githubUrls)].map((url, index) => (
              <a key={url} href={url} className="portfolio-button">Source code{project.githubUrls.length > 1 ? ` ${index + 1}` : ""} <ArrowUpRight size={16} aria-hidden /></a>
            ))}
          </div>
        )}
      </header>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border bg-card md:aspect-[21/9]">
        <ProjectCover project={project} sizes="(max-width: 1280px) 95vw, 1200px" eager />
      </div>

      {(paragraphs.length > 0 || project.highlights.length > 0 || metrics.length > 0 || project.techStack.length > 0) && (
        <div className="portfolio-section grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-16">
          <div className="space-y-8">
            {paragraphs.length > 0 && (
              <section>
                <h2 className="portfolio-section-title mb-4">Overview</h2>
                <div className="space-y-4 whitespace-pre-line break-words leading-relaxed text-muted-foreground">
                  {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
              </section>
            )}
            {project.highlights.length > 0 && (
              <section>
                <h2 className="portfolio-section-title mb-4">Highlights</h2>
                <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
                  {project.highlights.map((highlight, index) => <li key={index}>{highlight}</li>)}
                </ul>
              </section>
            )}
          </div>
          <aside className="space-y-8">
            {metrics.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-bold">Results</h2>
                <dl className="mt-3 grid gap-3">
                  {metrics.map(({ label, value }, index) => (
                    <div key={index} className="rounded-xl border bg-card p-4">
                      <dt className="text-sm text-muted-foreground">{label}</dt>
                      <dd className="text-xl font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {project.techStack.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-bold">Built with</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {[...new Set(project.techStack)].map((tech) => <li key={tech} className="rounded-md border bg-card px-2.5 py-1.5 font-mono text-xs">{tech}</li>)}
                </ul>
              </section>
            )}
          </aside>
        </div>
      )}

      {next && (
        <nav aria-label="More project work" className="portfolio-section">
          <p className="portfolio-kicker mb-2">Next project</p>
          <Link className="portfolio-text-link" href={`/projects/${next.slug}`}>{next.title} <ArrowUpRight size={18} aria-hidden /></Link>
        </nav>
      )}
    </article>
  );
}

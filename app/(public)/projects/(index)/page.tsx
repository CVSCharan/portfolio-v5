import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { db } from "@/src/prisma/db";
import { getFeaturedWork, getProjectArchive } from "@/lib/public-projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ChapterHero } from "@/components/ChapterHero";

export const metadata = {
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects" },
  title: "Projects",
  description: "Full-stack apps, AI tools, and open-source work by CVS Charan.",
};

const PAGE_SIZE = 9;

function archiveHref(tech: string | null, page = 1) {
  const query = new URLSearchParams();
  if (tech) query.set("tech", tech);
  if (page > 1) query.set("page", String(page));
  return query.size ? `/projects?${query}` : "/projects";
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ tech?: string | string[]; page?: string | string[] }>;
}) {
  const { tech, page } = await searchParams;
  const selectedTech = typeof tech === "string" && tech.length <= 100 ? tech : null;
  const requestedPage = typeof page === "string" ? Number(page) : 1;
  const archivePage = Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage <= 10_000
    ? requestedPage : 1;

  const [featured, archive, stacks] = await Promise.all([
    archivePage === 1 ? getFeaturedWork() : [],
    getProjectArchive((archivePage - 1) * PAGE_SIZE, PAGE_SIZE + 1, selectedTech),
    db.orm.public.Project.where({ isActive: true, isExperiment: false }).select("techStack").all(),
  ]);

  const matchingFeatured = selectedTech
    ? featured.filter((project) => project.techStack.includes(selectedTech))
    : featured;
  const counts = new Map<string, number>();
  for (const { techStack } of stacks) {
    for (const name of new Set(techStack)) {
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
  }
  const popularTech = [...counts.entries()]
    .sort(([a, aCount], [b, bCount]) => bCount - aCount || a.localeCompare(b))
    .slice(0, 8)
    .map(([name]) => name);
  if (selectedTech && !popularTech.includes(selectedTech)) popularTech.push(selectedTech);

  const filters = (
    <nav aria-label="Filter projects by technology" className="flex flex-wrap gap-2">
      {[null, ...popularTech].map((name) => (
        <Link
          key={name ?? "all"}
          href={archiveHref(name)}
          scroll={false}
          aria-current={selectedTech === name ? "true" : undefined}
          className="inline-flex min-h-11 items-center break-all rounded-lg border px-3 text-sm font-semibold hover:bg-muted aria-[current=true]:border-primary aria-[current=true]:bg-primary aria-[current=true]:text-primary-foreground"
        >
          {name ?? "All projects"}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      <div className="-mx-5 md:-mx-10">
        <ChapterHero titlePrefix="Projects" description="Full-stack applications, AI integrations, and web templates." />
      </div>

      {selectedTech && <div className="mb-8">{filters}</div>}

      {matchingFeatured.length > 0 && (
        <section aria-labelledby="featured-projects" className="border-t pt-6">
          <h2 id="featured-projects" className="portfolio-section-title mb-5">Featured work</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {matchingFeatured.slice(0, 2).map((project, index) => <ProjectCard key={project.id} project={project} eager={index === 0} />)}
          </div>
          {matchingFeatured.length > 2 && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {matchingFeatured.slice(2).map((project) => <ProjectCard key={project.id} project={project} compact />)}
            </div>
          )}
        </section>
      )}

      <section aria-labelledby="project-archive" className={matchingFeatured.length > 0 ? "portfolio-section" : "border-t pt-6"}>
        <h2 id="project-archive" className="portfolio-section-title mb-5">Project archive</h2>
        {!selectedTech && <div className="mb-6">{filters}</div>}
        {archive.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {archive.slice(0, PAGE_SIZE).map((project) => <ProjectCard key={project.id} project={project} compact />)}
          </div>
        ) : (
          <p className="text-muted-foreground">
            {matchingFeatured.length ? "No additional projects match this view." : "No projects match this view."}
            {(selectedTech || archivePage > 1) && (
              <> <Link href="/projects" className="portfolio-text-link">Reset filters</Link></>
            )}
          </p>
        )}
        {(archivePage > 1 || archive.length > PAGE_SIZE) && (
          <nav aria-label="Project archive pages" className="mt-8 flex flex-wrap items-center gap-3">
            {archivePage > 1 && (
              <Link href={archiveHref(selectedTech, archivePage - 1)} className="portfolio-button"><ArrowLeft size={16} aria-hidden /> Previous</Link>
            )}
            <span className="text-sm text-muted-foreground">Page {archivePage}</span>
            {archive.length > PAGE_SIZE && (
              <Link href={archiveHref(selectedTech, archivePage + 1)} className="portfolio-button">Next <ArrowRight size={16} aria-hidden /></Link>
            )}
          </nav>
        )}
      </section>
    </>
  );
}

import { ProjectCardSkeleton } from "@/components/ProjectCardSkeleton";
import { ChapterHero } from "@/components/ChapterHero";

export default function Loading() {
  return (
    <>
      <div className="-mx-5 md:-mx-10">
        <ChapterHero titlePrefix="Projects" description="Full-stack applications, AI integrations, and web templates." />
      </div>
      <p role="status" className="sr-only">Loading projects</p>
      <div aria-hidden="true" className="grid gap-5 border-t pt-6 md:grid-cols-2">
        <ProjectCardSkeleton />
        <ProjectCardSkeleton />
      </div>
    </>
  );
}

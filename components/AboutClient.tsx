import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ChapterHero } from "./ChapterHero";

export function AboutClient({ user }: { user: { name: string; story: string | null } | null }) {
  const story = user?.story?.trim().split(/\n\s*\n/) ?? [];

  return (
    <>
      <div className="-mx-5 md:-mx-10">
        <ChapterHero metaLabel="About" titlePrefix={user?.name ?? "CVS Charan"}
          description="My background is in data analytics. Today I build web applications that bring data and AI into everyday workflows.">
          <p className="mt-3 text-sm text-muted-foreground">Based in India</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link href="/resume" className="portfolio-button portfolio-button-primary">View résumé</Link>
            <a href="https://github.com/CVSCharan" className="portfolio-button">GitHub <ArrowUpRight size={16} aria-hidden /></a>
            <a href="https://linkedin.com/in/cvscharan" className="portfolio-button">LinkedIn <ArrowUpRight size={16} aria-hidden /></a>
          </div>
        </ChapterHero>
      </div>
      {story.length > 0 && (
        <section className="border-t pt-6">
          <h2 className="portfolio-section-title mb-4">Background</h2>
          <div className="max-w-2xl space-y-4 whitespace-pre-line text-base leading-relaxed text-muted-foreground">
            {story.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </section>
      )}
      <nav aria-label="Professional background" className="portfolio-section flex flex-wrap gap-5">
        <Link href="/experience" className="portfolio-text-link">Career history <ArrowUpRight size={16} aria-hidden /></Link>
        <Link href="/skills" className="portfolio-text-link">Technical skills <ArrowUpRight size={16} aria-hidden /></Link>
        <Link href="/credentials" className="portfolio-text-link">Credentials <ArrowUpRight size={16} aria-hidden /></Link>
      </nav>
    </>
  );
}

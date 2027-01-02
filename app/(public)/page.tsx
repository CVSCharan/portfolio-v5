import { siteOrigin } from "@/lib/site-url";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Database, Layers3, MessageSquare } from "lucide-react";
import { db } from "@/src/prisma/db";
import { uniqueExperience } from "@/lib/portfolio-records";
import { getFeaturedWork } from "@/lib/public-projects";
import { ProjectCard } from "@/components/ProjectCard";
import { AIChatbot } from "@/components/AIChatbot";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: siteOrigin() },
  description: "CVS Charan builds web applications with AI and data. Explore selected projects, engineering notes, and a portfolio assistant.",
};

export default async function HomePage() {
  const [projects, experiences, latestPost] = await Promise.all([
    getFeaturedWork(),
    db.orm.public.Experience
      .orderBy([(e) => e.order.asc(), (e) => e.id.asc()])
      .select("title", "company", "period").all(),
    db.orm.public.BlogPost.where({ published: true })
      .orderBy([(p) => p.createdAt.desc(), (p) => p.id.desc()])
      .select("title", "slug", "excerpt").first(),
  ]);

  const [experience] = uniqueExperience(experiences);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "CVS Charan",
    jobTitle: "Full-Stack Engineer",
    url: siteOrigin(),
    sameAs: ["https://github.com/CVSCharan", "https://linkedin.com/in/cvscharan"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
      <section className="portfolio-hero" aria-labelledby="home-title">
        <div className="min-w-0">
          <p className="portfolio-kicker mb-4 flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-secondary" /> Full-stack engineer · India
          </p>
          <h1 id="home-title" className="portfolio-home-heading">
            I build web apps with <span>AI and data.</span>
          </h1>
          <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-muted-foreground md:mt-6 md:text-lg">
            I’m Charan. I build product interfaces, data workflows, and tools that let people ask questions about their information.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 md:mt-8">
            <Link href="/projects" className="portfolio-button portfolio-button-primary">
              View projects <ArrowRight size={17} aria-hidden />
            </Link>
            <Link href="/resume" className="portfolio-button">View résumé</Link>
          </div>
        </div>

        <section aria-labelledby="assistant-title" className="assistant-stage">
          <div className="assistant-panel">
            <div className="assistant-top">
              <span className="assistant-icon"><MessageSquare size={19} aria-hidden /></span>
              <h2 id="assistant-title" className="font-display text-xl font-bold tracking-tight">Portfolio assistant</h2>
              <span className="assistant-example">Example</span>
            </div>
            <div className="assistant-body">
              <p className="assistant-question">How does this assistant find an answer?</p>
              <p className="assistant-answer">It searches portfolio excerpts for passages related to your question, then gives those passages to Gemini to draft a reply.</p>
              <details className="assistant-details">
                <summary><Layers3 size={16} aria-hidden /> See how it works <ChevronDown size={15} aria-hidden className="ml-auto" /></summary>
                <p>Gemini embeds the question. Postgres uses pgvector to find similar excerpts from published portfolio content. The model receives those excerpts as context.</p>
              </details>
            </div>
            <div className="assistant-bottom">
              <span className="flex items-center gap-1.5"><Database size={14} aria-hidden /> Postgres · Gemini</span>
              <AIChatbot />
            </div>
          </div>
        </section>
      </section>

      {projects.length > 0 && (
        <section className="portfolio-section" aria-labelledby="selected-work">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 id="selected-work" className="portfolio-section-title">Selected work</h2>
            <Link href="/projects" className="portfolio-text-link">All projects <ArrowUpRight size={17} aria-hidden /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.slice(0, 2).map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>
      )}

      {(experience || latestPost) && (
        <div className="portfolio-section grid gap-9 md:grid-cols-2 md:gap-14">
          {experience && (
            <section>
              <h2 className="portfolio-section-title">Recent experience</h2>
              <p className="mt-4 font-semibold">{experience.title} · {experience.company}</p>
              <p className="mt-1 text-sm text-muted-foreground">{experience.period}</p>
              <Link href="/experience" className="portfolio-text-link mt-5">Career history <ArrowUpRight size={17} aria-hidden /></Link>
            </section>
          )}
          {latestPost && (
            <section>
              <h2 className="portfolio-section-title">Latest writing</h2>
              <Link href={`/blog/${latestPost.slug}`} className="portfolio-text-link mt-4">{latestPost.title} <ArrowUpRight size={17} aria-hidden /></Link>
              {latestPost.excerpt && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{latestPost.excerpt}</p>}
            </section>
          )}
        </div>
      )}

      <section className="portfolio-section flex flex-wrap items-center justify-between gap-5">
        <div>
          <h2 className="portfolio-section-title">Get in touch</h2>
          <a href="mailto:charan.cvs@gmail.com" className="portfolio-text-link mt-2">charan.cvs@gmail.com</a>
        </div>
        <Link href="/contact" className="portfolio-button">Contact <ArrowUpRight size={17} aria-hidden /></Link>
      </section>
    </>
  );
}

"use client";

import { Download, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

/* We reuse the exact same prop types as the print template for simplicity */
import type {
  ResumeUser,
  ResumeExperience,
  ResumeEducation,
  ResumeSkill,
  ResumeCertification,
  ResumeLanguage,
  ResumeProject,
} from "./resume-templates/TemplateT1";

interface ResumeScreenViewProps {
  user: ResumeUser;
  experiences: ResumeExperience[];
  education: ResumeEducation[];
  skills: ResumeSkill[];
  certifications: ResumeCertification[];
  languages: ResumeLanguage[];
  projects: ResumeProject[];
}

export function ResumeScreenView({
  experiences,
  education,
  skills,
  certifications,
  languages,
  projects,
}: ResumeScreenViewProps) {
  /* Sorting & Grouping */
  const sortedEdu = [...education].sort((a, b) => a.order - b.order);

  // Truncate projects and certs for the screen view so we don't duplicate full pages
  const featuredProjects = [...projects].sort((a, b) => a.order - b.order).slice(0, 3);
  const featuredCerts = [...certifications].sort((a, b) => a.order - b.order).slice(0, 4);

  const skillsByCat = skills.reduce<Record<string, ResumeSkill[]>>((acc, s) => {
    const cats = s.categories?.length ? [...s.categories] : ["Other"];
    cats.forEach((cat) => {
      (acc[cat] = acc[cat] ?? []).push(s);
    });
    return acc;
  }, {});

  return (
    <div className="-mx-5 md:-mx-10 bg-background overflow-x-hidden pb-32">
      <header className="px-5 pb-9 sm:px-10 md:pb-14">
        <h1 className="portfolio-page-heading">Résumé</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Professional experience, education, and selected projects.
        </p>
        <button type="button" onClick={() => window.print()} className="portfolio-button portfolio-button-primary mt-5">
          <Download size={18} aria-hidden /> Download PDF
        </button>
      </header>

      {/* ════════════════════════════════════════════════════
          EXPERIENCE TIMELINE
      ════════════════════════════════════════════════════ */}
      <section className="px-5 sm:px-10 xl:px-16 pt-12 md:pt-20">
        <div className="max-w-4xl">
          <h2
            className="text-label text-muted-foreground mb-8"
          >
            Professional Experience
          </h2>

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div
                key={exp.id}
                className="grid grid-cols-1 md:grid-cols-[1fr_2.5fr] gap-4 md:gap-8"
              >
                <div>
                  <h3 className="text-lg font-medium text-foreground">{exp.company}</h3>
                  <p className="text-sm text-muted-foreground font-mono mt-1">{exp.period}</p>
                </div>
                <div>
                  <h4 className="text-lg text-foreground font-semibold mb-2">{exp.title}</h4>
                  {exp.description && (
                    <p className="text-base text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>
                  )}
                  {exp.highlights.length > 0 && (
                    <ul className="space-y-2">
                      {exp.highlights.map((h, idx) => (
                        <li key={idx} className="flex gap-3 text-base text-muted-foreground">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-secondary/50 shrink-0" />
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-4xl px-5 sm:px-10 xl:px-16 my-16">
        <div className="h-px bg-border w-full" />
      </div>

      {/* ════════════════════════════════════════════════════
          EDUCATION & SKILLS
      ════════════════════════════════════════════════════ */}
      <section className="px-5 sm:px-10 xl:px-16">
        <div className="max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">

          {/* Education */}
          <div>
            <h2
              className="text-label text-muted-foreground mb-8"
            >
              Education
            </h2>
            <div className="space-y-8">
              {sortedEdu.map((edu, i) => (
                <div key={edu.id}>
                  <h3 className="text-base font-semibold text-foreground">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground font-mono mt-1 mb-2">{edu.period}</p>
                  {edu.description && (
                    <p className="text-sm text-muted-foreground mb-2">{edu.description}</p>
                  )}
                  {edu.courses.length > 0 && (
                    <p className="text-sm text-muted-foreground italic">
                      Coursework: {edu.courses.join(" · ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Languages */}
          <div>
            <h2
              className="text-label text-muted-foreground mb-8"
            >
              Technical Arsenal
            </h2>
            <div className="space-y-8">
              {Object.entries(skillsByCat).map(([cat, items]) => (
                <div key={cat}>
                  <p className="text-sm font-medium text-foreground mb-3">{cat}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span key={s.id} className="badge">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {languages.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Languages</p>
                  <div className="flex flex-col gap-2">
                    {languages.map((l) => (
                      <div key={l.id} className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{l.title}</span>
                        <span className="text-sm text-muted-foreground font-mono">{l.proficiency}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl px-5 sm:px-10 xl:px-16 my-16">
        <div className="h-px bg-border w-full" />
      </div>

      {/* ════════════════════════════════════════════════════
          FEATURED PROJECTS & CREDENTIALS
      ════════════════════════════════════════════════════ */}
      <section className="px-5 sm:px-10 xl:px-16">
        <div className="max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">

          {/* Projects Teaser */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-label text-muted-foreground">
                Featured Projects
              </h2>
              <Link href="/projects" className="text-xs text-secondary hover:text-foreground font-medium flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-6">
              {featuredProjects.map((proj, i) => (
                <div key={proj.id} className="p-4 rounded-xl border border-border bg-card/30">
                  <h3 className="text-base font-semibold text-foreground mb-1">{proj.title}</h3>
                  {proj.description && (
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{proj.description}</p>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {proj.techStack.slice(0, 3).map((t) => (
                      <span key={t} className="px-2 py-0.5 text-[10px] border border-border rounded text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Teaser */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-label text-muted-foreground">
                Credentials
              </h2>
              <Link href="/credentials" className="text-xs text-secondary hover:text-foreground font-medium flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-4">
              {featuredCerts.map((cert, i) => (
                <div key={cert.id} className="flex items-center justify-between p-4 rounded-xl border border-border bg-card/30">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{cert.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{cert.issuer}</p>
                  </div>
                  {cert.url && (
                    <a href={cert.url} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${cert.title}`} className="text-muted-foreground hover:text-secondary p-1">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

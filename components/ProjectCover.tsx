import Image from "next/image";
import { ArrowRight, Database, FileText, MessageSquare, QrCode, Smartphone, SquareKanban, Link2, MousePointer2, ChartNoAxesColumnIncreasing } from "lucide-react";
import type { ProjectSummary } from "./ProjectCard";

const workflows = {
  "ai-rag-chatbot": {
    theme: "indigo",
    label: "Retrieval workflow",
    steps: [
      { text: "Question", Icon: MessageSquare },
      { text: "Find context", Icon: Database },
      { text: "Reply", Icon: FileText },
    ],
  },
  "qr-digital-menu": {
    theme: "mint",
    label: "Digital menu workflow",
    steps: [
      { text: "Scan", Icon: QrCode },
      { text: "Browse", Icon: Smartphone },
      { text: "Manage", Icon: SquareKanban },
    ],
  },
  "url-shortener-monolith": {
    theme: "indigo",
    label: "Short link workflow",
    steps: [
      { text: "Create", Icon: Link2 },
      { text: "Redirect", Icon: MousePointer2 },
      { text: "Track", Icon: ChartNoAxesColumnIncreasing },
    ],
  },
};

export function ProjectCover({
  project, sizes, eager = false,
}: {
  project: ProjectSummary;
  sizes: string;
  eager?: boolean;
}) {
  const image = project.cachedScreenshotUrl || project.imageUrl;
  if (image && !image.startsWith("https://images.unsplash.com/")) {
    return (
      <Image src={image} alt="" fill loading={eager ? "eager" : "lazy"} sizes={sizes}
        className="object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]" />
    );
  }

  const workflow = workflows[project.slug as keyof typeof workflows];
  if (!workflow) {
    return (
      <div className="project-illustration" aria-hidden="true">
        <div className="project-figure project-figure-title">
          <span className="font-display text-[clamp(1.2rem,3vw,3rem)] font-bold leading-tight tracking-tight">{project.title}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-illustration" data-theme={workflow.theme} aria-hidden="true">
      <div className="project-figure">
        <p className="mb-4 font-mono text-[clamp(0.6rem,1vw,0.8rem)] font-medium tracking-wide">{workflow.label}</p>
        <div className="flex items-center gap-1.5 sm:gap-3">
          {workflow.steps.map(({ text, Icon }, index) => (
            <div key={text} className="contents">
              {index !== 0 && <ArrowRight className="size-3 shrink-0 sm:size-4" />}
              <div className="project-figure-step">
                <Icon className="size-[clamp(1rem,2.2vw,1.9rem)]" />
                <span>{text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

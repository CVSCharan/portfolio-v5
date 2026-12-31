import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl py-14 md:py-20">
      <p className="portfolio-kicker mb-4">404</p>
      <h1 className="portfolio-page-heading">Page not found</h1>
      <p className="mt-4 text-muted-foreground">This page may have moved or been removed.</p>
      <Link href="/projects" className="portfolio-button portfolio-button-primary mt-6">
        Browse projects <ArrowRight size={16} aria-hidden />
      </Link>
    </section>
  );
}

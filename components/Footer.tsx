import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t print:hidden">
      <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-10 md:grid-cols-[1.5fr_1fr_1fr] md:px-10">
        <div>
          <Link href="/" className="font-display text-2xl font-bold tracking-tight">CVS Charan</Link>
          <p className="mt-2 text-sm text-muted-foreground">Full-stack engineer based in India</p>
        </div>
        <nav aria-label="More about Charan" className="grid grid-cols-2 gap-3 text-sm font-medium md:grid-cols-1">
          <Link href="/experience" className="hover:text-secondary">Experience</Link>
          <Link href="/skills" className="hover:text-secondary">Skills</Link>
          <Link href="/credentials" className="hover:text-secondary">Credentials</Link>
          <Link href="/lab" className="hover:text-secondary">Lab</Link>
        </nav>
        <div className="grid gap-3 text-sm font-medium">
          <a href="mailto:charan.cvs@gmail.com" className="hover:text-secondary">charan.cvs@gmail.com</a>
          <a href="https://github.com/CVSCharan" className="flex items-center gap-1 hover:text-secondary">GitHub <ArrowUpRight size={14} aria-hidden /></a>
          <a href="https://linkedin.com/in/cvscharan" className="flex items-center gap-1 hover:text-secondary">LinkedIn <ArrowUpRight size={14} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}

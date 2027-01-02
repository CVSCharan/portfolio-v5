"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Writing" },
  { href: "/resume", label: "Résumé" },
];

export function PortfolioNav() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const mobileMenu = useRef<HTMLDetailsElement>(null);

  // The browser resolves the preferred theme after hydration.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    mobileMenu.current?.removeAttribute("open");
  }, [pathname]);

  return (
    <header className="border-b print:hidden">
      <div className="mx-auto flex min-h-18 max-w-[1280px] items-center justify-between gap-2 px-5 md:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 font-display text-lg font-bold tracking-tight">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-secondary text-xs font-bold tracking-normal text-secondary-foreground">CV</span>
          CVS Charan
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map(({ href, label }) => (
            <Link key={href} href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={pathname.startsWith(href) ? "text-sm font-semibold text-secondary" : "text-sm font-semibold text-muted-foreground hover:text-foreground"}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center">
          <button type="button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme" className="grid size-11 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground">
            {mounted && resolvedTheme === "dark" ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
          </button>
          <Link href="/contact" className="hidden h-10 items-center gap-2 rounded-lg border px-3 text-sm font-semibold hover:bg-muted md:flex" aria-current={pathname === "/contact" ? "page" : undefined}>
            Contact <ArrowUpRight size={15} aria-hidden />
          </Link>
          <details ref={mobileMenu} className="relative md:hidden" onKeyDown={(event) => {
            if (event.key === "Escape" && event.currentTarget.open) {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-lg border px-3 text-sm font-semibold">Menu</summary>
            <nav aria-label="Mobile" className="absolute right-0 top-full z-30 mt-2 grid w-44 rounded-xl border bg-card p-1.5 shadow-lg">
              {[...links, { href: "/contact", label: "Contact" }].map(({ href, label }) => (
                <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
                  onClick={() => mobileMenu.current?.removeAttribute("open")}
                  className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-muted aria-[current=page]:text-secondary">
                  {label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

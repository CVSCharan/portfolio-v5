import { PageTracker } from "@/components/PageTracker";
import { PortfolioNav } from "@/components/PortfolioNav";
import { Footer } from "@/components/Footer";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="portfolio flex min-h-screen flex-col">
      <a href="#main-content" className="sr-only z-50 rounded-lg bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 print:hidden">
        Skip to content
      </a>
      <PageTracker />
      <PortfolioNav />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1280px] flex-1 px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}

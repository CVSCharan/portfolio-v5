import { siteOrigin } from "@/lib/site-url";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SuppressNextThemesWarning } from "@/components/SuppressNextThemesWarning";

/* ── Fonts ──────────────────────────────────────────── */
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ── Metadata ───────────────────────────────────────── */
const siteUrl = siteOrigin();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CVS Charan — Full-Stack Engineer",
    template: "%s · CVS Charan",
  },
  description:
    "CVS Charan builds web applications with AI and data. Explore selected projects, engineering notes, and experience.",
  keywords: [
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "AI",
    "React",
    "Portfolio",
    "CVS Charan",
  ],
  authors: [{ name: "CVS Charan" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CVS Charan",
    title: "CVS Charan — Full-Stack Engineer",
    description:
      "CVS Charan builds web applications with AI and data. Explore selected projects, engineering notes, and experience.",
  },
};

/* ── Structured data (facts shown on the site only) ─── */
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CVS Charan",
  url: siteUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${bricolage.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-[100dvh] flex flex-col bg-background text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <SuppressNextThemesWarning />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

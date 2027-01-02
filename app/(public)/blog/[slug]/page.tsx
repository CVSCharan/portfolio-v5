import { siteOrigin } from "@/lib/site-url";
import { db } from "@/src/prisma/db";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { TableOfContents } from "@/components/TableOfContents";
import { ShareButtons } from "@/components/ShareButtons";

// ISR: admin writes call revalidatePath; this is the backstop.
export const revalidate = 300;

export async function generateStaticParams() {
  const posts = await db.orm.public.BlogPost.where({ published: true }).all();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await db.orm.public.BlogPost.where({ slug, published: true }).first();
  if (!post) return { title: "Post Not Found", robots: { index: false } };

  const description = post.excerpt || "A blog post by CVS CHARAN";
  return {
    title: `${post.title} - CVS CHARAN`,
    description,
    alternates: { canonical: `/blog/${encodeURIComponent(slug)}` },
    openGraph: {
      title: post.title,
      description,
      url: `/blog/${encodeURIComponent(slug)}`,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await db.orm.public.BlogPost.where({ slug, published: true }).first();
  
  if (!post) {
    notFound();
  }

  // Fetch related posts (latest 3 excluding current)
  const relatedPosts = await db.orm.public.BlogPost
    .where({ published: true })
    .orderBy((p) => p.id.desc())
    .all()
    .then(posts => posts.filter(p => p.id !== post.id).slice(0, 3));

  // Format date
  const dateStr = post.createdAt ? new Date(post.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "";
  const postUrl = new URL(`/blog/${encodeURIComponent(post.slug)}`, siteOrigin()).href;

  return (
    <div className="-mx-5 md:-mx-10 bg-background overflow-x-hidden">
      <div className="w-full px-5 sm:px-10 xl:px-16 pb-16 md:pb-24 pt-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16 items-start">
        {/* Main Article Column */}
        <article className="max-w-3xl w-full mx-auto lg:mx-0">
          <header className="mb-12 lg:mb-16 space-y-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
                <li>
                  <Link href="/blog" className="hover:text-foreground transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <span className="opacity-50">/</span>
                </li>
                <li className="text-foreground truncate max-w-[200px] sm:max-w-[400px]" aria-current="page">
                  {post.title}
                </li>
              </ol>
            </nav>
            
            <div className="space-y-6">
              <h1 className="text-display">
                {post.title}
              </h1>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-6 border-y border-border/50">
                <div className="flex items-center gap-4 text-muted-foreground text-sm font-medium tracking-wide" style={{ fontFamily: "var(--font-geist-mono)" }}>
                  {dateStr && <span>{dateStr}</span>}
                  {post.readingTime > 0 && (
                    <>
                      <span className="hidden sm:inline">•</span>
                      <span>{post.readingTime} min read</span>
                    </>
                  )}
                </div>
                
                {/* Mobile/Inline Share Buttons */}
                <div className="lg:hidden">
                  <ShareButtons title={post.title} url={postUrl} />
                </div>
              </div>
            </div>
          </header>
          
          {/* Mobile Table of Contents */}
          <div className="lg:hidden mb-10 pb-10 border-b border-border/50">
            <TableOfContents />
          </div>

          <div className="prose-container">
            <MarkdownRenderer content={post.content || ""} />
          </div>
        </article>

        {/* Sticky Right Sidebar (Desktop only) */}
        <aside className="hidden lg:block sticky top-32 max-h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar space-y-12 pb-8">
          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div>
              <h3 className="font-semibold text-sm tracking-wide uppercase text-muted-foreground mb-6" >
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, idx) => (
                  <Link
                    key={idx}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="px-3 py-1 text-xs font-medium bg-background border border-border text-foreground rounded-full hover:bg-muted transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {post.tags && post.tags.length > 0 && <hr className="border-border/50" />}

          {/* Table of Contents */}
          <TableOfContents />

          <hr className="border-border/50" />

          {/* Share Actions */}
          <div>
            <h3 className="font-semibold text-sm tracking-wide uppercase text-muted-foreground mb-6" >
              Share Post
            </h3>
            <ShareButtons title={post.title} url={postUrl} />
          </div>
        </aside>
        </div>
      </div>

      {/* Related Content */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-border bg-background py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-10 xl:px-16 space-y-12">
            <h2 className="text-title" >More Writing</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {relatedPosts.map(rp => (
                <Link href={`/blog/${rp.slug}`} key={rp.id} className="card card-hover flex flex-col p-6 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
                  
                  <div className="space-y-3 relative z-10 flex-1">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-subtitle leading-snug group-hover:text-secondary transition-colors" >
                        {rp.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-secondary transition-all shrink-0 opacity-0 group-hover:opacity-100 -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
                    </div>
                    {rp.excerpt && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {rp.excerpt}
                      </p>
                    )}
                  </div>
                  
                  <div className="pt-6 mt-auto border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground font-medium relative z-10">
                    <span className="flex items-center gap-2">
                      <span className="group-hover:text-foreground transition-colors">Read</span>
                      {rp.readingTime > 0 && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-border" />
                          <span>{rp.readingTime} min</span>
                        </>
                      )}
                    </span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 group-hover:text-foreground transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

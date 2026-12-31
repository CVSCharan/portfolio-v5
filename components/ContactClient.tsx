"use client";

import { ArrowRight, GitFork, Link2, MapPin } from "lucide-react";
import { useState } from "react";
import { ChapterHero } from "./ChapterHero";
import { sendContactMessage } from "@/app/actions/contactActions";


export default function ContactClient() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setError(null);

    try {
      const result = await sendContactMessage({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        subject: String(formData.get("subject") ?? "") || undefined,
        message: String(formData.get("message") ?? ""),
      });
      if (result.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setError(result.error);
      }
    } catch {
      setStatus("error");
      setError("Failed to send message. Please try again later.");
    }
  }

  return (
    <div className="-mx-5 md:-mx-10 bg-background overflow-x-hidden">
      {/* ════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════ */}
      <ChapterHero
        titlePrefix="Get in touch"
        description="Email me directly or send a message using the form."
      >
        <a className="portfolio-text-link mt-4" href="mailto:charan.cvs@gmail.com">charan.cvs@gmail.com</a>
      </ChapterHero>

      {/* ════════════════════════════════════════════════════
          FORM & INFO
      ════════════════════════════════════════════════════ */}
      <section className="w-full border-t border-border px-5 sm:px-10 xl:px-16 py-16 md:py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_320px] gap-12 md:gap-16">
          
          {/* ── Contact Form ── */}
          <div
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-label text-muted-foreground">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-base placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-label text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-base placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-label text-muted-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-base placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-label text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-base placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary resize-none transition-colors"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary btn-md w-full sm:w-auto disabled:opacity-50"
                >
                  {status === "sending" ? "Sending…" : "Send Message"}
                </button>
                {status === "sent" && (
                  <p role="status" className="text-sm text-success">
                    Thanks — your message has been sent.
                  </p>
                )}
                {status === "error" && error && (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* ── Info Links ── */}
          <div
            className="flex flex-col gap-10"
          >
            <div className="space-y-3">
              <p className="text-label text-muted-foreground">Location</p>
              <div className="flex items-center gap-3 text-base text-foreground">
                <MapPin className="w-5 h-5 shrink-0 text-muted-foreground" />
                India — Remote Worldwide
              </div>
            </div>

            <div className="pt-8 border-t border-border space-y-4">
              <p className="text-label text-muted-foreground">Online</p>
              <a
                href="https://github.com/CVSCharan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-base font-medium text-foreground hover:text-secondary transition-colors"
              >
                <GitFork className="w-5 h-5 shrink-0 text-muted-foreground" />
                GitHub — CVSCharan
              </a>
              <a
                href="https://linkedin.com/in/cvscharan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-base font-medium text-foreground hover:text-secondary transition-colors"
              >
                <Link2 className="w-5 h-5 shrink-0 text-muted-foreground" />
                LinkedIn — cvscharan
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

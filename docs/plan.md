# Project Plan — CVS Charan Portfolio v5

> **Last updated:** 2026-09-13  
> See `docs/design.md` for the full design system reference.  
> See `docs/rag-chatbot.md` for the AI chatbot specification.

---

## Completed

### Foundation & Infrastructure
- [x] Next.js 16 App Router, Tailwind CSS v4, ESLint
- [x] Prisma 8 (Composer) + PostgreSQL schema
- [x] NextAuth credentials provider (Admin login)
- [x] Custom in-app analytics (`PageView` model + `PageTracker`)
- [x] Dynamic Island navbar (`DynamicIslandNav.tsx`) — Framer Motion
- [x] Typographic footer with 4-column grid + "charan" ghost text
- [x] Light/Dark mode (`next-themes`)
- [x] Custom CSS utility design system in `globals.css` (no shadcn/ui)
- [x] All public routes connected to Prisma ORM (`/`, `/about`, `/projects`, `/skills`, `/experience`, `/resume`, `/blog`, `/contact`)
- [x] Admin Dashboard — CRUD for all content types (Projects, Experience, Skills, Certifications, Languages, Education, Volunteer)
- [x] Resume page (`/resume`) with print-to-PDF, theme-switchable template
- [x] Removed: Three.js / R3F / WebGL 3D components, `react-icons`, `shadcn/ui`
- [x] Replaced `react-icons` with: SimpleIcons CDN + Lucide fallback strategy

### Design System — Home-Aligned Redesign
- [x] **Home page redesign** — Manifesto hero (clip-reveal "I build things that think."), bento grid, marquee ticker, numbered experience list
- [x] **`globals.css` Phase 1** — `prefers-reduced-motion` guard (all CSS keyframes), `.text-hero` token, `.text-page-title` token
- [x] **Home page Phase 2** — CSS gradient mesh on hero background, bento stats (`4+`, `20+`) in `text-secondary` blue, headline uses `.text-hero` class
- [x] **`AboutClient.tsx` Phase 3** — Full rewrite: ghost `02`, meta bar, clip-reveal name with blue period, animated rules, skills as editorial category rows, CTA matching home
- [x] **Footer** — Removed `/admin` link from public RESOURCES section
- [x] **Design system documented** — `docs/design.md` reflects current ground truth

### Admin & Polish (Post-Audit)
- [x] **Admin Redesign** — Migrated all CMS pages to `AdminEditCard` components with local state buffering, dirty-checking, and explicit save buttons. Functional UI overhaul with strict token usage.
- [x] **Admin Status Validation** — `AdminEditCard` buttons flash functional green "Saved!" or red "Error" upon submission.
- [x] **Reordering** — Replaced `framer-motion` drag-and-drop with Up/Down buttons in admin lists for cleaner accessibility and state management.
- [x] **CTA Consolidation** — Enforced the "Strict Diet" design principle by removing repetitive massive CTA blocks from public pages. The CTA remains on the `HomeClient` and `ProjectsClient` (to capture the "finished exploring work" moment), but nowhere else.
- [x] **Current Role Marker** — Added green "availability" status dot pattern to `ExperienceClient` for "Present" roles.
- [x] **Mobile Nav Accessibility** — Added `react-focus-lock` to `DynamicIslandNav` and `useReducedMotion` support.
- [x] **Home UX Fixes** — Fixed dead-end anchor links on capability cards, streamlined CTA density.
- [x] **Phase 8** — `PageHeader.tsx` refactor — unify the duplicated hero/meta-bar/ghost-number pattern across all pages (About, Projects, Experience, Skills, Contact, Blog) into a single reusable `ChapterHero` component to eliminate duplication debt. `PageHeader.tsx` is now strictly an admin-only component.

### Performance & SEO (Phase 9)
- [x] Core Web Vitals audit (LCP, INP, CLS)
- [x] `next/image` audit — ensure all images have explicit `sizes`
- [x] `sitemap.xml` and `robots.txt` implemented dynamically
- [x] OG image generation for social sharing (`@vercel/og`)

---

### Design System — Remaining Pages (Phases 4–7)
- [x] **Phase 4** — `experience/page.tsx` — meta bar `CAREER · 04`, ghost `04`, "The Journey." headline, stats strip, numbered list (already partially matching home style)
- [x] **Phase 5** — `SkillsClient.tsx` — meta bar `CAPABILITIES · 05`, ghost `05`, "The Arsenal." headline, simplified layout (remove complex dashboard — editorial category rows instead)
- [x] **Phase 6** — `ProjectsGrid.tsx` + `projects/page.tsx` — meta bar `SELECTED WORK · 03`, ghost `03`, "What I Build." headline, featured card + grid
- [x] **Phase 7** — `contact/page.tsx` — meta bar `CONTACT · 06`, ghost `06`, "Let's build something." headline, form

### Blog
- [x] Implemented "Load More" pagination pattern with Prisma 8 ORM for efficient scaling
- [x] Build blog content (admin → publish posts, support Markdown & Mermaid)
- [x] Blog page styling aligned to design system (Chapter 07, Typography config, grayscale code blocks, sidebar TOC, tags filtering)

### AI Chatbot — RAG (LangChain + Gemini + Pinecone)
- [x] Phase A — Install deps, Pinecone index, env vars
- [x] Phase B — `lib/rag/ingest.ts` — chunk formatters + embedding + upsert
- [x] Phase C — `lib/rag/retrieve.ts` + `app/api/chat/route.ts` — RAG + streaming
- [x] Phase D — Upgrade `AIChatbot.tsx` — real fetch, stream reader, error state
- [x] Phase E — Admin "Rebuild RAG Index" button in `/admin/settings`
- [x] Phase F — Home bento tile: "Ask about my work →" (ships LAST, after D is tested)
- **Pre-requisites:** `GOOGLE_AI_API_KEY`, `PINECONE_API_KEY`, `PINECONE_INDEX` in `.env.local`

---

### Dynamic Project Covers & OG Hardening (2026-09-12)
- [x] **Three-tier cover fallback chain** — `imageUrl` → `cachedScreenshotUrl` → `projectOgUrl()` in `projectCoverUrl()`
- [x] **Microlink screenshot helper** (`lib/microlink.ts`) — `waitUntil: networkidle0` + `waitForTimeout: 3000` to avoid JS preloader bug ("black rectangle")
- [x] **Admin-triggered screenshot regeneration** (`app/actions/screenshotActions.ts`) — never on page load
- [x] **Prisma schema** — additive `cachedScreenshotUrl String?` + `screenshotUpdatedAt DateTime?` on `Project`
- [x] **Admin UI** — "Regenerate Screenshot" button in Project form
- [x] **OG tag encoding fix** — switched from comma-joined `?tags=` to HTTP array convention `?tag=React&tag=Node`. Read with `getAll("tag")` — fixes asymmetric encode/decode bug for tags containing commas
- [x] **OG font loading hardened** — `try/catch` around gstatic fetch; `null` fonts omit from `ImageResponse`; Satori system-font fallback ensures image always renders
- [x] **OG title clamp** — `-webkit-line-clamp: 3` on title; confirmed 2-line clamp on description enforced in Satori render

### Editorial Animation Overhaul (2026-09-13)
- [x] **Motion philosophy** — replaced bouncy spring (`stiffness: 200, damping: 20`) with smooth cubic-bezier `[0.25, 0.1, 0.25, 1]` at 550ms
- [x] **Featured cards** — pure opacity dissolve (no `y` translation); deepened parallax ±8%; 120ms stagger
- [x] **FlickerNumber micro-animation** — digit-flicker on index counter (`01`, `02`…) fires once on card entry
- [x] **Featured card hover accent** — 2px left-edge `bg-secondary` line grows from bottom on hover
- [x] **Grid cards** — `scale: 0.98 → 1` + fade ("materialises"); 80ms stagger; `scale-[1.03] + brightness-105` image hover
- [x] **Filter bar + section headings** — pure opacity fade, no y-translation

### Project Detail Page (2026-09-13)
- [x] **Breadcrumb navigation** — replaced `← Selected Work` back button with `Home / Projects / [Title]` breadcrumb trail with `aria-label`, `aria-current="page"`, and responsive truncation

---

## Planned

### Design Audit — Phase 1 (Critical Fixes, 2026-09-25)
- [x] **Stale meta copy** — corrected `2024 · India` → `2026 · India` in HomeClient hero meta bar
- [x] **Bento availability dot color** — corrected `bg-secondary` → `bg-green-500/400`. Reason: `--secondary` is theme-dependent (blue in light, neon-green in dark), so the dot rendered blue in light mode with no semantic meaning as a status indicator. Fixed to theme-independent semantic green.
- [x] **Bento tile motion** — changed `y: 18 → 0` entry animations to pure `opacity: 0 → 1` dissolve (matches established featured-card motion principle)
- [x] **Contact form** — wired to `contactActions.ts` server action with success/error state UI
- [ ] ~~Conversion funnel: CollaborateCTA to Experience + Skills~~ **REJECTED** — reverses the explicit "Home + Projects only" CTA consolidation decision
- [ ] ~~Ghost number opacity standardise to 0.06~~ **REJECTED** — audit figures (0.04/0.06) were both wrong; code confirms both components at `0.08`; no change warranted

### Design Audit — Phase 2 (UX Debt)
- [ ] Nav collapse UX — retain page context when island shrinks on scroll (verify current behaviour in browser first)
- [ ] Skill project-count badge — add "projects →" label next to bare number
- [ ] Skill icon fallback — consistent pill width when `getIcon()` returns null

### Design Audit — Phase 3 (Visual Depth — scrutinise before actioning)
- [ ] About page — avatar/photo in ChapterHero right side
- [ ] Bento grid — variable tile weights (featured project dominant), strict neutral-color only
- [ ] **Stats display numbers**: keep `text-secondary` (v3 deliberate exception); do not change unless explicitly re-decided
- [ ] Hero right-side element — **evaluate against subtraction-first restraint thesis before adding any decoration**; grain texture and floating card cluster proposals are on hold pending that assessment

### Deployment
- [ ] Vercel production deploy
- [ ] Environment variables migrated to Vercel dashboard
- [ ] Preview deployments on PR branches

---

## Decisions Log

| Date | Decision | Rationale |
|---|---|---|
| 2026-09-01 | Removed Three.js/R3F 3D hero | Too heavy, wrong aesthetic direction |
| 2026-09-01 | Removed shadcn/ui | Clashes with custom token system |
| 2026-09-01 | Replaced react-icons with SimpleIcons CDN + Lucide | Build instability (missing exports) |
| 2026-09-02 | Chose Manifesto hero + Bento grid for home | Selected from 3 design concepts |
| 2026-09-02 | Color system: 3 colors only | Audit of home page — amber/violet rejected |
| 2026-09-02 | Green dot = status exception | Universally understood semantic, not a design color |
| 2026-09-03 | Removed `/admin` from public footer | Not advertising admin route to portfolio visitors |
| 2026-09-03 | Blog stays in nav | Being built — remove only if permanently abandoned |
| 2026-09-03 | AI chatbot bento tile deferred | Mock must be replaced with real RAG before surfacing |
| 2026-09-04 | "Load More" preferred over infinite scroll | Protects footer accessibility in portfolio design |
| 2026-09-04 | Numbered pagination for Admin views | Allows explicit navigation to older records |
| 2026-09-04 | Prisma 8 SQL Builder for array overlaps | ORM lacks `.has()`; SQL builder `fns.raw` maintains typings securely |
| 2026-09-08 | Fix ghost number overlaps | Hardcoded explicit wrap padding `pr-12 md:pr-48` and opacity `0.08` across all hero titles |
| 2026-09-08 | Fix mobile admin fields | `AdminBlogForm` switched to `grid-cols-1 md:grid-cols-2` for mobile text input stacking |
| 2026-09-08 | Admin Sidebar responsive strategy | Retained `w-64` locked width as admin panel is considered desktop-first scope for now |
| 2026-09-12 | Three-tier cover fallback chain | Always renders something — manual > cached screenshot > OG card. Never a broken image. |
| 2026-09-12 | Admin-triggered screenshots only | Protects Microlink 25/day free quota; prevents live per-visitor API calls |
| 2026-09-12 | Microlink `networkidle0` + 3s wait | Fixes JS preloader "black rectangle" bug — waits for animations to finish before capture |
| 2026-09-12 | Tag params: `?tag=` repeated over `?tags=csv` | Eliminates asymmetric encode/decode bug for tags containing commas (C++, C#, etc.) |
| 2026-09-12 | OG font loading with try/catch | gstatic CDN is a live dependency; graceful fallback to system font means image always renders |
| 2026-09-13 | Smooth cubic-bezier over spring transition | Spring (stiffness 200, damping 20) felt mechanical; eased curve is invisible polish |
| 2026-09-13 | Pure opacity dissolve for featured cards | `y` translation on entry feels templated; dissolve feels editorial and authoritative |
| 2026-09-13 | Breadcrumb over back button on detail pages | Breadcrumbs provide full context and are semantically correct; back button has no ancestry signal |
| 2026-09-25 | Bento tile motion → pure opacity dissolve | `y: 18→0` on bento scroll entry violated editorial motion principle — same reason featured cards use dissolve |
| 2026-09-25 | Bento availability dot → green only | Was `bg-secondary`; root cause is theme-dependency not accent-scarcity: `--secondary` is blue in light mode, no semantic "available" meaning. Fixed to theme-independent `bg-green-500/400`. |
| 2026-09-25 | Stats numbers `text-secondary` — preserved | Audit called it a violation; rejected — it was an explicit v3 exception, signed off, confirmed live. One-accent rule governs headlines, not bento stat numbers. |
| 2026-09-25 | Ghost number opacity — no change warranted | Audit claimed 0.04 or 0.06; code verified both `HomeClient` and `ChapterHero` at `0.08`. No inconsistency existed; change reverted. |
| 2026-09-25 | CollaborateCTA additions — reverted | Added to Experience + Skills in error; reversed the "Home + Projects only" CTA rule established and reinforced multiple times. |
| 2026-09-25 | Contact form wired to server action | `action="#"` form was non-functional. Replaced with `contactActions.ts` + success/error UI. Sends via Resend if `RESEND_API_KEY` set; dev-console fallback otherwise. |
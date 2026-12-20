# Portfolio Client v5

Fifth iteration of my personal portfolio: a database-driven, AI-augmented web application built to showcase full-stack engineering, data analytics, and LLM integration.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Proxy instead of Middleware) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + design tokens |
| Animation | Framer Motion |
| Icons | Lucide React |
| Typography | Bricolage Grotesque (Display) · Plus Jakarta Sans (UI) · Geist Mono |
| Database | PostgreSQL (Neon serverless) with pgvector |
| ORM | Prisma 8 (`@prisma/orm-postgres`), contract-first |
| Auth | NextAuth (credentials, bcrypt, JWT sessions) |
| AI | LangChain.js · Gemini 1.5 Flash (chat) · `gemini-embedding-001` (embeddings) |
| Testing | Vitest + Testing Library · Playwright |
| Deployment | Vercel |

## Architecture & Features

### 1. Database-Driven Content
Every page is driven by PostgreSQL. No hardcoded data in components.

**Models (13):** `Admin`, `User`, `Project`, `Experience`, `Skill`, `Education`, `BlogPost`, `Certification`, `Language`, `VolunteerWork`, `PageView`, `ResumeSection`, `ResumeSettings`

**Project model fields:**
- Core: `title`, `slug`, `description`, `category`, `order`, `isActive`, `isFeatured`, `isExperiment`
- Rich content: `fullDescription`, `highlights[]`, `role`, `timeline`
- Media: `imageUrl`, `cachedScreenshotUrl`, `githubUrls[]`, `demoUrl`
- Stack: `techStack[]`
- Impact: `metrics: Json?` with a `[{ label, value }]` shape, rendered only when real data exists

### 2. v5 Design System
All pages share one structural vocabulary:
- Full-bleed wrapper: `-mx-5 md:-mx-10`
- Ghost section numbers at `opacity: 0.04`
- Meta bar: section label left, chapter number right, `border-b border-border`
- Headline with clip-reveal (`animate`, not `whileInView`), accent rule with `scaleX` reveal
- Exactly three colors plus a status green, with the accent reserved for single moments per section

Motion presets live in `lib/motion.ts` (`useMotionPresets`) and collapse to no-ops when the user prefers reduced motion.

### 3. Project Detail Pages (`/projects/[slug]`)
Each project page is an editorial case study:
- **At-a-Glance strip** computed from existing data (stack count, category, status)
- **The Brief**: `fullDescription` split on blank lines into Problem + Approach columns
- **Impact Metrics** only when `metrics` holds real data
- **Key Highlights**, **Tech Stack** grouped by inferred category, and **Next Project** walking canonical `order ASC`

### 4. Admin Panel (`/admin`)
Content management for every model. Access is layered:
- `proxy.ts` redirects unauthenticated visitors away from `/admin/*` (optimistic cookie check)
- The `(admin)` layout verifies the session server-side before rendering
- Every mutating server action calls `requireAdmin()`

### 5. AI Chatbot (RAG)
Floating chat widget backed by Gemini, LangChain.js, and Postgres pgvector:
- Retrieves context with cosine-similarity queries through Prisma's raw SQL plans
- Streams answers from `/api/chat`, rate-limited (Upstash Redis when configured, bounded in-memory fallback otherwise)
- Admin Settings has a one-click "Rebuild RAG Index" action to sync the DB into embeddings
- Also surfaced on the home page as a bento tile

### 6. Custom Analytics
`<PageTracker />` logs path, referrer, and user agent into `PageView` on route changes. Zero external dependencies. The ingest endpoint checks same-origin, skips bots, validates input, and is rate-limited.

### 7. The Lab (`/lab`)
Space for work in progress. Projects marked `isExperiment` route here instead of the main grid.

### 8. Resume Page (`/resume`)
Dual layout: a screen-optimized view matching the site's aesthetic (`ResumeScreenView`) and a print-optimized A4 document (`TemplateT1`). Tailwind `@media print` utilities switch between them on "Download PDF" or `Cmd+P`.

### 9. Credentials ("Trophy Room")
`/credentials` lists every seeded certification in the monochrome style, and `/about` shows a teaser linking to the full list.

## Rendering

- Public pages are statically rendered. `/projects/[slug]` and `/blog/[slug]` use `generateStaticParams` plus ISR (`revalidate = 300`), and admin writes call `revalidatePath` so edits appear immediately.
- Admin routes are dynamic and session-gated.

## Database & Migrations

`src/prisma/contract.prisma` is the single source of truth. The contract is emitted, and migrations are planned from it:

```bash
npx prisma contract emit                      # regenerate contract.json / contract.d.ts
npx prisma migration plan --name <slug>        # scaffold a migration from contract changes
npx prisma db migrate                         # apply planned migrations
```

## Local Development

```bash
bun install          # or npm ci
npx prisma contract emit
bun dev              # or npm run dev
```

Environment variables (`.env`):

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | yes | PostgreSQL connection string |
| `NEXTAUTH_SECRET` / `NEXTAUTH_URL` | yes | Session signing and base URL |
| `NEXT_PUBLIC_SITE_URL` | yes in prod | Canonical URL for metadata, sitemap, OG images |
| `GITHUB_PAT` | optional | GitHub API access for repo tooling |
| `GOOGLE_AI_API_KEY` | for the chatbot | Gemini chat + embeddings |
| `UPSTASH_REDIS_REST_URL` / `_TOKEN` | optional | Distributed rate limiting |
| `RESEND_API_KEY` / `CONTACT_TO_EMAIL` | optional | Contact form delivery |
| `MICROLINK_API_KEY` | optional | Project screenshots |

## Testing & CI

```bash
npm run lint          # eslint .
npx tsc --noEmit      # typecheck
npm run test          # Vitest unit tests
npx playwright test   # e2e against a production build
```

GitHub Actions runs lint, typecheck, unit tests, and Playwright on every push and pull request to `main`.

## Key Files

```
src/prisma/
  contract.prisma     # Source of truth for all models
  contract.json       # Auto-generated, do not edit
  contract.d.ts       # Auto-generated, do not edit
  db.ts               # Prisma runtime instance

src/actions/
  projects.ts         # Validated (zod) project writes, requireAdmin-guarded
  blogs.ts            # Validated blog writes
  experiences.ts      # Experience writes
  skills.ts           # Skill writes

src/lib/
  auth.ts             # NextAuth options
  requireAdmin.ts     # Server-side session guard for actions
  motion.ts           # Shared motion presets
  rate-limit.ts       # Upstash / in-memory rate limiter

proxy.ts              # Optimistic /admin redirect

components/
  ProjectDetailClient.tsx   # Project case study page
  ProjectsClient.tsx        # Projects grid page
  AboutClient.tsx           # About page
  ExperienceClient.tsx      # Experience page

app/actions/          # Admin server actions (CRUD per model)
app/api/              # auth, chat, analytics, OG image routes
```

Local helper scripts live in `scripts/` and `scratch/`, which are gitignored.

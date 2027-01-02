# Design System — CVS Charan Portfolio v5

> **Last updated:** 2026-09-25 (design audit — Phase 1 fixes: stale copy, color violations, conversion funnel, motion alignment)  
> **Source of truth for:** color, typography, layout patterns, page structure, component tokens

---

## Aesthetic Direction

**Inspired by:** Sarvam AI — clean, editorial, monochromatic, typographic.  
**Design language:** "The same book" — every page reads as a chapter of the same publication. Ghost section numbers (`01`–`06`), meta bars, clip-reveal headlines, and thin `h-px` rules create a consistent editorial DNA.

**What it is NOT:** colorful, card-heavy, gradient-saturated. Visual richness comes from typography scale, whitespace, motion, and structure — not color quantity.

---

## Color System

Exactly **3 design colors + 1 status exception**. No others may be introduced without a documented decision.

| Token | Light | Dark | Usage rule |
|---|---|---|---|
| `--foreground` | `#09090b` | `#fafafa` | All headings, primary text |
| `--muted-foreground` | `#71717a` | `#a1a1aa` | Body copy, labels, dates, secondary text |
| `--secondary` | `#2563eb` | `#39ff14` | **ONE accent word per section** — headline highlight, hover states, active links. Never backgrounds. |
| `--border` | `#e4e4e7` | `#27272a` | All dividers, card borders, `h-px` rules |
| `bg-muted/20–25` | `~f4f4f5 @22%` | — | Deprecated (caused "muddy white" issue). Use fully transparent + borders instead. |
| **Status green** | `#22c55e` | `#4ade80` | **Exception: pulsing availability dot only.** Never text, never backgrounds, never decorative use. |

### Design decisions confirmed and preserved (Audit 2026-09-25)

**Stats numbers (`4+`, `20+`) in `text-secondary` — deliberate exception, not a violation.**
Coloring these stats with `text-secondary` was explicitly proposed and signed off during the v3 Home-Aligned redesign as one of two highest-impact, lowest-risk tweaks. It was confirmed live in dark mode. The new audit's claim that this "violates the one-accent rule" was considered and rejected — the one-accent rule governs hero headlines; a bento stat number is a different semantic category. Do not change without a fresh explicit decision.

**Status dot `bg-secondary` → status green — correct fix, correct reasoning:**
The status dot in the bento tile was using `bg-secondary` (`#2563eb` light / `#39ff14` dark). The problem is not accent-scarcity; it is that `--secondary` is theme-dependent, so the dot renders **blue** in light mode — which carries no semantic "available/online" meaning. Fixed to `bg-green-500` / `bg-green-400` (theme-independent semantic green), matching the hero nav dot and the experience row marker. The established status-green exception covers this.

**`--secondary` radial gradient blobs on bento tiles** — permitted at `opacity ≤ 0.12` as a ghost hint, not a colour statement.

### The "one blue word" principle
Each page gets exactly one accent moment in its hero headline:
- Home `01` → `"that think."` in blue
- About `02` → `"CVS Charan."` — the period is blue
- Projects `03` → `"I Build."` in blue  
- Experience `04` → `"Journey."` in blue
- Skills `05` → `"Arsenal."` in blue
- Contact `06` → `"something."` in blue

---

## Typography

**2 fonts only. No others.**

| Font | Variable | Role |
|---|---|---|
| `Bricolage Grotesque` | `var(--font-bricolage)` | All display/heading text — `h1`, `h2`, `h3`, ghost numbers |
| `Plus Jakarta Sans` | `var(--font-plus-jakarta)` | All UI text — body, labels, buttons, badges |
| `Geist Mono` | `var(--font-geist-mono)` | Code, monospaced dates/periods only |

### Type scale (defined in `globals.css`)

| Class | Size | Line Height | Letter Spacing | Use |
|---|---|---|---|---|
| `.text-hero` | `clamp(3rem, 10vw, 9rem)` | `0.9` | `-0.035em` | Home page hero only |
| `.text-page-title` | `clamp(2.5rem, 7vw, 5.5rem)` | `0.95` | `-0.03em` | Inner page heroes (`/about`, `/experience`, etc.) |
| `.text-display` | `clamp(2.75rem, 6vw+0.5rem, 5.5rem)` | `1.05` | `-0.03em` | Massive stats, numbers (`4+`, `20+`) |
| `.text-headline` | `clamp(1.875rem, 3.5vw, 2.75rem)` | `1.15` | `-0.025em` | Section headings ("The Journey.", "What I Know.") |
| `.text-title` | `clamp(1.25rem, 2vw, 1.5rem)` | `1.2` | `-0.02em` | Card titles and prominent sub-headings |
| `.text-subtitle` | `1.125rem` | `1.5` | `-0.01em` | List items and minor headers |
| `.text-label` | `0.6875rem` | — | `0.1em` | ALL section labels — uppercase tracked, muted |
| Body | `16px / 1rem` | `1.65` | — | Default — set on `body` |

---

## Layout Architecture

### Layout container (`app/(public)/layout.tsx`)
```
<main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-10 pt-28 pb-20">
  {children}
</main>
```
- `max-w-6xl` constrains content width
- `px-5 md:px-10` is the horizontal padding
- `pt-28` offsets the floating nav

### Full-bleed page pattern
All public pages (home, about, experience, skills, contact) break out of the layout's horizontal padding using:
```tsx
<div className="-mx-5 md:-mx-10 bg-background overflow-x-hidden">
```
Then each section re-applies `px-5 sm:px-10 xl:px-16`.  
Home also adds `-mt-28` to remove the top offset (hero fills viewport edge-to-edge).  
Inner pages do NOT use `-mt-28` — content sits naturally below the nav.

### Section alternation pattern
Sections no longer use `bg-muted` fractions for alternating backgrounds due to a "muddy white" appearance on light mode. All full-width sections use the default transparent/white background.
Separation is handled entirely by: `border-t border-border`.

### Ghost chapter number opacity

Both `HomeClient` (hero `01`) and `ChapterHero` (inner pages) hardcode **`opacity: 0.08`**. This is the confirmed code value — do not change without verifying both files. (An earlier audit claimed `0.04` or `0.06`; both figures were wrong; code confirmed `0.08` in both components.)

### CTA placement rule — established and locked

`CollaborateCTA` appears on **Home and Projects only**. This was settled deliberately:
- Experience, About, Skills, and Blog sidebar CTAs were all explicitly rejected for the same reason: CTA scarcity preserves impact.
- Do not add `CollaborateCTA` to any other page without explicitly deciding to reverse this rule.

---

## Page Structure Template

Every public page follows this skeleton:

```
[Full-bleed wrapper: -mx-5 md:-mx-10]

  [HERO — white bg, relative, px-5 sm:px-10 xl:px-16]
    → Ghost chapter number (absolute, top-right, 4% opacity, 22vw Bricolage)
    → Meta bar (label left · chapter right, border-b)
    → .text-page-title headline (black + ONE blue word)
    → Role/description line (muted-foreground)
    → Animated h-px rule (scaleX 0→1)
    → Body text (max-w-2xl, muted-foreground, 1.65 line-height)
    → Animated h-px rule
    → CTAs / connect buttons

  [SECTION 2 — border-t border-border, px-5 sm:px-10 xl:px-16, py-16 md:py-24]
    → Section header: text-label grey + text-headline black
    → Content (whileInView animated)

  [SECTION 3 — white, border-t border-border, same padding]
    → Section header + content

  [CTA — white, border-t border-border, same padding]
    → IDENTICAL across all pages:
       "Let's Collaborate" label
       "Have a project in mind?" headline
       Bio text
       [Get in Touch] [View Work] buttons
```

### Chapter numbers
| Route | Chapter | Ghost number |
|---|---|---|
| `/` | 01 | `01` |
| `/about` | 02 | `02` |
| `/projects` | 03 | `03` |
| `/experience` | 04 | `04` |
| `/skills` | 05 | `05` |
| `/contact` | 06 | `06` |

---

## Component Tokens (defined in `globals.css`)

### Cards
```css
.card          /* white bg, 1px border, radius-lg (14px) */
.card-hover    /* +translateY(-2px), blue box-shadow on hover */
```

### Buttons
```css
.btn           /* base — pill shape, Plus Jakarta Sans, 600 weight */
.btn-sm / .btn-md / .btn-lg   /* size variants */
.btn-primary   /* black bg, white text */
.btn-outline   /* transparent bg, border, → blue on hover */
.btn-ghost     /* transparent, muted text */
```

### Badges
```css
.badge         /* grey pill, 1px border, Plus Jakarta Sans */
.badge-accent  /* accent bg variant */
```

### Labels
```css
.text-label    /* 0.6875rem, 600w, 0.1em tracking, uppercase */
               /* Always text-muted-foreground color */
```

---

## Animation Rules

### Motion philosophy
> Motion serves the content — it must never perform itself. Animations should be invisible to the conscious eye but deeply felt as polish.

Inspired by Linear, Vercel, and Stripe — not typical portfolio templates.

### Transition config
```ts
// Used everywhere. No spring, no bounce.
const easeTransition = {
  duration: 0.55,
  ease: [0.25, 0.1, 0.25, 1], // CSS cubic-bezier equivalent
};
```

### Entry patterns by element

| Element | Pattern | Notes |
|---|---|---|
| Featured project card | `opacity: 0 → 1` only | **No y-translation.** Content does not jump. |
| Featured card stagger | `delay: index * 0.12s` | 120ms per card |
| Grid card | `opacity: 0, scale: 0.98 → 1` | Card "materialises" — microscopic grow |
| Grid card stagger | `delay: (index % 3) * 0.08s` | 80ms — readable, intentional |
| Filter bar / section headings | `opacity: 0 → 1` only | Pure dissolve, no y |
| Headlines | `reveal` — clip from bottom, `y: 105% → 0`, 0.75s | Use `animate`, not `whileInView` |
| `h-px` rules | `scaleX: 0 → 1`, `originX: left`, 0.7s | |
| **Bento tiles** | `opacity: 0 → 1` only | **No y-translation.** Same rule as featured cards — bento scroll entry must be a dissolve, not a "bubble up". A `y: 18 → 0` on bento feels templated and violates the editorial motion principle. |
| **Stats / display numbers** | `opacity: 0 → 1` only | No y or scale — numbers materialising feels gimmicky. |

### Featured card parallax
- Range: `-8% to +8%` (deepened from original ±5% for clear depth perception)
- Driven by `useScroll` on the card ref, `useTransform` on `scrollYProgress`
- Container: `h-[116%]`, `top: -8%` to allow travel without white edges

### Micro-animation: FlickerNumber
A digit-flicker effect on the featured project index counter (`01`, `02`…):
- Fires once when the card enters view (`onAnimationComplete` → `setInView(true)`)
- Cycles 8 random digits at 40ms intervals, then resolves to the real value
- Rendered in `font-mono`, `tracking-[0.2em]`, `text-muted-foreground/50`
- Purpose: signals editorial craft without gimmick

### Image hover
| Context | Scale | Extra |
|---|---|---|
| Featured card image | `scale-[1.04]` | — |
| Grid card image | `scale-[1.03]` | + `brightness-105` |

### Featured card hover accent
A `2px` left-edge accent line (bg-secondary) with `scale-y-0 → scale-y-100`, `origin-bottom`, 500ms transition. Creates a subtle but purposeful visual anchor on hover without distracting from the image.

### Accessibility
```css
/* globals.css — covers ALL CSS @keyframes */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
All `motion.*` components check `useReducedMotion()` and collapse to `{ opacity: 1, scale: 1 }` with zero delay when true.

---

## Structural Patterns (reuse exactly)

### Ghost chapter number
```tsx
<div
  aria-hidden="true"
  className="pointer-events-none select-none absolute top-0 right-4 sm:right-10 xl:right-16 font-bold text-foreground leading-none"
  style={{
    fontFamily: "var(--font-bricolage)",
    fontSize: "clamp(8rem, 22vw, 22rem)",
    opacity: 0.04,
    letterSpacing: "-0.05em",
  }}
>
  02
</div>
```

### Meta bar
```tsx
<motion.div
  {...fadeUp(0)}
  className="flex items-center justify-between pt-4 pb-6 border-b border-border"
>
  <span className="text-label text-muted-foreground">About</span>
  <span className="text-label text-muted-foreground">Chapter 02</span>
</motion.div>
```

### Animated h-px rule
```tsx
<motion.div
  initial={{ scaleX: 0, originX: 0 }}
  animate={{ scaleX: 1 }}
  transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
  className="mt-8 h-px bg-border"
/>
```

### Section header (reused in Experience, Projects, Skills, CTA)
```tsx
<div>
  <p className="text-label text-muted-foreground mb-2">Work History</p>
  <h2 className="text-headline text-foreground">
    The Journey.
  </h2>
</div>
```

### Experience numbered list row
```tsx
<li className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-5 border-b border-border last:border-b-0">
  <span className="text-label text-muted-foreground/30 tabular-nums text-right select-none">01</span>
  <div>
    <span className="text-subtitle text-foreground group-hover:text-secondary transition-colors">
      Title
    </span>
    <span className="text-sm text-muted-foreground ml-2">· Company</span>
  </div>
  <span className="text-xs font-mono text-muted-foreground/50 shrink-0">Period</span>
</li>
```

---

## What's Intentionally Absent

| Element | Why removed |
|---|---|
| shadcn/ui components | Clashes with custom token system |
| react-icons | Build instability (missing export errors) |
| Three.js / R3F / WebGL | Heavy, slow, wrong aesthetic |
| Amber `#f59e0b` | Not in the system — rejected during design audit |
| Violet `#8b5cf6` | Not in the system — rejected during design audit |
| Full-bleed dark sections | Breaks the white-page editorial aesthetic |
| `border-l-4` accent blocks | Not part of the home page DNA |
| Colored icon cards | Too playful for the current direction |

---

## AI Chatbot (planned — not yet real)

Current `AIChatbot.tsx` is a **mock** (keyword if/else, no real AI).  
Planned upgrade: LangChain + Gemini + Pinecone RAG grounded on portfolio DB content.  
See `docs/rag-chatbot.md` for the full technical specification.  
**Rule:** The chatbot bento tile on the home page ships ONLY after the real RAG is implemented.

---

## Project Cover Images — Three-Tier Fallback Chain

Project cover images use a strict priority chain implemented in `projectCoverUrl()` in `lib/og-url.ts`:

```
1. project.imageUrl           → Manual, curated override (set via Admin UI)
2. project.cachedScreenshotUrl → Admin-triggered live screenshot (cached in DB)
3. projectOgUrl(project)      → Deterministic text-based OG card (zero dependencies)
```

This ensures something **always** renders — no broken images, no empty slots.

### Tier 1: Manual Override (`imageUrl`)
Set via the Admin Project form. Takes absolute priority. Use for curated, hand-picked images.

### Tier 2: Cached Screenshot (`cachedScreenshotUrl`)
Generated on-demand by an admin-triggered Server Action (`app/actions/screenshotActions.ts`).
Uses the Microlink API with `waitUntil: networkidle0` and `waitForTimeout: 3000` to avoid
capturing JavaScript preloaders (the "black rectangle" bug).

- Stored in the DB alongside `screenshotUpdatedAt`
- Regenerated via the "Regenerate Screenshot" button in the Admin Project form
- Never auto-triggered on page load — protects the 25/day free API quota
- `MICROLINK_API_KEY` in `.env` doubles the daily limit (free tier signup)

```ts
// lib/microlink.ts
export async function fetchMicrolinkScreenshot(demoUrl: string): Promise<string | null>
```

### Tier 3: Generated OG Card (`/api/og/project/v1`)
Next.js Edge Function using Vercel OG (Satori engine). No static files needed.

**Query params:**
- `?title=` — project title (required)
- `?desc=` — description (optional, 2-line clamp enforced in render)
- `?tag=React&tag=Node` — **repeated params, one per tag** (HTTP array convention)
  - Avoids the asymmetric encode/decode bug of comma-separated lists
  - Read with `searchParams.getAll("tag")`
- `?ratio=cinema` — switches canvas to `2100×900`

**Two canvas sizes:**
| Param | Canvas | Ratio | Consumer |
|---|---|---|---|
| _(default)_ | `1200 × 630` | 1.91:1 | Featured card, grid card |
| `?ratio=cinema` | `2100 × 900` | 2.33:1 | Project detail cinema hero (`21/9`) |

**Design spec:**
- Background: `#09090b` (zinc-950)
- Heading: Bricolage Grotesque 700 — first word in `#2563eb`, rest in `#fafafa`
- Badges: `bg #18181b`, `border #27272a`, `text #a1a1aa` — **NEUTRAL, never accent**
- Title: `-webkit-line-clamp: 3` — long titles never push content off-canvas
- Description: `-webkit-line-clamp: 2` — enforced in Satori render, not just design intent

**Font loading (hardened):**
Bricolage Grotesque + Plus Jakarta Sans fetched as `ArrayBuffer` from gstatic CDN at cold-start.
Wrapped in `try/catch` — if gstatic is unreachable, `fontCache` stores `null` and fonts are
omitted from `ImageResponse`. Satori falls back to a system font. **The image always renders.**

**Versioning / cache busting:**
- `/v1/` in the route path — bump `VERSION` in `lib/og-url.ts` to bust all CDN cache globally
- `Cache-Control: public, max-age=31536000, immutable`
- Content edits auto-bust via URL param change
- No CDN purge ever needed

---

## Project Detail Page — Breadcrumb Navigation

The `← Selected Work` back button has been replaced with a semantic breadcrumb trail:

```tsx
<nav aria-label="Breadcrumb">
  <Link href="/">Home</Link>
  <ChevronRight />
  <Link href="/projects">Projects</Link>
  <ChevronRight />
  <span aria-current="page" title={project.title}>{project.title}</span>
</nav>
```

- `Home` and `Projects` are interactive links with hover states
- Active crumb (`project.title`) uses `aria-current="page"` — no link, full foreground color
- Title truncates on small screens (`max-w-[160px] sm:max-w-[260px] md:max-w-xs`) with `title` tooltip
- `Chapter {N}` label remains on the right side of the same meta bar row
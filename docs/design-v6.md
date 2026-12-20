# Design System v6 — Evolution Notes

> **Status:** proposed 2026-12-20. Extends `docs/design.md` (v5), which remains the source of truth until this is signed off.
> **Direction:** evolve the v5 editorial DNA. Same philosophy ("the same book"), tighter execution.

---

## What changes from v5

v5 established the language: monochrome editorial, ghost numbers, meta bars, clip-reveal, one accent word. v6 is about **consistency and craft**, not a new aesthetic.

### 1. Tokens are the only styling vocabulary
Every component uses semantic classes/tokens (`text-label`, `card`, `btn btn-primary`, `bg-background`) or theme CSS variables. No raw palette utilities (`bg-blue-600`, `bg-white`, `text-gray-500`) outside `globals.css`.

### 2. Motion is a system, not a collection of variants
- One shared hook (`lib/motion.ts` → `useMotionPresets()`) exposes `fadeUp`, `reveal`, `rule` helpers.
- Every preset collapses to a near-zero-duration no-op when `prefers-reduced-motion: reduce` is set (via framer-motion's `useReducedMotion`).
- CSS keyframes keep the existing `@media (prefers-reduced-motion: reduce)` guard in `globals.css`.

### 3. Admin shares the public design language
Admin pages use the same tokens as the public site: `card`, `text-label`, `btn`, monochrome only. The login screen is the first surface to be brought in line.

### 4. Heavy libraries load on demand
- `mermaid` (blog markdown) is imported dynamically only when a `mermaid` code block is actually rendered.
- `@uiw/react-md-editor` (admin blog editor) stays admin-only.

### 5. Accessibility is part of the definition of done
- Icon-only buttons carry `aria-label`.
- Overlays trap focus (`FocusLock`) and close on Escape.
- Every page passes: keyboard-only navigation, light/dark contrast, 320px width.

---

## Planned v6 phases

| Phase | Scope | Gate |
|---|---|---|
| 1. Foundation | Shared motion hook, login restyle, mermaid lazy-load | `tsc`, `eslint`, `next build`, visual check |
| 2. Home | Hero, bento, marquee refinements on the new motion hook | Design review + mobile/light/dark |
| 3. Projects | Grid + detail page | Same |
| 4. Content pages | About, Skills, Experience, Blog, Lab | Same |
| 5. Resume + admin | Resume screen/print, admin forms | Same |
| 6. Hardening | a11y sweep, perf, Playwright visual smoke tests | Full CI |

Each phase lands as its own diff so it can be accepted or rejected independently.

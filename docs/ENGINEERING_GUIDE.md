# ENGINEERING_GUIDE.md — ELITEFIT
## Technical Architecture, Code Standards & Delivery Discipline

---

## 1. Tech Stack

- **Framework**: Next.js (React) — SSR/SSG for SEO on marketing pages, client-side for dashboard/tools.
- **Styling**: Tailwind CSS, configured from `DESIGN_SYSTEM.md` tokens — no arbitrary values in class names beyond genuinely one-off cases.
- **Animation**: Framer Motion for component-level motion, GSAP + ScrollTrigger for complex scroll sequences (timeline, pinned sections).
- **State**: Local component state/hooks by default. LocalStorage-backed hooks for premium tools (planner, tracker, calculators) in absence of a backend. No global state library unless a genuine cross-page need emerges (e.g. auth).
- **Forms**: React Hook Form + schema validation (Zod) for the Contact/Join flow.
- **Images**: `next/image` with responsive `sizes`, WebP/AVIF sources.
- State any deviation from this stack explicitly and keep it consistent across the whole codebase.

## 2. Folder Structure

```
/app or /pages          — routes
/components
  /ui                   — primitives: Button, Card, Input, Badge...
  /sections             — page sections: Hero, ProgramsGrid, PricingTable...
  /layout               — Navbar, Footer, PageShell
/lib                     — utilities, hooks, constants
/lib/tokens.ts           — design tokens as JS constants (mirrors Tailwind config)
/content                 — copy/content objects (no hardcoded strings in components)
/public                  — static assets, optimized images
/styles                  — global CSS, Tailwind config
```

## 3. Naming Conventions

- Components: PascalCase (`ProgramCard.tsx`).
- Hooks: camelCase, prefixed `use` (`useScrollReveal.ts`).
- Utility files: camelCase (`formatCurrency.ts`).
- CSS classes (where custom CSS is unavoidable): kebab-case, BEM-lite (`.card__title`).
- Booleans read as questions: `isOpen`, `hasError`, `canSubmit`.

## 4. Component Conventions

- One component per file, co-located with its own types.
- Props typed explicitly (TypeScript preferred) — no implicit `any`.
- No component exceeds ~150 lines; extract subcomponents or hooks past that.
- No copy-pasted component variants — use props/variants (see `COMPONENT_LIBRARY.md`) instead of `ButtonPrimary`, `ButtonPrimaryNew`, `ButtonPrimaryFinal`.

## 5. Import Ordering

1. External packages (`react`, `next`, `framer-motion`)
2. Internal absolute imports (`@/components`, `@/lib`)
3. Relative imports (`./SubComponent`)
4. Types
5. Styles

## 6. Comment Standards

- Comment *why*, not *what* — code should read clearly enough that "what" is self-evident.
- Flag any deliberate trade-off or assumption with `// ASSUMPTION:` so it's greppable later.
- No commented-out dead code left in the codebase.

## 7. Performance Budget

Targets (not aspirations — hard budget):

| Metric | Target |
|---|---|
| LCP (Largest Contentful Paint) | < 2.5s |
| INP (Interaction to Next Paint) | < 200ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| TTFB | < 600ms |
| JS bundle (initial route) | < 180KB gzipped |
| Lighthouse Performance | 90+ |
| Lighthouse Accessibility | 95+ |

Techniques required to hit this:
- Code-split by route; lazy-load below-the-fold sections and heavy libraries (GSAP, chart libs).
- Tree-shake unused Tailwind classes (purge in build).
- Preload critical fonts, use `font-display: swap`.
- Reserve space for all media (explicit width/height or aspect-ratio) to prevent CLS.
- Passive scroll listeners / IntersectionObserver over scroll-event polling.
- Cache static assets aggressively; use SSG for marketing pages where content doesn't change per-request.

## 8. Accessibility (deep)

- Semantic landmarks: `<nav>`, `<main>`, `<section aria-label="...">`, `<footer>`.
- Full keyboard navigability: every interactive element reachable via Tab, visible focus ring (`--border-accent`), logical tab order matching visual order.
- **Skip link** to main content, visible on focus.
- **Focus traps** in modals/overlays; focus returns to the trigger element on close.
- **ARIA patterns**: use established patterns (disclosure, dialog, tablist) correctly — don't invent custom ARIA behavior.
- **Screen reader testing**: verify hero, nav, and forms with VoiceOver/NVDA at minimum.
- **Form accessibility**: labels programmatically associated with inputs, errors announced via `aria-live="polite"`, required fields marked both visually and with `aria-required`.
- **Touch targets**: minimum 44x44px.
- **Color blindness**: never convey state (error/success) through color alone — pair with icon/text.
- **Reduced motion**: see `ANIMATION_SYSTEM.md` §10 — verified, not assumed.
- **Contrast**: WCAG AA minimum (4.5:1 body text, 3:1 large text/UI components) — check the accent color against dark backgrounds specifically, since bright accents on near-black can still fail for thin text.

## 9. Git Workflow

- **Branches**: `feature/<short-description>`, `fix/<short-description>`, `chore/<short-description>`.
- **Commits**: Conventional Commits format — `feat: add pricing comparison table`, `fix: correct CLS on hero video load`, `docs: update animation system`.
- **Pull Requests**: one logical unit of work per PR, description references which section of `QUALITY_CHECKLIST.md` it satisfies.
- **Versioning**: SemVer for any package boundaries (e.g. shared component lib); tag releases with brief release notes.

## 10. Cross-Browser / Cross-Device Verification

Explicitly test (or state as assumption if untestable in current environment): Chrome, Safari, Firefox, Edge; iOS Safari and Android Chrome on real or emulated devices; breakpoints `sm/md/lg/xl/2xl` per `DESIGN_SYSTEM.md`.

# ANIMATION_SYSTEM.md — ELITEFIT
## Motion Design System

"Use GSAP" is not a spec. This is the spec. Motion tokens (duration/easing) live in `DESIGN_SYSTEM.md` §10 — this document defines *when and how* they're applied.

---

## 1. Motion Principles

- Motion must communicate quality and precision, never gimmick or distract.
- Every animation has a purpose: guide attention, confirm an action, or add perceived polish — never decoration for its own sake.
- Consistency over novelty: the same interaction (e.g. card hover) animates the same way everywhere on the site.
- Always respect `prefers-reduced-motion: reduce` — provide an instant/near-instant fallback for every animation in this document.

## 2. Entrance Animations

- Default section reveal: fade + translateY(24px → 0), `--duration-reveal`, `--ease-out-expo`.
- Staggered children (card grids, nav links): 60–80ms stagger between items, capped at 8 items before switching to a single group fade.
- Never animate more than one section into view simultaneously — entrance triggers on scroll intersection, not on page load for below-the-fold content.

## 3. Exit Animations

- Modals/overlays: fade + scale(0.96 → 1) on enter, reverse on exit, `--duration-base`.
- Toasts: slide + fade out, `--duration-fast`.
- Route/page transitions (if SPA): cross-fade, `--duration-slow`, never a hard cut.

## 4. Scroll Animations

- Parallax: background imagery only, max offset 15% of container height, disabled entirely under reduced-motion.
- Scroll-linked reveals use IntersectionObserver (not scroll-event listeners) with a single shared observer instance, not one per element.
- Sticky/pinned sections (e.g. a scrolling stats sequence) are used sparingly — max once per page — and must not trap scroll on mobile.

## 5. Hover Animations

- Buttons: background/border transition `--duration-fast`, `--ease-standard`; magnetic buttons additionally track cursor position within a ~12px offset radius.
- Cards: translateY(-4px) + elevation increase, `--duration-base`.
- Images: scale(1 → 1.05) within an overflow-hidden container, `--duration-slow`, `--ease-out-expo`.
- Links: underline draw-in from left, `--duration-fast`.

## 6. Loading Animations

- Skeleton screens (not spinners) for content that takes >300ms to load — matched to the real component's shape.
- Button loading state: replace label with a compact spinner, maintain button width (no layout shift).

## 7. Micro-interactions

- **Magnetic cursor**: primary hero/CTA buttons subtly pull toward the cursor within their bounding box; disabled on touch devices.
- **Mouse tracking**: optional subtle parallax on hero imagery based on pointer position — desktop only, disabled under reduced-motion.
- **Image reveal**: clip-path wipe (0% → 100%) on scroll-into-view for feature imagery, `--duration-reveal`.
- **Text split**: headline words/characters stagger in on hero load only (once per session, not on every scroll-into-view) — used sparingly, hero only.
- **Counter animations**: stat numbers count up from 0 on scroll-into-view, duration scales with magnitude (cap at 1.2s), reduced-motion shows final value immediately.

## 8. Timeline / Sequenced Animations

- Brand-story timeline (About page): each milestone reveals in scroll-linked sequence, one active state at a time, connecting line draws progressively.
- Sequences are built with a single GSAP timeline per section (not dozens of independent tweens) for performance and easier maintenance.

## 9. Physics-Based Animation

- Reserved for high-impact, low-frequency moments only (e.g. a hero element settling into place). Use spring easing (`type: "spring"` in Framer Motion) with damping tuned so it settles within ~600ms — no visible overshoot/bounce beyond a single subtle oscillation.

## 10. Reduced Motion Rules

- Global check: `@media (prefers-reduced-motion: reduce)` disables parallax, magnetic cursor, mouse tracking, text-split, and clip-path reveals.
- Entrance/exit animations degrade to opacity-only fades at `--duration-fast`.
- Counters and progress bars jump to final state instantly.
- This is not optional polish — it is a functional requirement, verified in `QUALITY_CHECKLIST.md`.

## 11. Performance Rules for Motion

- Animate only `transform` and `opacity` wherever possible — never animate `width`, `height`, `top`/`left`, or `box-shadow` directly on scroll/hover-heavy elements.
- All scroll listeners are passive (`{ passive: true }`) and/or replaced by IntersectionObserver.
- GSAP/Framer Motion instances are cleaned up on component unmount — no orphaned timelines or listeners.

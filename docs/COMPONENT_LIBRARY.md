# COMPONENT_LIBRARY.md — ELITEFIT
## UI Component Specification

Every component below must be built once, in `ui/`, and reused — never duplicated inline in page sections. All values reference tokens from `DESIGN_SYSTEM.md`.

---

## 1. Buttons

| Variant | Use case | Visual |
|---|---|---|
| Primary | Main conversion CTA ("Join Now") | Accent bg, dark text, elevation-glow on hover |
| Secondary | Supporting action ("Book a Tour") | Transparent bg, accent border, accent text |
| Ghost | Low-emphasis inline action | No border, text-only, underline on hover |
| Outline | Neutral action on dark surfaces | Hairline border, text-primary |
| Magnetic | Hero/feature CTAs | Primary/secondary styling + cursor-follow motion (see `ANIMATION_SYSTEM.md`) |
| Icon Button | Nav/utility actions (menu, search, close) | Square, icon-centered, min 44x44px tap target |
| CTA Button (large) | Pricing cards, final footer CTA | Primary styling, `--text-lg`, extra horizontal padding |
| Nav Button | In-nav "Join Now" | Compact primary, always visible even when nav is transparent |

All buttons: min touch target 44x44px, visible focus ring using `--border-accent`, disabled state at 40% opacity with `cursor: not-allowed`.

## 2. Cards

- **Program Card** — image, title, short descriptor, duration/intensity tags, hover: image scale + overlay CTA.
- **Trainer Card** — photo, name, specialty tags, hover: reveal bio/social snippet.
- **Pricing Card** — tier name, price, feature list (checkmarks), CTA button, "Most Popular" badge variant with accent border.
- **Testimonial Card** — quote, name, photo, result stat if available.
- **Stat Card** — large animated number + label, used in social-proof sections.
- **Location Card** — address, hours, map thumbnail, CTA to directions.

All cards: `--radius-lg`, `--elevation-2` at rest, `--elevation-3` on hover with subtle translateY(-4px).

## 3. Forms & Inputs

- **Text Input** — floating or top-aligned label, `--radius-sm`, hairline border, accent border + glow on focus, inline error message below field (not just red border).
- **Select / Dropdown** — custom-styled (not bare native), keyboard navigable, clear open/close chevron animation.
- **Checkbox / Radio** — custom-styled, accent fill when checked, visible focus ring.
- **Textarea** — auto-grow up to a max height, character count if length-limited.
- **Form validation**: real-time (on blur, not on every keystroke), clear success state (subtle checkmark), accessible error announcements (`aria-live="polite"`).

## 4. Navigation

- **Navbar** — sticky, transparent-over-hero → solid on scroll (background + shadow transition), logo left, links center/right, primary CTA button always right-most.
- **Mobile Nav** — full-screen overlay menu, staggered link reveal animation, close via X or swipe/escape.
- **Footer Nav** — multi-column sitemap, see IA in `PRODUCT_REQUIREMENTS.md`.

## 5. Badges & Tags

- **Category Tag** — pill shape, `--radius-full`, used on program/trainer cards.
- **Status Badge** — "Most Popular," "New," "Limited Spots" — accent-filled, high contrast.

## 6. Data Display

- **Animated Statistic** — count-up number on scroll-into-view (respect reduced-motion — show final value instantly if enabled).
- **Comparison Table** — membership tier comparison, sticky header row on scroll, highlight column for recommended tier.
- **Progress Bar / Ring** — used in dashboard/tools (goal tracker, calorie calculator).

## 7. Overlays

- **Modal** — used for program details, trainer bios; must trap focus, close on Escape/backdrop click, restore focus to trigger element on close.
- **Toast / Notification** — form submission confirmation, non-blocking, auto-dismiss with pause-on-hover.
- **Tooltip** — used sparingly for icon-only buttons and calculator field explanations.

## 8. Component Rules

- Every component accepts a `className`/style-override prop but never breaks its own token-based defaults.
- No component hardcodes copy — all text is passed as props/content, never baked in (supports future CMS or localization).
- Every component has documented prop types and at least one usage example in Storybook or equivalent, if the project sets one up.
- No two components should solve the same visual problem — if a new "type of card" is needed, extend an existing card variant before creating a new one.

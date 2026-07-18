# DESIGN_SYSTEM.md — ELITEFIT
## Design Tokens & Visual System

All values below should be implemented as design tokens (Tailwind config / CSS custom properties) — never hardcoded per-component.

---

## 1. Color Tokens

```
--color-bg-primary:      #0A0A0A   /* near-black base */
--color-bg-secondary:    #141414   /* elevated surfaces */
--color-bg-tertiary:     #1F1F1F   /* cards, inputs */
--color-text-primary:    #F5F5F5
--color-text-secondary:  #A3A3A3
--color-text-muted:      #6B6B6B
--color-border:          #2A2A2A
--color-accent:          #C6FF3D   /* pick ONE: lime / orange / gold */
--color-accent-hover:    #B0E62E
--color-success:         #3DDC97
--color-error:           #FF5C5C
--color-warning:         #FFB020
```

Accent color is used only for: primary CTAs, active states, key stat highlights, focus rings. Never for large background fills.

## 2. Typography Scale

```
--font-display: "Neue Machina", "Space Grotesk", sans-serif   /* headlines */
--font-body:    "Inter", "General Sans", sans-serif            /* body copy */

--text-xs:    12px / 16px
--text-sm:    14px / 20px
--text-base:  16px / 24px
--text-lg:    20px / 28px
--text-xl:    28px / 36px
--text-2xl:   40px / 48px
--text-3xl:   64px / 68px
--text-4xl:   96px / 96px   /* hero headline only */
```

- Display type uses tight tracking (-2% to -4%) at large sizes.
- Body copy never smaller than 14px for accessibility.
- Line-length capped at ~65-75 characters for body paragraphs.

## 3. Spacing Scale (8pt grid)

```
--space-1: 4px    --space-6:  32px
--space-2: 8px    --space-7:  48px
--space-3: 12px   --space-8:  64px
--space-4: 16px   --space-9:  96px
--space-5: 24px   --space-10: 128px
```

No arbitrary spacing values outside this scale. Section vertical padding uses `--space-9` or `--space-10` on desktop, scaling down responsively.

## 4. Radius Scale

```
--radius-sm: 4px    /* inputs, tags */
--radius-md: 8px    /* buttons, cards */
--radius-lg: 16px   /* modals, feature cards */
--radius-full: 999px /* pills, avatars */
```

## 5. Shadow / Elevation Levels

```
--elevation-0: none
--elevation-1: 0 1px 2px rgba(0,0,0,0.4)
--elevation-2: 0 4px 12px rgba(0,0,0,0.5)
--elevation-3: 0 12px 32px rgba(0,0,0,0.6)
--elevation-glow: 0 0 24px var(--color-accent), reduced opacity  /* CTA emphasis only */
```

## 6. Grid System & Container Widths

```
--container-sm:  640px
--container-md:  768px
--container-lg:  1024px
--container-xl:  1280px
--container-2xl: 1440px  /* max content width, centered, with side gutters beyond this */
```

- 12-column grid on desktop (lg+), 4-column on mobile.
- Gutter: `--space-5` (24px) mobile, `--space-6` (32px) desktop.

## 7. Breakpoints

```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px
```

Mobile-first: base styles target `sm`, then progressively enhance upward. Every section must be explicitly checked at `sm`, `md`, `lg`, `xl`.

## 8. Border System

```
--border-hairline: 1px solid var(--color-border)
--border-accent:   1px solid var(--color-accent)   /* focus, active states only */
```

## 9. Icon Sizes

```
--icon-sm: 16px
--icon-md: 20px
--icon-lg: 24px
--icon-xl: 32px
```

Single-weight line icon set only (see `BRAND_GUIDELINES.md`).

## 10. Animation Duration & Curve Tokens

(Full behavioral rules live in `ANIMATION_SYSTEM.md` — these are just the raw tokens.)

```
--duration-fast:   150ms
--duration-base:   250ms
--duration-slow:   400ms
--duration-reveal: 600ms

--ease-standard: cubic-bezier(0.4, 0, 0.2, 1)
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)
--ease-in-out:   cubic-bezier(0.65, 0, 0.35, 1)
```

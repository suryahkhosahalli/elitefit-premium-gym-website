# QUALITY_CHECKLIST.md — ELITEFIT
## Definition of Done

No section, page, or component is considered complete until every applicable box below is checked. This is the gate referenced by `MASTER_PROMPT.md`.

---

## Per-Section Checklist

- [ ] Answers one of the four UX questions in `MASTER_PROMPT.md` §4 (who / trust / different / next action)
- [ ] Uses only tokens from `DESIGN_SYSTEM.md` (no ad-hoc colors, spacing, or type sizes)
- [ ] Uses only components from `COMPONENT_LIBRARY.md` (no one-off duplicate components)
- [ ] Copy is final, on-brand, and matches `BRAND_GUIDELINES.md` voice — no Lorem Ipsum
- [ ] Animations follow `ANIMATION_SYSTEM.md` and degrade correctly under reduced motion
- [ ] Has one clear dominant CTA or focal point — no competing calls to action

## Responsive Checklist

- [ ] Verified at `sm` (mobile), `md` (tablet), `lg` (laptop), `xl`/`2xl` (desktop)
- [ ] No horizontal overflow at any breakpoint
- [ ] Touch targets ≥ 44x44px on mobile
- [ ] Text remains legible (no sub-14px body text) at all breakpoints
- [ ] Images/media use responsive sources, no oversized assets served to mobile

## Accessibility Checklist

- [ ] Semantic HTML landmarks used correctly
- [ ] Full keyboard navigation, visible focus states
- [ ] Skip link present and functional
- [ ] Screen reader pass on nav, hero, and all forms
- [ ] Color contrast meets WCAG AA (checked, not assumed — especially accent-on-dark)
- [ ] Errors and state changes announced via ARIA live regions where relevant
- [ ] `prefers-reduced-motion` respected across all animated elements
- [ ] No state conveyed by color alone

## Performance Checklist

- [ ] LCP < 2.5s, INP < 200ms, CLS < 0.1 (see `ENGINEERING_GUIDE.md` §7)
- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 95
- [ ] No layout shift from unreserved image/video space
- [ ] Below-the-fold sections and heavy libraries lazy-loaded
- [ ] No unused CSS/JS shipped to production
- [ ] Fonts preloaded with `font-display: swap`

## Code Quality Checklist

- [ ] No duplicate components solving the same visual problem
- [ ] No hardcoded copy inside components (pulled from `/content`)
- [ ] No console logs, commented-out dead code, or TODO left unresolved
- [ ] Naming conventions from `ENGINEERING_GUIDE.md` followed consistently
- [ ] Component files under ~150 lines; logic extracted into hooks where needed
- [ ] TypeScript types present, no unexplained `any`

## Cross-Browser / Cross-Device Checklist

- [ ] Chrome
- [ ] Safari
- [ ] Firefox
- [ ] Edge
- [ ] iOS (Safari)
- [ ] Android (Chrome)

## SEO Checklist

- [ ] One H1 per page, logical H2/H3 structure
- [ ] Meta title/description written per page (not generic/duplicated)
- [ ] Images have meaningful alt text
- [ ] Open Graph / social preview tags set for key pages
- [ ] Sitemap and robots.txt configured

## Final Ship Gate

- [ ] Every item above checked for every page
- [ ] Reviewed against `PRODUCT_REQUIREMENTS.md` — does this actually serve the funnel?
- [ ] Reviewed against `BRAND_GUIDELINES.md` — would this survive a brand review at Apple/Nike/Equinox?
- [ ] `README_TEMPLATE.md` filled out for the final build

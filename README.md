# ELITEFIT

> Elite training, engineered like a product. Premium fitness for ambitious professionals.

## Overview

ELITEFIT is a premium fitness brand website built with Next.js, TypeScript, and Tailwind CSS. It features a responsive marketing site with program listings, membership tiers, trainer profiles, and location information. The site includes premium tools like a workout planner, goal tracker, fitness calculators, and a booking calendar — all backed by LocalStorage for demo purposes.

For detailed product requirements, design system specifications, and engineering guidelines, refer to the documentation suite in the `/docs` folder:
- `MASTER_PROMPT.md` — Overall project vision and build order
- `PRODUCT_REQUIREMENTS.md` — Business goals and KPIs
- `DESIGN_SYSTEM.md` — Design tokens and visual specifications
- `COMPONENT_LIBRARY.md` — Reusable UI component specifications
- `ANIMATION_SYSTEM.md` — Motion design principles
- `ENGINEERING_GUIDE.md` — Technical architecture and code standards
- `QUALITY_CHECKLIST.md` — Definition of Done for all deliverables

## Live Demo

## Live Demo

🌐 https://elitefit-premium-gym-website-8xu1bj064-surya-hk-s-projects.vercel.app

## Screenshots / GIFs

<!-- Hero section, Programs grid, Pricing table, mobile nav, one animation GIF -->

## Architecture

```
d:/Freelancing/GYM/
├── app/                    # Next.js App Router
│   ├── about/             # About page
│   ├── dashboard/         # Premium tools (workout planner, goal tracker, calculators, timer, booking)
│   ├── globals.css        # Global styles and CSS custom properties
│   ├── join/              # Contact/Join page
│   ├── layout.tsx         # Root layout with fonts
│   ├── locations/         # Locations page
│   ├── membership/        # Membership page
│   ├── page.tsx           # Home page
│   ├── programs/          # Programs page
│   └── trainers/          # Trainers page
├── components/
│   ├── layout/            # Layout components (Navbar, Footer, PageShell)
│   ├── sections/          # Page sections (Hero, ProgramsPreview, SocialProof, MembershipTease)
│   └── ui/                # Reusable UI components (Button, Card, Input, etc.)
├── content/               # Page content (copy, data)
├── docs/                  # Documentation suite
├── lib/
│   ├── animations.ts      # Animation utilities
│   ├── hooks/             # Custom React hooks
│   └── tokens.ts          # Design tokens
└── tailwind.config.ts     # Tailwind CSS configuration
```

### Component Tree (high level)

```
App
├── Layout (Navbar, Footer, PageShell with skip link)
├── Home
│   ├── Hero
│   ├── ProgramsPreview
│   ├── SocialProof
│   └── MembershipTease
├── Programs
├── Membership
├── Trainers
├── Locations
├── About
├── Contact/Join
└── Dashboard
    ├── Workout Planner
    ├── Goal Tracker
    ├── Calculators
    ├── Timer
    └── Booking Calendar
```

## Feature List

- [x] Responsive marketing site (Home, Programs, Membership, Trainers, Locations, About, Contact)
- [x] Premium motion system (scroll reveals, hover animations, animated statistics)
- [x] Membership comparison tool
- [x] Premium tools: workout planner / goal tracker / calorie & macro calculators / timer / booking calendar (LocalStorage-backed)
- [x] Accessible, keyboard-navigable throughout (skip link, focus states, ARIA labels)
- [x] SEO-optimized page structure (semantic HTML, meta tags)

## Performance Results

| Metric | Result |
|---|---|
| Lighthouse Performance | Not yet measured |
| Lighthouse Accessibility | Not yet measured |
| LCP | Not yet measured |
| CLS | Not yet measured |

## Accessibility Report

Manual testing performed per `QUALITY_CHECKLIST.md`:
- **Screen reader**: Semantic HTML structure with proper headings, ARIA labels on interactive elements
- **Keyboard navigation**: Full keyboard navigation with visible focus states (accent color outline)
- **Color contrast**: Accent (#C6FF3D) on dark (#0A0A0A) meets WCAG AA standards
- **Skip link**: Implemented for keyboard users to bypass navigation
- **Reduced motion**: Animations respect `prefers-reduced-motion` preference

## SEO Report

- **Meta tags**: Title and description set in root layout
- **Semantic HTML**: Proper use of `<section>`, `<nav>`, `<main>`, `<footer>`, `<article>`
- **Structured data**: Not yet implemented
- **Sitemap**: Not yet implemented

## Tech Stack

- **Framework**: Next.js 16.2.10 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Fonts**: Space Grotesk (display) + Inter (body) via next/font/google
- **State**: React hooks (useState, useEffect)
- **Storage**: LocalStorage (demo purposes)
- **Icons**: Inline SVG

See `ENGINEERING_GUIDE.md` §1 for full detail.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

Not yet deployed. Recommended deployment: Vercel.

Build command: `npm run build`

No environment variables required for current implementation.

## Future Improvements

- Backend/CMS integration for content management
- Real booking/calendar backend integration
- Auth + persistent user accounts (beyond LocalStorage)
- A/B testing on hero CTA copy
- Image optimization with Next.js Image component
- Structured data for SEO
- Sitemap generation

## License

Proprietary

## Author

Built per `MASTER_PROMPT.md` specifications

## Acknowledgements

- Design system and documentation from `/docs` folder
- Placeholder imagery from Unsplash
- Icons from Heroicons (inline SVG)

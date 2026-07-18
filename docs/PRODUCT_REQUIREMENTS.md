# PRODUCT_REQUIREMENTS.md — ELITEFIT
## Product Strategy & Business Context

Every UI decision made elsewhere in this suite must trace back to something in this document.

---

## 1. Business Goals

- Drive qualified trial/membership sign-ups (primary revenue driver).
- Establish ELITEFIT as a premium, trustworthy brand in a crowded, low-trust fitness market.
- Reduce drop-off between "interested visitor" and "booked a tour / started a trial."
- Build a content and product surface (calculators, trackers) that increases return visits pre-membership.

## 2. Primary KPI

**Trial-start / membership-inquiry conversion rate** from homepage and pricing page visitors.

Secondary KPIs:
- Scroll depth / engagement on Programs and Trainers pages (proof of interest before pricing)
- Time-to-first-CTA-click
- Form completion rate on Contact/Join
- Return-visit rate (via saved programs/trainers, tools usage)

## 3. Conversion Funnel

```
Awareness → Interest → Trust → Desire → Action → Retention
   |            |          |        |        |         |
 Ad/SEO      Home Hero   Trainers  Pricing  Join Form  Dashboard/
 Landing     + Programs  + Social  + Compare  + Tour    Tools/
                          Proof      Plans    Booking    Progress
```

Each page maps to a funnel stage:
- **Home** — Awareness → Interest
- **Programs** — Interest → Desire
- **Trainers** — Trust
- **Membership/Pricing** — Desire → Action
- **Locations** — Removes friction ("is there one near me")
- **About** — Trust / differentiation
- **Contact/Join** — Action
- **Premium tools/dashboard** — Retention (post-signup or lead-nurture)

## 4. Customer Journey

1. Visitor arrives via search, social, or referral with a vague "I should get fit" intent.
2. Hero must immediately communicate premium positioning and one clear next action.
3. Visitor browses Programs to see if content matches their goal (strength, HIIT, recovery).
4. Visitor checks Trainers/testimonials for credibility signals.
5. Visitor compares Membership tiers — friction point where most drop-off happens.
6. Visitor either books a tour/trial (Action) or leaves — retarget via newsletter capture.
7. Post-signup: dashboard/tools drive retention and reduce churn.

## 5. User Personas

**"Driven Professional" (primary)**
- 28–45, disposable income, time-poor, wants efficient, high-quality training and status signal.
- Trigger: premium visual design, efficiency messaging, flexible scheduling.
- Objection: "Is this worth the price vs. a budget gym?"

**"Serious Athlete" (secondary)**
- Trains regularly already, evaluating a switch. Cares about program depth, trainer credentials, equipment.
- Trigger: specificity — real program structure, real trainer bios, real results data.
- Objection: "Will this actually be better than where I train now?"

**"New Starter" (tertiary)**
- Wants to start a fitness journey but intimidated by "hardcore gym" culture.
- Trigger: approachable tone, clear beginner pathways, supportive trainer framing.
- Objection: "Will I feel out of place?"

## 6. Target Audience

Urban, digitally-native, 25–45, mid-to-high income, values design and brand as much as function — the same audience that buys Apple, Nike premium lines, and boutique fitness memberships (Equinox/Barry's-tier).

## 7. Brand Positioning

ELITEFIT sits at the intersection of **performance training** and **luxury lifestyle brand** — not a budget chain, not an intimidating powerlifting gym. Positioned above mass-market chains (Gold's, Planet Fitness) and alongside boutique premium studios, differentiated by combining serious training depth with an Apple-grade digital experience.

## 8. Competitor Analysis (reference points, not to be copied)

| Competitor | Strength to note | Gap ELITEFIT exploits |
|---|---|---|
| Equinox | Luxury brand, real estate, service | Digital experience often lags the physical brand |
| Gymshark | Elite content/community marketing | Apparel-first, not a physical training brand |
| Technogym | Premium equipment, data/tech story | Feels clinical/corporate, low emotional warmth |
| Nike Training Club | World-class digital polish, motion design | Not a physical membership/location product |

ELITEFIT's white space: **physical premium gym + digital experience on par with NTC/Apple**, which none of the direct competitors fully own.

## 9. Value Proposition

"Elite training, engineered like a product." A membership that pairs serious programming and coaching with a digital experience that respects your time and taste.

## 10. Unique Selling Proposition

The only premium training brand where the **booking, tracking, and coaching experience is as considered as the workout itself** — no clunky legacy gym software, no generic branding.

## 11. Information Architecture

**Navigation hierarchy** (primary nav, max 6 items + CTA):
Home · Programs · Membership · Trainers · Locations · About · **[Join Now]**

**Content hierarchy per page**: one primary message → one supporting proof point → one CTA. Never more than one dominant CTA per section.

**CTA hierarchy**:
1. Primary: "Join Now" / "Start Your Trial" (highest visual weight, appears in nav + hero + pricing + footer)
2. Secondary: "Book a Tour" / "Talk to a Coach" (lower visual weight, for not-yet-ready visitors)
3. Tertiary: "Explore Programs" / "Meet the Trainers" (internal navigation, not conversion)

**SEO hierarchy**: one H1 per page (page's core value prop), H2s per major section, program/location pages structured for local + intent-based search ("premium gym in [city]", "[goal] training program").

**Footer structure**: Sitemap columns (Company, Programs, Membership, Support) · Social links · Newsletter signup · Legal (privacy, terms) · Location/contact summary.

## 12. Premium Feature Surface (frontend-feasible, LocalStorage-backed if no backend)

- Workout Planner
- Challenge System
- Goal Tracker
- Water Intake Calculator
- Calorie Calculator
- Macro Calculator
- Workout Timer
- Favorite Programs / Saved Trainers
- Membership Comparison Tool
- Interactive Timeline (brand story)
- Animated Statistics (social proof)
- Booking Calendar
- Progress Tracker
- Newsletter Preferences
- Workout History
- Achievements
- Premium Dashboard UI (post-signup experience)

These exist to increase engagement and retention — not as novelty. Each must map back to a funnel stage (mostly Desire/Action/Retention).

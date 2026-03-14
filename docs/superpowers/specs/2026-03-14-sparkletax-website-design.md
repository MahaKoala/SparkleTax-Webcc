# Sparkle Tax Advisory — Website Revitalization Design Spec
**Date:** 2026-03-14
**Author:** Mo K., Tax Expert
**Version:** 1.0

---

## 1. Project Overview

Complete production-ready revitalization of sparkletax.com — a solo-practitioner tax advisory firm targeting millennials, Gen Z, and small business clients. The site must be visually distinctive, IRS-compliant, and convert cold leads arriving from referrals and social media into booked clients.

**Business context:**
- Solo practitioner: Mo K., Tax Expert (11 years experience)
- IRS Enrolled Agent representation via licensed subcontractor (not a CPA)
- Tax software: ProSeries (preparation), Canopy Tax (client portal), QuickBooks (bookkeeping)
- Client portal: sparkletax.clientportal.com (must remain accessible via Sign In)
- Primary contact: ask@sparkletax.com (obfuscated on-site via JS anti-bot)

---

## 2. Design Direction

### Visual Style
**Aurora Dark Glassmorphism with Sparkle Gold accents**

- **Base:** Deep navy/space background (`#080617` → `#0f0c29` → `#1a1040`)
- **Glass cards:** `rgba(255,255,255,0.04–0.08)` with `backdrop-filter: blur(12–20px)`, subtle white borders
- **Primary accent:** Sparkle Gold — `#fbbf24` / `#f59e0b` / `#d97706` gradient
- **Secondary accent:** Purple used minimally — only in gradient transitions and step numbers (`#7c3aed`)
- **Shimmer effects:**
  - Animated scan line in hero (gold, 8s loop)
  - 9 animated 4-pointed gold star sparkles in hero (varied size 8–28px, twinkle keyframe)
  - 5 drifting gold-dust particles (drift keyframe)
  - 3 ambient glow orbs (pulse-glow keyframe)
  - Shimmer sweep on service card hover (skewed gradient slide)
  - Floating step-number animation (float keyframe)
  - Iridescent top-accent stripe on segment tile hover
  - Animated glow border on featured package card

### Logo
Reuse existing 4-pointed sparkle star from sparkletax.com, re-rendered as inline SVG with gold gradient fill and white inner highlight. Paired with "**Sparkle** Tax Advisory" (gold "Sparkle", white "Tax Advisory").

### Typography
- System UI stack (`'Segoe UI', system-ui, sans-serif`)
- Hero H1: `clamp(46px, 6.5vw, 80px)`, weight 900
- Section titles: 38px, weight 900
- Body: 14–18px, weight 400–600
- Labels: 11px, 700, letter-spacing 3px, uppercase

---

## 3. Site Architecture

### Pages (8 total)
| Page | URL | Purpose |
|------|-----|---------|
| Home | `/` | Full-story landing page, primary conversion driver |
| Services | `/services` | Expanded service detail pages |
| Segments | `/segments` | Who we serve — expanded segment profiles |
| Packages | `/packages` | Pricing tiers with full feature lists |
| About | `/about` | Mo K. bio, credentials, firm story |
| FAQ | `/faq` | Common questions, IRS compliance answers |
| Contact | `/contact` | Contact form (mailto, anti-bot) |
| Privacy/Terms | `/privacy`, `/terms` | Existing legal pages (preserve, restyled) |
| IRS Circular 230 | `/legal/circular-230` | IRS Circular 230 disclosure page (linked from footer) |

**External link preserved:** Sign In → `https://sparkletax.clientportal.com`

### Navigation
Sticky top nav: Logo | Home · Services · Segments · Packages · About · FAQ · Contact | Sign In (gold CTA)

---

## 4. Homepage Sections (scroll order)

1. **Hero** — H1 "Tax Expertise That Sparkles." + sparkle animations + badge + dual CTA
2. **Trust Bar** — 11 Years · EA-Backed · ProSeries · Canopy Portal · QuickBooks
3. **Services Overview** — 2×2 grid of glass tiles with expanded benefit lists and hover shimmer
4. **Segments Grid** — 3×3 grid of glass tiles with descriptions and tag chips
5. **How It Works** — 4-step horizontal process with floating numbered circles
6. **Packages Preview** — 3-column pricing cards (featured: Complete Individual)
7. **CTA Section** — "Let's make yours sparkle." + contact button
8. **Footer** — Brand · Services · Company · Legal columns (links to `/privacy`, `/terms`, `/legal/circular-230`) + Circular 230 disclosure text

---

## 5. Contact / Anti-Bot Strategy

All CTA buttons across the site call `openContact()` which assembles the mailto link in JS. The `/contact` page itself displays a simple card with a "Send a Message" button (no HTML form element — just the button calling `openContact()`), a brief note about expected response time, and the Canopy portal Sign In link for existing clients. The email address is never rendered in plain HTML — it is concatenated at runtime:

```js
function openContact() {
  const u = 'ask';
  const d = 'sparkletax' + '.' + 'com';
  const s = 'Tax Inquiry — Sparkle Tax Advisory';
  window.location.href = 'mailto:' + u + '@' + d + '?subject=' + encodeURIComponent(s);
}
```

CTA button labels: "Send a Message", "Get Started →", "Get started ✦"
No raw email addresses appear in HTML source or visible text.

---

## 6. Services Detail

### Tax Preparation
Federal & multi-state returns, W-2/1099/K-1/Schedule C & D, investment & crypto income, education credits, secure e-file.

### Tax Advisory
Year-round planning, quarterly estimates, tax-loss harvesting, retirement optimization, life-event analysis.

### Tax Compliance
IRS notice response, back tax filing, penalty abatement, EA-backed IRS representation, regulatory monitoring.

### Business Consulting
LLC/S-Corp/C-Corp structuring, business returns, QuickBooks review, payroll tax strategy, quarterly forecasting.

---

## 7. Segments Detail

| Segment | Key Topics |
|---------|-----------|
| College Students | Education credits, 1098-T, first-time filer |
| Digital Creators | Schedule C, self-employment, home office |
| Small Business | Business returns, payroll tax, entity planning |
| Rental Property Owners | Schedule E, depreciation, 1031 exchange |
| Investors | Capital gains, crypto, tax-loss harvesting |
| Military Personnel | Combat pay, PCS deductions, veterans |
| Families | Child tax credit, DCFSA, 529 plans |
| Senior Citizens | RMDs, Social Security, retirement income |
| Self-Employed | Quarterly taxes, SEP-IRA, gig economy |

---

## 8. Packages & Pricing

| Tier | Name | Starting Price | Key Inclusions |
|------|------|---------------|----------------|
| 1 | Essential Simple Return | $150 | Federal 1040, W-2/basic 1099, standard deduction, e-file, portal |
| 2 | Complete Individual Tax Package *(Most Popular)* | $375 | Federal + state, itemized, investments/crypto, advisory session, priority portal |
| 3 | Business & Advisory Package | $750 | Business return (LLC/S-Corp/Sole Prop), Schedules C/E/K-1, year-round advisory, quarterly planning, QuickBooks review, priority access |

All pricing displayed as "Starting from — complexity may vary."

---

## 9. About Page

**Layout:** Single-column centered content with glass card panels on Aurora Dark background.

**Sections:**
1. **Hero strip** — name "Mo K., Tax Expert" with gold headline, 11-years badge
2. **Bio card** — 2–3 paragraph personal story: background, mission, who Mo serves and why
3. **Credentials grid** — 3-column glass cards: IRS-Authorized Preparer · EA-Backed Compliance · 11 Years Experience
4. **Tools bar** — ProSeries · Canopy Tax · QuickBooks logos/badges
5. **EA disclosure card** — clearly states EA representation is provided by a licensed IRS Enrolled Agent subcontractor (IRS compliance requirement)
6. **CTA** — "Ready to work together?" → `openContact()` button

**Key facts:**
- 11 years of tax preparation and advisory experience
- IRS-authorized tax preparer (PTIN holder)
- EA representation via licensed IRS Enrolled Agent subcontractor
- Tools: ProSeries, Canopy Tax, QuickBooks
- Mission: make expert tax services accessible to millennials, Gen Z, digital creators, and small businesses

---

## 10. IRS Compliance Requirements

### Required disclosures (on every page footer):
> "Tax advice on this site is not intended to be used, and cannot be used, to avoid penalties under the Internal Revenue Code. EA representation provided by licensed IRS Enrolled Agent subcontractor."

### IRS Circular 230 compliance:
- Dedicated `/legal/circular-230` page linked from footer
- No guarantees of specific tax outcomes in copy
- No false claims about results ("we'll get you the biggest refund")
- PTIN referenced on About page

### Pricing disclaimer:
All prices displayed as "Starting from — complexity may vary" to avoid false advertising.

### Privacy:
- Existing Privacy Policy and Terms of Service preserved at `/privacy` and `/terms`
- HTTPS enforced (SiteLock badge in footer)

---

## 11. Technical Stack

**Pure HTML/CSS/JS — no framework, no build step.**

### File structure:
```
sparkletax.com/
├── index.html          # Homepage
├── services.html       # Services detail
├── segments.html       # Segments detail
├── packages.html       # Pricing
├── about.html          # About Mo K.
├── faq.html            # FAQ
├── contact.html        # Contact
├── privacy.html        # Privacy Policy (existing, restyled)
├── terms.html          # Terms of Service (existing, restyled)
├── legal/
│   └── circular-230.html
├── css/
│   ├── base.css        # Reset, variables, typography
│   ├── components.css  # Glass cards, buttons, badges, nav, footer
│   └── animations.css  # Sparkle, shimmer, float, drift keyframes
└── js/
    ├── contact.js      # Anti-bot mailto assembler
    └── nav.js          # Mobile menu, scroll behaviors
```

### CSS variables (design tokens):
```css
--bg-base: #080617;
--bg-mid: #0f0c29;
--gold-primary: #fbbf24;
--gold-dark: #d97706;
--gold-light: #fde68a;
--purple-accent: #7c3aed;
--glass-bg: rgba(255,255,255,0.04);
--glass-border: rgba(255,255,255,0.09);
--glass-blur: blur(16px);
--text-primary: #ffffff;
--text-secondary: rgba(255,255,255,0.6);
--text-muted: rgba(255,255,255,0.4);
```

### Responsive & Mobile-First Design

**Approach:** Mobile-first CSS — base styles target mobile, `min-width` media queries layer up to tablet and desktop.

#### Breakpoints:
| Breakpoint | Width | Layout changes |
|------------|-------|---------------|
| Mobile | < 480px | 1-col all grids, 24px gutters, full-width CTAs & buttons, stacked hero btns |
| Tablet | 480px–768px | 2-col services, 2-col segments, 2-col packages, reduced section padding |
| Desktop | 768px–1024px | 2-col services, 3-col segments, 3-col packages, standard layout |
| Wide | ≥ 1200px | 1200px max-width centered, 56px gutters |

#### Navigation (mobile):
- Desktop: horizontal link bar
- Mobile (< 768px): hamburger icon (☰) toggles full-screen overlay nav with gold accent links
- Sticky top nav retained on all breakpoints
- Sign In button always visible (never hidden behind hamburger)

#### Grid adjustments per breakpoint:
- **Services** (2×2 desktop → 2×2 tablet → 1-col mobile)
- **Segments** (3×3 desktop → 2-col tablet → 1-col mobile)
- **Packages** (3-col desktop → 1-col stacked mobile with featured card first)
- **Process steps** (4-col desktop → 2×2 tablet → 1-col mobile)
- **Trust bar** (5-item row desktop → 2-col grid mobile)
- **Footer** (4-col desktop → 2-col tablet → 1-col mobile)

#### Hero on mobile:
- H1 font-size: `clamp(32px, 8vw, 80px)`
- Sparkle animations reduced (fewer particles) for performance
- `backdrop-filter` graceful degradation: solid fallback background for unsupported browsers

#### Touch & performance:
- All hover effects have equivalent `:active` states for touch
- No hover-only content (benefit lists always visible, not hover-revealed)
- `prefers-reduced-motion` media query disables all keyframe animations
- Images/SVGs use `loading="lazy"` where applicable
- CSS animations use `will-change: transform, opacity` only on animated elements
- `backdrop-filter` with `@supports` guard and solid fallback

#### CSS file additions for responsive:
```
css/
├── base.css        # Reset, variables, typography (mobile-first)
├── components.css  # Glass cards, buttons, badges, nav, footer
├── animations.css  # Sparkle, shimmer, float, drift keyframes
└── responsive.css  # All @media queries in one file
```

### Accessibility:
- WCAG 2.1 AA color contrast minimum
- `aria-label` on all icon-only elements (hamburger, close button)
- `aria-expanded` on hamburger toggle
- Keyboard-navigable nav (Tab/Enter/Escape for mobile menu)
- Semantic HTML5 landmarks (`<nav>`, `<main>`, `<section>`, `<footer>`)
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">` on all pages
- Touch targets minimum 44×44px (buttons, nav links)

---

## 12. Git & Deployment Strategy

- Frequent commits after each page/component
- PRs for milestones: (1) base system, (2) homepage, (3) inner pages, (4) compliance + polish
- Deploy target: existing sparkletax.com host (static file drop-in)
- SiteLock badge preserved in footer

---

## 13. Out of Scope

- Blog / resource center (future phase)
- Live chat integration
- Booking/calendar system (Calendly — future)
- Backend contact form (pure mailto for now)
- CMS integration

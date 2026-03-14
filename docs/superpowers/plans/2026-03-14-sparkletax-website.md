# Sparkle Tax Advisory — Website Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, production-ready, IRS-compliant static website for Sparkle Tax Advisory with Aurora Dark glassmorphism design, Sparkle Gold accents, full mobile responsiveness, and anti-bot email contact.

**Architecture:** Pure HTML/CSS/JS — no framework, no build step. Shared CSS design system (4 files) and JS utilities (2 files) are loaded by every page. Each HTML page is self-contained and references shared assets via relative paths. Mobile-first CSS with `responsive.css` handling all breakpoints.

**Tech Stack:** HTML5 · CSS3 (custom properties, backdrop-filter, keyframe animations) · Vanilla JS (ES6) · html-validate (validation) · Node.js/npx (tooling only, not runtime)

**Spec:** `docs/superpowers/specs/2026-03-14-sparkletax-website-design.md`

---

## Chunk 1: Project Scaffolding + CSS Design System + JS Utilities

### Task 1: Initialize project structure and install validator

**Files:**
- Create: `package.json`
- Create: `css/base.css`
- Create: `css/components.css`
- Create: `css/animations.css`
- Create: `css/responsive.css`
- Create: `js/contact.js`
- Create: `js/nav.js`
- Create: `.htmlvalidate.json`

- [ ] **Step 1: Create .gitignore**

```bash
cat > /home/spark/sparkletax/.gitignore << 'EOF'
node_modules/
.superpowers/
.DS_Store
*.log
EOF
```

- [ ] **Step 2: Create package.json with html-validate dev dependency**

```bash
cd /home/spark/sparkletax
cat > package.json << 'EOF'
{
  "name": "sparkletax-website",
  "version": "1.0.0",
  "description": "Sparkle Tax Advisory website",
  "scripts": {
    "validate": "html-validate '*.html' 'legal/*.html'",
    "validate:file": "html-validate"
  },
  "devDependencies": {
    "html-validate": "^9.0.0"
  }
}
EOF
```

- [ ] **Step 2: Install html-validate**

```bash
cd /home/spark/sparkletax && npm install
```

Expected: `node_modules/` created, no errors.

- [ ] **Step 3: Create .htmlvalidate.json config**

```bash
cat > /home/spark/sparkletax/.htmlvalidate.json << 'EOF'
{
  "extends": ["html-validate:recommended"],
  "rules": {
    "no-trailing-whitespace": "off",
    "long-title": "off"
  }
}
EOF
```

- [ ] **Step 4: Create css/base.css — reset, CSS variables, typography**

```css
/* css/base.css — Reset, design tokens, typography */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg-base:       #080617;
  --bg-mid:        #0f0c29;
  --bg-card:       rgba(255, 255, 255, 0.04);
  --gold-primary:  #fbbf24;
  --gold-dark:     #d97706;
  --gold-light:    #fde68a;
  --gold-grad:     linear-gradient(135deg, #d97706, #fbbf24);
  --purple-accent: #7c3aed;
  --glass-border:  rgba(255, 255, 255, 0.09);
  --glass-blur:    blur(16px);
  --text-primary:  #ffffff;
  --text-secondary: rgba(255, 255, 255, 0.6);
  --text-muted:    rgba(255, 255, 255, 0.4);
  --radius-sm:     10px;
  --radius-md:     14px;
  --radius-lg:     20px;
  --radius-xl:     24px;
  --section-pad:   96px 56px;
  --gutter:        56px;
  --max-width:     1200px;
}

html { scroll-behavior: smooth; }

body {
  background: var(--bg-base);
  color: var(--text-primary);
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  min-height: 100vh;
  /* Fallback for browsers without backdrop-filter */
  background-image:
    radial-gradient(ellipse 60% 40% at 10% 20%, rgba(139,92,246,0.12) 0%, transparent 60%),
    radial-gradient(ellipse 50% 35% at 90% 80%, rgba(217,119,6,0.08) 0%, transparent 55%);
}

/* Accessibility: skip-to-content */
.skip-link {
  position: absolute; top: -40px; left: 16px;
  background: var(--gold-primary); color: #0f0c29;
  padding: 8px 16px; border-radius: var(--radius-sm);
  font-weight: 700; text-decoration: none; z-index: 9999;
  transition: top 0.2s;
}
.skip-link:focus { top: 8px; }

/* Typography */
h1, h2, h3, h4, h5, h6 { line-height: 1.15; font-weight: 800; }
h1 { font-size: clamp(32px, 6vw, 72px); font-weight: 900; }
h2 { font-size: clamp(28px, 4vw, 44px); }
h3 { font-size: clamp(18px, 2.5vw, 24px); }
p  { line-height: 1.7; }

/* Gold gradient text utility */
.text-gold {
  background: var(--gold-grad);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Section layout utility */
.section {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--section-pad);
}
.section-header { text-align: center; margin-bottom: 56px; }
.section-label {
  display: inline-block;
  color: var(--gold-primary);
  font-size: 11px; font-weight: 700;
  letter-spacing: 3px; text-transform: uppercase;
  margin-bottom: 14px;
}
.section-title { font-size: clamp(28px, 3.5vw, 38px); font-weight: 900; }
.section-sub {
  color: var(--text-secondary); font-size: 16px;
  margin-top: 12px; max-width: 520px;
  margin-left: auto; margin-right: auto;
}
.section-rule {
  width: 50px; height: 2px;
  background: linear-gradient(90deg, var(--purple-accent), var(--gold-primary));
  border-radius: 2px; margin: 20px auto 0;
}
.section-sep {
  height: 1px; max-width: var(--max-width); margin: 0 auto;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
}

/* Focus styles */
a:focus-visible, button:focus-visible {
  outline: 2px solid var(--gold-primary);
  outline-offset: 3px;
  border-radius: 4px;
}
```

- [ ] **Step 5: Create css/animations.css — all keyframes**

```css
/* css/animations.css — Keyframe animations for sparkle effects */

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-8px); }
}

@keyframes borderGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(251,191,36,0.15), 0 0 60px rgba(139,92,246,0.08); }
  50%       { box-shadow: 0 0 35px rgba(251,191,36,0.30), 0 0 80px rgba(139,92,246,0.15); }
}

@keyframes scanline {
  0%   { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}

@keyframes twinkle {
  0%   { opacity: 0; transform: scale(0) rotate(0deg); }
  30%  { opacity: 1; transform: scale(1) rotate(45deg); }
  70%  { opacity: 1; transform: scale(1.1) rotate(90deg); }
  100% { opacity: 0; transform: scale(0) rotate(180deg); }
}

@keyframes drift {
  0%   { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
  33%  { transform: translate(12px, -18px) rotate(120deg) scale(1.15); }
  66%  { transform: translate(-8px, -30px) rotate(240deg) scale(0.9); }
  100% { transform: translate(0, -48px) rotate(360deg) scale(0); opacity: 0; }
}

@keyframes pulseGlow {
  0%, 100% { opacity: 0.25; transform: scale(1); }
  50%       { opacity: 0.55; transform: scale(1.08); }
}

/* Shimmer sweep (applied via ::after on cards) */
@keyframes shimmerSweep {
  0%   { left: -100%; }
  100% { left: 150%; }
}

/* Reduce motion: disable all animations */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Sparkle elements */
.spark {
  position: absolute; pointer-events: none;
  display: flex; align-items: center; justify-content: center;
}
.spark svg { animation: twinkle var(--dur, 2.5s) ease-in-out var(--delay, 0s) infinite; }

.spark-dot {
  position: absolute; border-radius: 50%; pointer-events: none;
  animation: drift var(--dur, 4s) ease-in var(--delay, 0s) infinite;
}

.glow-orb {
  position: absolute; border-radius: 50%; pointer-events: none;
  animation: pulseGlow var(--dur, 5s) ease-in-out var(--delay, 0s) infinite;
  filter: blur(var(--blur, 40px));
}
```

- [ ] **Step 6: Create css/components.css — all reusable UI components**

```css
/* css/components.css — Nav, buttons, cards, trust bar, footer, hero */

/* ── BUTTONS ── */
.btn-gold {
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--gold-grad);
  color: #0f0c29; padding: 14px 32px; border-radius: var(--radius-md);
  font-size: 15px; font-weight: 700; cursor: pointer;
  border: none; text-decoration: none;
  box-shadow: 0 0 32px rgba(251,191,36,0.4), 0 4px 20px rgba(0,0,0,0.3);
  transition: box-shadow 0.2s, transform 0.2s;
}
.btn-gold:hover { box-shadow: 0 0 48px rgba(251,191,36,0.55); transform: translateY(-1px); }
.btn-gold:active { transform: translateY(0); }

.btn-ghost {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.2);
  backdrop-filter: var(--glass-blur);
  color: var(--text-primary); padding: 14px 32px; border-radius: var(--radius-md);
  font-size: 15px; font-weight: 600; cursor: pointer; text-decoration: none;
  transition: border-color 0.2s, background 0.2s;
}
.btn-ghost:hover { border-color: rgba(255,255,255,0.35); background: rgba(255,255,255,0.09); }

/* ── BADGE ── */
.badge {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(251,191,36,0.08); border: 1px solid rgba(251,191,36,0.3);
  border-radius: 24px; padding: 7px 18px;
  color: var(--gold-primary); font-size: 12px; font-weight: 600;
  letter-spacing: 1.5px; text-transform: uppercase;
  backdrop-filter: var(--glass-blur);
  animation: borderGlow 3s ease-in-out infinite;
}

/* ── GLASS CARD ── */
.glass-card {
  background: var(--bg-card);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  /* Fallback for browsers without backdrop-filter */
}
@supports not (backdrop-filter: blur(1px)) {
  .glass-card { background: rgba(15, 12, 41, 0.85); }
}

/* ── NAVIGATION ── */
.nav {
  position: sticky; top: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 var(--gutter); height: 72px;
  background: rgba(8, 6, 23, 0.78);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(255,255,255,0.07);
}
.nav::after {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(251,191,36,0.4), rgba(139,92,246,0.4), transparent);
}
.nav-logo { display: flex; align-items: center; gap: 12px; text-decoration: none; }
.nav-logo-text { font-size: 16px; font-weight: 800; color: var(--text-primary); }
.nav-links { display: flex; align-items: center; gap: 36px; list-style: none; }
.nav-links a {
  color: var(--text-secondary); font-size: 14px; text-decoration: none;
  transition: color 0.2s;
}
.nav-links a:hover, .nav-links a[aria-current="page"] { color: var(--gold-primary); }
.nav-signin { white-space: nowrap; }

/* Hamburger (mobile only — hidden on desktop) */
.nav-hamburger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: 8px;
  min-width: 44px; min-height: 44px; align-items: center; justify-content: center;
}
.nav-hamburger span {
  display: block; width: 22px; height: 2px;
  background: var(--text-primary); border-radius: 2px;
  transition: transform 0.3s, opacity 0.3s;
}
.nav-hamburger[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav-hamburger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.nav-hamburger[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* Mobile overlay nav */
.nav-overlay {
  display: none; position: fixed; inset: 0; z-index: 99;
  background: rgba(8,6,23,0.97); backdrop-filter: blur(20px);
  flex-direction: column; align-items: center; justify-content: center; gap: 32px;
}
.nav-overlay.open { display: flex; }
.nav-overlay a {
  color: var(--text-primary); font-size: 24px; font-weight: 700;
  text-decoration: none; letter-spacing: 1px;
  transition: color 0.2s;
}
.nav-overlay a:hover { color: var(--gold-primary); }
.nav-overlay .btn-gold { font-size: 16px; margin-top: 16px; }

/* ── TRUST BAR ── */
.trust-bar {
  display: flex; justify-content: center; align-items: center;
  flex-wrap: wrap;
  background: rgba(255,255,255,0.03);
  border-top: 1px solid rgba(251,191,36,0.12);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.trust-item {
  display: flex; align-items: center; gap: 10px;
  padding: 20px 40px;
  border-right: 1px solid rgba(255,255,255,0.07);
  color: var(--text-secondary); font-size: 13px;
}
.trust-item:last-child { border-right: none; }
.trust-icon { font-size: 18px; filter: drop-shadow(0 0 6px rgba(251,191,36,0.6)); }
.trust-label { font-weight: 600; color: rgba(255,255,255,0.8); display: block; }
.trust-sub { font-size: 11px; color: var(--text-muted); display: block; }

/* ── FOOTER ── */
.site-footer {
  background: rgba(0,0,0,0.2);
  border-top: 1px solid rgba(255,255,255,0.06);
}
.footer-grid {
  max-width: var(--max-width); margin: 0 auto;
  padding: 72px var(--gutter) 40px;
  display: grid; grid-template-columns: 2.5fr 1fr 1fr 1fr; gap: 48px;
}
.footer-brand-name {
  font-size: 17px; font-weight: 800; margin-bottom: 12px;
  display: flex; align-items: center; gap: 10px;
}
.footer-desc { color: var(--text-muted); font-size: 13px; line-height: 1.8; }
.footer-col h4 {
  color: var(--text-secondary); font-size: 11px; font-weight: 700;
  letter-spacing: 2px; text-transform: uppercase; margin-bottom: 16px;
}
.footer-col a {
  display: block; color: var(--text-muted); font-size: 13px;
  margin-bottom: 10px; text-decoration: none; transition: color 0.2s;
}
.footer-col a:hover { color: var(--gold-primary); }
.footer-bottom {
  max-width: var(--max-width); margin: 0 auto;
  padding: 20px var(--gutter) 32px;
  border-top: 1px solid rgba(255,255,255,0.06);
  color: rgba(255,255,255,0.22); font-size: 11px;
  line-height: 1.8; text-align: center;
}
.footer-bottom strong { color: rgba(255,255,255,0.35); }
```

- [ ] **Step 7: Create css/responsive.css — all @media queries**

```css
/* css/responsive.css — Mobile-first responsive overrides */

/* ── TABLET: 480px–768px ── */
@media (max-width: 768px) {
  :root {
    --section-pad: 64px 32px;
    --gutter: 32px;
  }

  /* Nav */
  .nav { padding: 0 24px; }
  .nav-links { display: none; }
  .nav-hamburger { display: flex; }

  /* Trust bar */
  .trust-bar { justify-content: flex-start; }
  .trust-item { padding: 14px 20px; border-right: none; border-bottom: 1px solid rgba(255,255,255,0.07); width: 50%; }

  /* Grids → 2-col */
  .services-grid   { grid-template-columns: 1fr 1fr; gap: 16px; }
  .segments-grid   { grid-template-columns: 1fr 1fr; gap: 14px; }
  .packages-grid   { grid-template-columns: 1fr; gap: 20px; }
  .process-grid    { grid-template-columns: 1fr 1fr; gap: 16px; }
  .process-grid::before { display: none; }

  /* Footer */
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
  .footer-col:first-child { grid-column: 1 / -1; }
}

/* ── MOBILE: < 480px ── */
@media (max-width: 480px) {
  :root {
    --section-pad: 48px 20px;
    --gutter: 20px;
  }

  /* Nav */
  .nav { padding: 0 16px; height: 60px; }

  /* Hero */
  .hero { padding: 64px 20px 48px; min-height: 85vh; }
  .hero-btns { flex-direction: column; align-items: stretch; }
  .btn-gold, .btn-ghost { width: 100%; justify-content: center; }
  /* Reduce sparkle count: hide smaller sparkles on mobile */
  .spark-sm { display: none; }

  /* Trust bar → 1-col */
  .trust-item { width: 100%; }

  /* Grids → 1-col */
  .services-grid   { grid-template-columns: 1fr; }
  .segments-grid   { grid-template-columns: 1fr; }
  .packages-grid   { grid-template-columns: 1fr; }
  .process-grid    { grid-template-columns: 1fr; }

  /* Packages: featured first on mobile via order */
  .pkg.featured { order: -1; }

  /* CTA section */
  .cta-btns { flex-direction: column; align-items: stretch; }

  /* Footer → 1-col */
  .footer-grid { grid-template-columns: 1fr; gap: 28px; }
  .footer-col:first-child { grid-column: auto; }
}

/* ── WIDE: ≥ 1200px ── */
@media (min-width: 1200px) {
  :root { --gutter: 56px; }
}

/* ── Touch targets (applies to all sizes) ── */
button, a, [role="button"] { min-height: 44px; }
nav a { min-height: 44px; display: inline-flex; align-items: center; }
```

- [ ] **Step 8: Create js/contact.js — anti-bot mailto assembler**

```js
/* js/contact.js — Anti-bot obfuscated mailto handler */

/**
 * Opens the user's email client with a pre-filled subject line.
 * The email address is assembled at runtime to defeat spam scrapers —
 * it is never present as a plain string in HTML source.
 */
function openContact(subject) {
  const u = 'ask';
  const d = ['sparkletax', 'com'].join('.');
  const s = subject || 'Tax\u0020Inquiry\u0020\u2014\u0020Sparkle\u0020Tax\u0020Advisory';
  window.location.href = 'mail\u0074o:' + u + '@' + d + '?subject=' + encodeURIComponent(s);
}

// Wire all elements with data-contact attribute on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-contact]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openContact(el.dataset.contactSubject || null);
    });
  });
});
```

- [ ] **Step 9: Create js/nav.js — mobile hamburger menu**

```js
/* js/nav.js — Mobile hamburger menu toggle */

document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('nav-hamburger');
  const overlay   = document.getElementById('nav-overlay');

  if (!hamburger || !overlay) return;

  function openMenu() {
    overlay.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    // Focus first link for keyboard users
    const firstLink = overlay.querySelector('a, button');
    if (firstLink) firstLink.focus();
  }

  function closeMenu() {
    overlay.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  hamburger.addEventListener('click', function () {
    const isOpen = overlay.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Close on overlay link click
  overlay.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeMenu();
    }
  });
});
```

- [ ] **Step 10: Write a minimal test HTML file to validate the setup works**

```bash
cat > /home/spark/sparkletax/_test.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Test</title>
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/animations.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
  <a href="#main" class="skip-link">Skip to content</a>
  <main id="main"><p>Setup test</p></main>
  <script src="js/contact.js"></script>
  <script src="js/nav.js"></script>
</body>
</html>
EOF
```

- [ ] **Step 11: Run html-validate on test file**

```bash
cd /home/spark/sparkletax && npx html-validate _test.html
```

Expected: no errors. Fix any issues before proceeding.

- [ ] **Step 12: Clean up test file and commit**

```bash
cd /home/spark/sparkletax && rm _test.html
git add css/ js/ package.json package-lock.json .htmlvalidate.json
git commit -m "feat: add CSS design system and JS utilities

- base.css: design tokens, typography, layout utilities
- animations.css: sparkle/shimmer/float keyframes + prefers-reduced-motion
- components.css: nav, buttons, glass cards, trust bar, footer
- responsive.css: mobile-first breakpoints (480/768/1200px)
- contact.js: anti-bot mailto assembler with data-contact attribute wiring
- nav.js: mobile hamburger toggle with a11y (aria, Escape key, focus mgmt)"
```

---

## Chunk 2: Homepage (index.html)

### Task 2: Build index.html

**Files:**
- Create: `index.html`

The homepage is a single long-scroll page with 8 sections. The shared CSS/JS from Chunk 1 handles all styling and behavior. Inline `<style>` blocks are only for hero-specific layout not covered in components.css.

- [ ] **Step 1: Create the full index.html**

```html
<!-- /home/spark/sparkletax/index.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Sparkle Tax Advisory — Expert tax services for individuals, families, digital creators, and small businesses. 11 years experience, IRS-authorized, EA-backed.">
  <title>Sparkle Tax Advisory | Expert Tax Services</title>
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/animations.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/responsive.css">
  <style>
    /* Hero section — page-specific layout */
    .hero {
      min-height: 94vh;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      text-align: center; padding: 80px 56px 70px;
      position: relative; overflow: hidden;
    }
    .hero-bg {
      position: absolute; inset: 0; z-index: 0;
      background:
        radial-gradient(ellipse 70% 55% at 15% 25%, rgba(139,92,246,0.2) 0%, transparent 60%),
        radial-gradient(ellipse 55% 45% at 85% 65%, rgba(217,119,6,0.16) 0%, transparent 55%),
        radial-gradient(ellipse 40% 35% at 50% 5%, rgba(251,191,36,0.08) 0%, transparent 50%);
    }
    .hero-scan {
      position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: linear-gradient(90deg, transparent, rgba(251,191,36,0.7), transparent);
      animation: scanline 8s linear infinite; opacity: 0.3; z-index: 1;
    }
    .hero > *:not(.hero-bg):not(.hero-scan):not(.spark):not(.spark-dot):not(.glow-orb) {
      position: relative; z-index: 2;
    }
    .hero-badge { margin-bottom: 28px; }
    .hero h1 { margin-bottom: 22px; }
    .hero p {
      color: var(--text-secondary); font-size: 18px;
      max-width: 600px; margin: 0 auto 44px;
    }
    .hero-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

    /* Services grid */
    .services-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
    .svc-tile {
      padding: 36px 32px; cursor: pointer; overflow: hidden;
      transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
      position: relative;
    }
    .svc-tile:hover {
      border-color: rgba(251,191,36,0.35);
      transform: translateY(-4px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(251,191,36,0.08);
    }
    .svc-tile::after {
      content: ''; position: absolute; top: 0; left: -100%; width: 60%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(251,191,36,0.07), transparent);
      transform: skewX(-20deg); transition: left 0.5s;
    }
    .svc-tile:hover::after { left: 150%; }
    .svc-icon-wrap {
      width: 52px; height: 52px; border-radius: 14px;
      background: rgba(251,191,36,0.1); border: 1px solid rgba(251,191,36,0.2);
      display: flex; align-items: center; justify-content: center;
      font-size: 24px; margin-bottom: 20px;
      box-shadow: 0 0 20px rgba(251,191,36,0.1);
    }
    .svc-title { font-size: 18px; font-weight: 700; margin-bottom: 10px; }
    .svc-desc { color: var(--text-secondary); font-size: 14px; line-height: 1.7; margin-bottom: 16px; }
    .svc-benefits { list-style: none; }
    .svc-benefits li {
      color: var(--text-secondary); font-size: 13px;
      padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.05);
      display: flex; align-items: center; gap: 8px;
    }
    .svc-benefits li::before { content: "✦"; color: var(--gold-primary); font-size: 10px; flex-shrink: 0; }
    .svc-cta { margin-top: 20px; }
    .svc-cta-link {
      color: var(--gold-primary); font-size: 13px; font-weight: 600;
      cursor: pointer; text-decoration: none; opacity: 0.8;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .svc-cta-link:hover { opacity: 1; }

    /* Segments grid */
    .segments-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .seg-tile {
      padding: 28px 24px; cursor: pointer;
      transition: border-color 0.25s, transform 0.2s, box-shadow 0.25s;
      position: relative; overflow: hidden;
    }
    .seg-tile:hover {
      border-color: rgba(251,191,36,0.4); transform: translateY(-3px);
      box-shadow: 0 16px 48px rgba(0,0,0,0.35), 0 0 24px rgba(251,191,36,0.08);
    }
    .seg-tile::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: linear-gradient(90deg, #7c3aed, #fbbf24, #ec4899, #7c3aed);
      opacity: 0; transition: opacity 0.25s;
    }
    .seg-tile:hover::before { opacity: 1; }
    .seg-icon { font-size: 28px; margin-bottom: 14px; display: block; }
    .seg-name { font-size: 16px; font-weight: 700; margin-bottom: 8px; }
    .seg-desc { color: var(--text-secondary); font-size: 13px; line-height: 1.6; margin-bottom: 14px; }
    .seg-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .seg-tag {
      background: rgba(251,191,36,0.08); border: 1px solid rgba(251,191,36,0.2);
      color: var(--text-secondary); font-size: 10px; padding: 3px 10px; border-radius: 20px;
    }

    /* Process */
    .process-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; position: relative; }
    .process-grid::before {
      content: ''; position: absolute; top: 26px; left: 12%; right: 12%; height: 1px;
      background: linear-gradient(90deg, transparent, rgba(251,191,36,0.3), rgba(139,92,246,0.3), transparent);
      z-index: 0;
    }
    .process-step { text-align: center; position: relative; z-index: 1; padding: 32px 20px; }
    .step-num {
      width: 52px; height: 52px; border-radius: 50%;
      background: linear-gradient(135deg, var(--purple-accent), var(--gold-dark));
      display: flex; align-items: center; justify-content: center;
      font-size: 20px; font-weight: 900; margin: 0 auto 16px;
      box-shadow: 0 0 24px rgba(217,119,6,0.3), 0 0 0 1px rgba(251,191,36,0.2);
      animation: float 4s ease-in-out infinite;
    }
    .process-step:nth-child(2) .step-num { animation-delay: 0.5s; }
    .process-step:nth-child(3) .step-num { animation-delay: 1s; }
    .process-step:nth-child(4) .step-num { animation-delay: 1.5s; }
    .step-title { font-size: 15px; font-weight: 700; margin-bottom: 8px; }
    .step-desc { color: var(--text-secondary); font-size: 13px; line-height: 1.6; }

    /* Packages */
    .packages-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; align-items: start; }
    .pkg { padding: 36px 28px; position: relative; transition: transform 0.25s; }
    .pkg:hover { transform: translateY(-6px); }
    .pkg.featured {
      background: rgba(251,191,36,0.06);
      border-color: rgba(251,191,36,0.3);
      box-shadow: 0 0 60px rgba(251,191,36,0.1), 0 20px 60px rgba(0,0,0,0.3);
      animation: borderGlow 3s ease-in-out infinite;
    }
    .pkg-popular {
      position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
      background: var(--gold-grad); color: #0f0c29;
      font-size: 10px; font-weight: 800; padding: 4px 16px;
      border-radius: 12px; letter-spacing: 1px; text-transform: uppercase;
      white-space: nowrap; box-shadow: 0 4px 16px rgba(251,191,36,0.4);
    }
    .pkg-tier { color: var(--text-muted); font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 10px; }
    .pkg-name { font-size: 20px; font-weight: 800; margin-bottom: 6px; }
    .pkg-price { font-size: 44px; font-weight: 900; color: var(--gold-primary); line-height: 1; margin: 16px 0 4px; }
    .pkg-price sup { font-size: 18px; vertical-align: super; font-weight: 600; }
    .pkg-from { color: var(--text-muted); font-size: 12px; margin-bottom: 24px; }
    .pkg-divider { height: 1px; background: rgba(255,255,255,0.08); margin-bottom: 20px; }
    .pkg-features { list-style: none; margin-bottom: 28px; }
    .pkg-features li {
      display: flex; align-items: flex-start; gap: 10px;
      color: var(--text-secondary); font-size: 14px;
      padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .pkg-features li::before { content: "✦"; color: var(--gold-primary); font-size: 10px; flex-shrink: 0; margin-top: 3px; }
    .pkg-btn {
      width: 100%; padding: 14px; border-radius: var(--radius-md);
      font-size: 14px; font-weight: 700; cursor: pointer; text-align: center;
      background: rgba(251,191,36,0.12); border: 1px solid rgba(251,191,36,0.3);
      color: var(--gold-primary); transition: background 0.2s;
    }
    .pkg.featured .pkg-btn {
      background: var(--gold-grad); color: #0f0c29; border: none;
      box-shadow: 0 8px 24px rgba(251,191,36,0.35);
    }

    /* CTA section */
    .cta-section {
      text-align: center; padding: 100px 56px;
      position: relative; overflow: hidden;
      background: linear-gradient(180deg, transparent, rgba(251,191,36,0.03) 50%, transparent);
      border-top: 1px solid rgba(251,191,36,0.1);
      border-bottom: 1px solid rgba(251,191,36,0.1);
    }
    .cta-glow {
      position: absolute; width: 400px; height: 400px;
      background: rgba(251,191,36,0.06); border-radius: 50%;
      left: 50%; top: 50%; transform: translate(-50%, -50%);
      filter: blur(80px);
    }
    .cta-section h2, .cta-section p, .cta-btns { position: relative; z-index: 1; }
    .cta-section p { color: var(--text-secondary); font-size: 17px; margin: 16px auto 36px; max-width: 520px; }
    .cta-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
    .btn-ghost-gold {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(251,191,36,0.08); border: 1px solid rgba(251,191,36,0.3);
      color: var(--gold-primary); padding: 13px 28px;
      border-radius: var(--radius-md); font-size: 14px; font-weight: 600; cursor: pointer;
      text-decoration: none; transition: background 0.2s;
    }
    .btn-ghost-gold:hover { background: rgba(251,191,36,0.14); }
  </style>
</head>
<body>
  <a href="#main" class="skip-link">Skip to main content</a>

  <!-- NAVIGATION -->
  <nav class="nav" aria-label="Main navigation">
    <a href="index.html" class="nav-logo" aria-label="Sparkle Tax Advisory home">
      <svg width="36" height="36" viewBox="0 0 38 38" fill="none" aria-hidden="true" focusable="false">
        <path d="M19 2C19 2 20.5 10 22 14C26 15.5 34 17 36 19C34 21 26 22.5 22 24C20.5 28 19 36 19 36C19 36 17.5 28 16 24C12 22.5 4 21 2 19C4 17 12 15.5 16 14C17.5 10 19 2 19 2Z" fill="url(#navGold)"/>
        <path d="M19 9C19 9 19.7 13.5 20.4 15.6C22.5 16.3 27 17.2 29 19C27 20.8 22.5 21.7 20.4 22.4C19.7 24.5 19 29 19 29C19 29 18.3 24.5 17.6 22.4C15.5 21.7 11 20.8 9 19C11 17.2 15.5 16.3 17.6 15.6C18.3 13.5 19 9 19 9Z" fill="rgba(255,255,255,0.28)"/>
        <defs><linearGradient id="navGold" x1="2" y1="2" x2="36" y2="36"><stop offset="0%" stop-color="#fbbf24"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>
      </svg>
      <span class="nav-logo-text"><span class="text-gold">Sparkle</span> Tax Advisory</span>
    </a>
    <ul class="nav-links" role="list">
      <li><a href="index.html" aria-current="page">Home</a></li>
      <li><a href="services.html">Services</a></li>
      <li><a href="segments.html">Segments</a></li>
      <li><a href="packages.html">Packages</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="faq.html">FAQ</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <a href="https://sparkletax.clientportal.com" class="btn-gold nav-signin" target="_blank" rel="noopener noreferrer">Sign In →</a>
    <button class="nav-hamburger" id="nav-hamburger" aria-label="Open navigation menu" aria-expanded="false" aria-controls="nav-overlay">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <!-- MOBILE OVERLAY NAV -->
  <div id="nav-overlay" class="nav-overlay" role="dialog" aria-label="Navigation menu" aria-modal="true">
    <a href="index.html">Home</a>
    <a href="services.html">Services</a>
    <a href="segments.html">Segments</a>
    <a href="packages.html">Packages</a>
    <a href="about.html">About</a>
    <a href="faq.html">FAQ</a>
    <a href="contact.html">Contact</a>
    <a href="https://sparkletax.clientportal.com" class="btn-gold" target="_blank" rel="noopener noreferrer">Sign In →</a>
  </div>

  <main id="main">

    <!-- HERO -->
    <section class="hero" aria-label="Hero">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="hero-scan" aria-hidden="true"></div>

      <!-- Ambient glow orbs -->
      <div class="glow-orb" style="--dur:6s;--delay:0s;--blur:90px;width:350px;height:350px;background:rgba(139,92,246,0.18);top:-80px;left:-60px;" aria-hidden="true"></div>
      <div class="glow-orb" style="--dur:8s;--delay:2s;--blur:80px;width:280px;height:280px;background:rgba(217,119,6,0.15);bottom:-40px;right:-40px;" aria-hidden="true"></div>
      <div class="glow-orb" style="--dur:7s;--delay:1s;--blur:60px;width:200px;height:200px;background:rgba(251,191,36,0.09);top:30%;right:8%;" aria-hidden="true"></div>

      <!-- 4-pointed sparkle stars -->
      <div class="spark" style="top:8%;left:6%;--dur:3s;--delay:0s" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M12 1C12 1 13 6 14 8.5C16.5 9.5 21 10.5 22 12C21 13.5 16.5 14.5 14 15.5C13 18 12 23 12 23C12 23 11 18 10 15.5C7.5 14.5 3 13.5 2 12C3 10.5 7.5 9.5 10 8.5C11 6 12 1 12 1Z" fill="#fbbf24" opacity=".9"/></svg></div>
      <div class="spark" style="top:12%;right:8%;--dur:2.8s;--delay:0.7s" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 1C12 1 13 6 14 8.5C16.5 9.5 21 10.5 22 12C21 13.5 16.5 14.5 14 15.5C13 18 12 23 12 23C12 23 11 18 10 15.5C7.5 14.5 3 13.5 2 12C3 10.5 7.5 9.5 10 8.5C11 6 12 1 12 1Z" fill="#fbbf24" opacity=".8"/></svg></div>
      <div class="spark" style="top:55%;left:3%;--dur:3.5s;--delay:1.2s" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 1C12 1 13 6 14 8.5C16.5 9.5 21 10.5 22 12C21 13.5 16.5 14.5 14 15.5C13 18 12 23 12 23C12 23 11 18 10 15.5C7.5 14.5 3 13.5 2 12C3 10.5 7.5 9.5 10 8.5C11 6 12 1 12 1Z" fill="#fbbf24" opacity=".7"/></svg></div>
      <div class="spark" style="bottom:20%;right:5%;--dur:2.4s;--delay:0.3s" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 1C12 1 13 6 14 8.5C16.5 9.5 21 10.5 22 12C21 13.5 16.5 14.5 14 15.5C13 18 12 23 12 23C12 23 11 18 10 15.5C7.5 14.5 3 13.5 2 12C3 10.5 7.5 9.5 10 8.5C11 6 12 1 12 1Z" fill="#fbbf24" opacity=".85"/></svg></div>
      <div class="spark spark-sm" style="top:70%;right:15%;--dur:4s;--delay:1.8s" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 1C12 1 13 6 14 8.5C16.5 9.5 21 10.5 22 12C21 13.5 16.5 14.5 14 15.5C13 18 12 23 12 23C12 23 11 18 10 15.5C7.5 14.5 3 13.5 2 12C3 10.5 7.5 9.5 10 8.5C11 6 12 1 12 1Z" fill="#fde68a" opacity=".9"/></svg></div>
      <div class="spark spark-sm" style="top:35%;right:3%;--dur:3.2s;--delay:0.5s" aria-hidden="true"><svg viewBox="0 0 24 24" width="12" height="12"><path d="M12 1C12 1 13 6 14 8.5C16.5 9.5 21 10.5 22 12C21 13.5 16.5 14.5 14 15.5C13 18 12 23 12 23C12 23 11 18 10 15.5C7.5 14.5 3 13.5 2 12C3 10.5 7.5 9.5 10 8.5C11 6 12 1 12 1Z" fill="#fde68a" opacity=".75"/></svg></div>
      <div class="spark spark-sm" style="top:20%;left:25%;--dur:2.6s;--delay:1.5s" aria-hidden="true"><svg viewBox="0 0 24 24" width="10" height="10"><path d="M12 1C12 1 13 6 14 8.5C16.5 9.5 21 10.5 22 12C21 13.5 16.5 14.5 14 15.5C13 18 12 23 12 23C12 23 11 18 10 15.5C7.5 14.5 3 13.5 2 12C3 10.5 7.5 9.5 10 8.5C11 6 12 1 12 1Z" fill="#fbbf24" opacity=".6"/></svg></div>
      <div class="spark spark-sm" style="top:80%;left:12%;--dur:3.8s;--delay:0.9s" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 1C12 1 13 6 14 8.5C16.5 9.5 21 10.5 22 12C21 13.5 16.5 14.5 14 15.5C13 18 12 23 12 23C12 23 11 18 10 15.5C7.5 14.5 3 13.5 2 12C3 10.5 7.5 9.5 10 8.5C11 6 12 1 12 1Z" fill="#f59e0b" opacity=".7"/></svg></div>
      <div class="spark spark-sm" style="top:45%;left:18%;--dur:2.2s;--delay:2.1s" aria-hidden="true"><svg viewBox="0 0 24 24" width="8" height="8"><path d="M12 1C12 1 13 6 14 8.5C16.5 9.5 21 10.5 22 12C21 13.5 16.5 14.5 14 15.5C13 18 12 23 12 23C12 23 11 18 10 15.5C7.5 14.5 3 13.5 2 12C3 10.5 7.5 9.5 10 8.5C11 6 12 1 12 1Z" fill="#fde68a" opacity=".8"/></svg></div>

      <!-- Drifting gold particles -->
      <div class="spark-dot" style="--dur:5s;--delay:0s;width:3px;height:3px;background:#fbbf24;bottom:40%;left:22%;box-shadow:0 0 6px rgba(251,191,36,0.9);" aria-hidden="true"></div>
      <div class="spark-dot" style="--dur:6s;--delay:1s;width:2px;height:2px;background:#fde68a;bottom:35%;left:60%;box-shadow:0 0 5px rgba(251,191,36,0.8);" aria-hidden="true"></div>
      <div class="spark-dot" style="--dur:4.5s;--delay:2s;width:3px;height:3px;background:#f59e0b;bottom:55%;right:25%;box-shadow:0 0 6px rgba(217,119,6,0.9);" aria-hidden="true"></div>
      <div class="spark-dot" style="--dur:7s;--delay:0.5s;width:2px;height:2px;background:#fbbf24;bottom:25%;left:40%;box-shadow:0 0 4px rgba(251,191,36,0.7);" aria-hidden="true"></div>
      <div class="spark-dot" style="--dur:5.5s;--delay:3s;width:3px;height:3px;background:#fde68a;bottom:60%;right:40%;box-shadow:0 0 6px rgba(251,191,36,0.8);" aria-hidden="true"></div>

      <div class="badge hero-badge">✦ IRS Authorized &nbsp;·&nbsp; 11 Years Experience &nbsp;·&nbsp; EA-Backed</div>
      <h1><span>Tax Expertise That </span><span class="text-gold">Sparkles.</span></h1>
      <p>Full-spectrum tax services for individuals, digital creators, families, and small businesses — handled with precision, care, and zero guesswork.</p>
      <div class="hero-btns">
        <a href="packages.html" class="btn-gold">View Our Packages →</a>
        <button class="btn-ghost" data-contact>✉ Send a Message</button>
      </div>
    </section>

    <!-- TRUST BAR -->
    <div class="trust-bar" aria-label="Trust indicators">
      <div class="trust-item"><span class="trust-icon" aria-hidden="true">⭐</span><div><span class="trust-label">11 Years</span><span class="trust-sub">Tax Experience</span></div></div>
      <div class="trust-item"><span class="trust-icon" aria-hidden="true">🛡️</span><div><span class="trust-label">EA-Backed</span><span class="trust-sub">IRS Enrolled Agent</span></div></div>
      <div class="trust-item"><span class="trust-icon" aria-hidden="true">⚡</span><div><span class="trust-label">ProSeries</span><span class="trust-sub">Professional Software</span></div></div>
      <div class="trust-item"><span class="trust-icon" aria-hidden="true">🔒</span><div><span class="trust-label">Canopy Portal</span><span class="trust-sub">Secure &amp; Encrypted</span></div></div>
      <div class="trust-item"><span class="trust-icon" aria-hidden="true">📊</span><div><span class="trust-label">QuickBooks</span><span class="trust-sub">Integrated Bookkeeping</span></div></div>
    </div>

    <!-- SERVICES OVERVIEW -->
    <section class="section" aria-labelledby="services-heading">
      <div class="section-header">
        <p class="section-label">✦ What We Do</p>
        <h2 id="services-heading" class="section-title">Full-Spectrum <span class="text-gold">Tax Services</span></h2>
        <p class="section-sub">From simple returns to complex business strategy — every service built around your specific situation.</p>
        <div class="section-rule" aria-hidden="true"></div>
      </div>
      <div class="services-grid">
        <div class="svc-tile glass-card">
          <div class="svc-icon-wrap" aria-hidden="true">📋</div>
          <h3 class="svc-title">Tax Preparation</h3>
          <p class="svc-desc">Accurate, IRS-compliant federal and state returns prepared using ProSeries professional software.</p>
          <ul class="svc-benefits" aria-label="Tax preparation benefits">
            <li>Federal &amp; multi-state returns</li>
            <li>W-2, 1099, K-1, Schedule C &amp; D</li>
            <li>Investment &amp; crypto income</li>
            <li>Education credits &amp; deductions</li>
            <li>Secure e-file direct to IRS</li>
          </ul>
          <div class="svc-cta"><a class="svc-cta-link" href="services.html#prep">Learn more ✦</a></div>
        </div>
        <div class="svc-tile glass-card">
          <div class="svc-icon-wrap" aria-hidden="true">🧭</div>
          <h3 class="svc-title">Tax Advisory</h3>
          <p class="svc-desc">Year-round strategic planning to minimize what you owe and position you for financial success.</p>
          <ul class="svc-benefits" aria-label="Tax advisory benefits">
            <li>Year-round planning sessions</li>
            <li>Quarterly tax guidance</li>
            <li>Tax-loss harvesting strategy</li>
            <li>Retirement contribution optimization</li>
            <li>Life event tax impact analysis</li>
          </ul>
          <div class="svc-cta"><a class="svc-cta-link" href="services.html#advisory">Learn more ✦</a></div>
        </div>
        <div class="svc-tile glass-card">
          <div class="svc-icon-wrap" aria-hidden="true">✅</div>
          <h3 class="svc-title">Tax Compliance</h3>
          <p class="svc-desc">Stay current, stay protected. We ensure you meet every IRS and state requirement.</p>
          <ul class="svc-benefits" aria-label="Tax compliance benefits">
            <li>IRS notice response &amp; resolution</li>
            <li>Back tax filing &amp; amnesty</li>
            <li>Penalty abatement assistance</li>
            <li>EA-backed IRS representation</li>
            <li>Regulatory change monitoring</li>
          </ul>
          <div class="svc-cta"><a class="svc-cta-link" href="services.html#compliance">Learn more ✦</a></div>
        </div>
        <div class="svc-tile glass-card">
          <div class="svc-icon-wrap" aria-hidden="true">💼</div>
          <h3 class="svc-title">Business Consulting</h3>
          <p class="svc-desc">Tax-smart business strategy for entrepreneurs and growing companies, from entity selection to exit planning.</p>
          <ul class="svc-benefits" aria-label="Business consulting benefits">
            <li>LLC, S-Corp &amp; C-Corp structuring</li>
            <li>Business return preparation</li>
            <li>QuickBooks bookkeeping review</li>
            <li>Payroll tax strategy</li>
            <li>Quarterly planning &amp; forecasting</li>
          </ul>
          <div class="svc-cta"><a class="svc-cta-link" href="services.html#business">Learn more ✦</a></div>
        </div>
      </div>
    </section>

    <div class="section-sep" aria-hidden="true"></div>

    <!-- SEGMENTS -->
    <section class="section" aria-labelledby="segments-heading">
      <div class="section-header">
        <p class="section-label">✦ Who We Serve</p>
        <h2 id="segments-heading" class="section-title">Tax Help for <span class="text-gold">Every Life Stage</span></h2>
        <p class="section-sub">Whether filing your first return or running a growing business — we have a package built for you.</p>
        <div class="section-rule" aria-hidden="true"></div>
      </div>
      <div class="segments-grid">
        <div class="seg-tile glass-card"><span class="seg-icon" aria-hidden="true">🎓</span><h3 class="seg-name">College Students</h3><p class="seg-desc">First-time filers, education credits, scholarship income, and student loan interest — stress-free first tax season.</p><div class="seg-tags"><span class="seg-tag">Education Credits</span><span class="seg-tag">1098-T</span><span class="seg-tag">First-Time Filer</span></div></div>
        <div class="seg-tile glass-card"><span class="seg-icon" aria-hidden="true">💻</span><h3 class="seg-name">Digital Creators</h3><p class="seg-desc">YouTube, TikTok, OnlyFans, Twitch — creator income, deductions, and self-employment taxes handled right.</p><div class="seg-tags"><span class="seg-tag">Schedule C</span><span class="seg-tag">Self-Employment</span><span class="seg-tag">Home Office</span></div></div>
        <div class="seg-tile glass-card"><span class="seg-icon" aria-hidden="true">🏢</span><h3 class="seg-name">Small Business</h3><p class="seg-desc">LLCs, S-Corps, sole props, and partnerships — compliance plus strategy to minimize your tax burden.</p><div class="seg-tags"><span class="seg-tag">Business Returns</span><span class="seg-tag">Payroll Tax</span><span class="seg-tag">Entity Planning</span></div></div>
        <div class="seg-tile glass-card"><span class="seg-icon" aria-hidden="true">🏠</span><h3 class="seg-name">Rental Property Owners</h3><p class="seg-desc">Depreciation, passive activity, 1031 exchanges, and Schedule E — maximize your real estate tax advantages.</p><div class="seg-tags"><span class="seg-tag">Schedule E</span><span class="seg-tag">Depreciation</span><span class="seg-tag">1031 Exchange</span></div></div>
        <div class="seg-tile glass-card"><span class="seg-icon" aria-hidden="true">📈</span><h3 class="seg-name">Investors</h3><p class="seg-desc">Capital gains, crypto, dividends, and portfolio strategy — minimize investment taxes year after year.</p><div class="seg-tags"><span class="seg-tag">Capital Gains</span><span class="seg-tag">Crypto</span><span class="seg-tag">Tax-Loss Harvest</span></div></div>
        <div class="seg-tile glass-card"><span class="seg-icon" aria-hidden="true">🪖</span><h3 class="seg-name">Military Personnel</h3><p class="seg-desc">Combat pay exclusions, PCS move deductions, multi-state filing for active duty and veterans.</p><div class="seg-tags"><span class="seg-tag">Combat Pay</span><span class="seg-tag">PCS Deductions</span><span class="seg-tag">Veterans</span></div></div>
        <div class="seg-tile glass-card"><span class="seg-icon" aria-hidden="true">👨‍👩‍👧</span><h3 class="seg-name">Families</h3><p class="seg-desc">Child tax credits, dependent care, education savings, and household planning — keep more of every paycheck.</p><div class="seg-tags"><span class="seg-tag">Child Tax Credit</span><span class="seg-tag">DCFSA</span><span class="seg-tag">529 Plans</span></div></div>
        <div class="seg-tile glass-card"><span class="seg-icon" aria-hidden="true">👴</span><h3 class="seg-name">Senior Citizens</h3><p class="seg-desc">Retirement income, RMDs, Social Security taxation, and Medicare — tax planning tailored to life after 60.</p><div class="seg-tags"><span class="seg-tag">RMDs</span><span class="seg-tag">Social Security</span><span class="seg-tag">Retirement Income</span></div></div>
        <div class="seg-tile glass-card"><span class="seg-icon" aria-hidden="true">🧑‍💻</span><h3 class="seg-name">Self-Employed</h3><p class="seg-desc">Freelancers, contractors, gig workers — quarterly estimates, SEP-IRA, deductions, all sorted.</p><div class="seg-tags"><span class="seg-tag">Quarterly Taxes</span><span class="seg-tag">SEP-IRA</span><span class="seg-tag">Gig Economy</span></div></div>
      </div>
    </section>

    <div class="section-sep" aria-hidden="true"></div>

    <!-- HOW IT WORKS -->
    <section class="section" aria-labelledby="process-heading">
      <div class="section-header">
        <p class="section-label">✦ The Process</p>
        <h2 id="process-heading" class="section-title">How It <span class="text-gold">Works</span></h2>
        <p class="section-sub">Four simple steps from first contact to filed return.</p>
        <div class="section-rule" aria-hidden="true"></div>
      </div>
      <ol class="process-grid" aria-label="How the process works">
        <li class="process-step glass-card"><div class="step-num" aria-hidden="true">1</div><h3 class="step-title">Send a Message</h3><p class="step-desc">Reach out via our secure contact form — we respond within 1 business day.</p></li>
        <li class="process-step glass-card"><div class="step-num" aria-hidden="true">2</div><h3 class="step-title">Choose a Package</h3><p class="step-desc">We match you to the right tier and onboard you into your encrypted Canopy client portal.</p></li>
        <li class="process-step glass-card"><div class="step-num" aria-hidden="true">3</div><h3 class="step-title">Upload Documents</h3><p class="step-desc">Share all tax documents securely through your portal — no email attachments needed.</p></li>
        <li class="process-step glass-card"><div class="step-num" aria-hidden="true">4</div><h3 class="step-title">Review &amp; File</h3><p class="step-desc">We prepare, you approve, we e-file directly with the IRS and state agencies.</p></li>
      </ol>
    </section>

    <div class="section-sep" aria-hidden="true"></div>

    <!-- PACKAGES PREVIEW -->
    <section class="section" aria-labelledby="packages-heading">
      <div class="section-header">
        <p class="section-label">✦ Packages &amp; Pricing</p>
        <h2 id="packages-heading" class="section-title">Transparent <span class="text-gold">Pricing</span></h2>
        <p class="section-sub">No hidden fees. No surprises. Every package includes secure portal access and direct communication with Mo K.</p>
        <div class="section-rule" aria-hidden="true"></div>
      </div>
      <div class="packages-grid">
        <div class="pkg glass-card">
          <p class="pkg-tier">Tier 1</p>
          <h3 class="pkg-name">Essential Simple Return</h3>
          <p class="pkg-price"><sup>$</sup>150</p>
          <p class="pkg-from">Starting from · complexity may vary</p>
          <div class="pkg-divider" aria-hidden="true"></div>
          <ul class="pkg-features" aria-label="Essential package features">
            <li>Federal 1040 return</li><li>W-2 &amp; basic 1099 income</li>
            <li>Standard deduction</li><li>Secure e-file to IRS</li><li>Canopy portal access</li>
          </ul>
          <button class="pkg-btn" data-contact data-contact-subject="Essential Simple Return — Sparkle Tax Advisory">Get Started →</button>
        </div>
        <div class="pkg featured glass-card">
          <span class="pkg-popular">✦ Most Popular</span>
          <p class="pkg-tier">Tier 2</p>
          <h3 class="pkg-name">Complete Individual Tax Package</h3>
          <p class="pkg-price"><sup>$</sup>375</p>
          <p class="pkg-from">Starting from · complexity may vary</p>
          <div class="pkg-divider" aria-hidden="true"></div>
          <ul class="pkg-features" aria-label="Complete individual package features">
            <li>Federal + state return(s)</li><li>Itemized deductions</li>
            <li>Investment &amp; crypto income</li><li>Education &amp; credits review</li>
            <li>Tax advisory consultation</li><li>Priority portal access</li>
          </ul>
          <button class="pkg-btn" data-contact data-contact-subject="Complete Individual Package — Sparkle Tax Advisory">Get Started →</button>
        </div>
        <div class="pkg glass-card">
          <p class="pkg-tier">Tier 3</p>
          <h3 class="pkg-name">Business &amp; Advisory Package</h3>
          <p class="pkg-price"><sup>$</sup>750</p>
          <p class="pkg-from">Starting from · complexity may vary</p>
          <div class="pkg-divider" aria-hidden="true"></div>
          <ul class="pkg-features" aria-label="Business package features">
            <li>Business return (LLC/S-Corp/Sole Prop)</li><li>Schedule C, E, or K-1</li>
            <li>Year-round advisory access</li><li>Quarterly tax planning</li>
            <li>QuickBooks review</li><li>Priority response &amp; portal</li>
          </ul>
          <button class="pkg-btn" data-contact data-contact-subject="Business &amp; Advisory Package — Sparkle Tax Advisory">Get Started →</button>
        </div>
      </div>
    </section>

    <!-- CTA SECTION -->
    <section class="cta-section" aria-labelledby="cta-heading">
      <div class="cta-glow" aria-hidden="true"></div>
      <div class="badge" style="margin-bottom:24px">✦ Ready to get started?</div>
      <h2 id="cta-heading">Tax season doesn't have to be stressful.<br><span class="text-gold">Let's make yours sparkle.</span></h2>
      <p>Send us a message — we'll match you to the right package and get you onboarded within 24 hours.</p>
      <div class="cta-btns">
        <button class="btn-gold" data-contact>✉ Send a Message</button>
        <a href="packages.html" class="btn-ghost-gold">View Packages →</a>
      </div>
    </section>

  </main>

  <!-- FOOTER -->
  <footer class="site-footer" aria-label="Site footer">
    <div class="footer-grid">
      <div>
        <div class="footer-brand-name">
          <svg width="20" height="20" viewBox="0 0 38 38" fill="none" aria-hidden="true"><path d="M19 2C19 2 20.5 10 22 14C26 15.5 34 17 36 19C34 21 26 22.5 22 24C20.5 28 19 36 19 36C19 36 17.5 28 16 24C12 22.5 4 21 2 19C4 17 12 15.5 16 14C17.5 10 19 2 19 2Z" fill="url(#footerGold)"/><defs><linearGradient id="footerGold" x1="2" y1="2" x2="36" y2="36"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs></svg>
          Sparkle Tax Advisory
        </div>
        <p class="footer-desc">Mo K., Tax Expert · 11 years of tax expertise · IRS-authorized preparer · EA representation by licensed Enrolled Agent subcontractor. Powered by ProSeries, QuickBooks &amp; Canopy Tax.</p>
      </div>
      <nav class="footer-col" aria-label="Services links">
        <h4>Services</h4>
        <a href="services.html#prep">Tax Preparation</a>
        <a href="services.html#advisory">Tax Advisory</a>
        <a href="services.html#compliance">Tax Compliance</a>
        <a href="services.html#business">Business Consulting</a>
      </nav>
      <nav class="footer-col" aria-label="Company links">
        <h4>Company</h4>
        <a href="about.html">About Mo K.</a>
        <a href="packages.html">Packages</a>
        <a href="faq.html">FAQ</a>
        <a href="contact.html">Contact</a>
      </nav>
      <nav class="footer-col" aria-label="Legal links">
        <h4>Legal</h4>
        <a href="privacy.html">Privacy Policy</a>
        <a href="terms.html">Terms of Service</a>
        <a href="legal/circular-230.html">IRS Circular 230</a>
      </nav>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Sparkle Tax Advisory · Mo K., Tax Expert · Tax preparation and advisory services ·
      <strong>IRS Circular 230 Disclosure:</strong> Tax advice on this site is not intended to be used, and cannot be used, to avoid penalties under the Internal Revenue Code. ·
      EA representation provided by licensed IRS Enrolled Agent subcontractor.</p>
      <a href="https://www.sitelock.com/verify.php?site=sparkletax.com" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:12px" aria-label="SiteLock security verification">
        <img src="https://seal.sitelock.com/seal/img/sitelock-badge-sm-shield-w-tm.png" alt="SiteLock" width="79" height="72" loading="lazy">
      </a>
    </div>
  </footer>

  <script src="js/contact.js"></script>
  <script src="js/nav.js"></script>
</body>
</html>
```

- [ ] **Step 2: Validate index.html**

```bash
cd /home/spark/sparkletax && npx html-validate index.html
```

Expected: 0 errors. Fix any issues.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add homepage (index.html)

Full homepage with hero sparkles, trust bar, services 2x2, segments 3x3,
4-step process, 3-tier packages preview, CTA, and footer with IRS disclosure."
```

---

## Chunk 3: Services, Segments, and Packages Pages

### Page Shell Template (used by Tasks 3–9)

All inner pages share this shell. Copy it, set the correct `aria-current="page"` on the matching nav link, set the `<title>`, `<meta name="description">`, and fill in `<main>`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="PAGE_DESCRIPTION">
  <title>PAGE_TITLE | Sparkle Tax Advisory</title>
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/animations.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/responsive.css">
  <style>
    .page-hero {
      padding: 80px var(--gutter) 64px; text-align: center;
      background: radial-gradient(ellipse 70% 50% at 50% 0%, rgba(139,92,246,0.15) 0%, transparent 60%);
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .page-hero .badge { margin-bottom: 20px; }
    .page-hero h1 { font-size: clamp(32px,5vw,56px); margin-bottom: 14px; }
    .page-hero p { color: var(--text-secondary); font-size: 17px; max-width: 560px; margin: 0 auto; }
    /* Add page-specific styles below */
  </style>
</head>
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  <nav class="nav" aria-label="Main navigation">
    <a href="index.html" class="nav-logo" aria-label="Sparkle Tax Advisory home">
      <svg width="36" height="36" viewBox="0 0 38 38" fill="none" aria-hidden="true" focusable="false">
        <path d="M19 2C19 2 20.5 10 22 14C26 15.5 34 17 36 19C34 21 26 22.5 22 24C20.5 28 19 36 19 36C19 36 17.5 28 16 24C12 22.5 4 21 2 19C4 17 12 15.5 16 14C17.5 10 19 2 19 2Z" fill="url(#ng1)"/>
        <path d="M19 9C19 9 19.7 13.5 20.4 15.6C22.5 16.3 27 17.2 29 19C27 20.8 22.5 21.7 20.4 22.4C19.7 24.5 19 29 19 29C19 29 18.3 24.5 17.6 22.4C15.5 21.7 11 20.8 9 19C11 17.2 15.5 16.3 17.6 15.6C18.3 13.5 19 9 19 9Z" fill="rgba(255,255,255,0.28)"/>
        <defs><linearGradient id="ng1" x1="2" y1="2" x2="36" y2="36"><stop offset="0%" stop-color="#fbbf24"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>
      </svg>
      <span class="nav-logo-text"><span class="text-gold">Sparkle</span> Tax Advisory</span>
    </a>
    <ul class="nav-links" role="list">
      <li><a href="index.html">Home</a></li>
      <li><a href="services.html">Services</a></li>
      <li><a href="segments.html">Segments</a></li>
      <li><a href="packages.html">Packages</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="faq.html">FAQ</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <a href="https://sparkletax.clientportal.com" class="btn-gold nav-signin" target="_blank" rel="noopener noreferrer">Sign In →</a>
    <button class="nav-hamburger" id="nav-hamburger" aria-label="Open navigation menu" aria-expanded="false" aria-controls="nav-overlay">
      <span></span><span></span><span></span>
    </button>
  </nav>
  <div id="nav-overlay" class="nav-overlay" role="dialog" aria-label="Navigation menu" aria-modal="true">
    <a href="index.html">Home</a>
    <a href="services.html">Services</a>
    <a href="segments.html">Segments</a>
    <a href="packages.html">Packages</a>
    <a href="about.html">About</a>
    <a href="faq.html">FAQ</a>
    <a href="contact.html">Contact</a>
    <a href="https://sparkletax.clientportal.com" class="btn-gold" target="_blank" rel="noopener noreferrer">Sign In →</a>
  </div>
  <main id="main">
    <!-- PAGE CONTENT HERE -->
  </main>
  <!-- FOOTER — identical on every page -->
  <footer class="site-footer" aria-label="Site footer">
    <div class="footer-grid">
      <div>
        <div class="footer-brand-name">
          <svg width="20" height="20" viewBox="0 0 38 38" fill="none" aria-hidden="true"><path d="M19 2C19 2 20.5 10 22 14C26 15.5 34 17 36 19C34 21 26 22.5 22 24C20.5 28 19 36 19 36C19 36 17.5 28 16 24C12 22.5 4 21 2 19C4 17 12 15.5 16 14C17.5 10 19 2 19 2Z" fill="url(#fg1)"/><defs><linearGradient id="fg1" x1="2" y1="2" x2="36" y2="36"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs></svg>
          Sparkle Tax Advisory
        </div>
        <p class="footer-desc">Mo K., Tax Expert · 11 years of tax expertise · IRS-authorized preparer · EA representation by licensed Enrolled Agent subcontractor. Powered by ProSeries, QuickBooks &amp; Canopy Tax.</p>
      </div>
      <nav class="footer-col" aria-label="Services links"><h4>Services</h4><a href="services.html#prep">Tax Preparation</a><a href="services.html#advisory">Tax Advisory</a><a href="services.html#compliance">Tax Compliance</a><a href="services.html#business">Business Consulting</a></nav>
      <nav class="footer-col" aria-label="Company links"><h4>Company</h4><a href="about.html">About Mo K.</a><a href="packages.html">Packages</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a></nav>
      <nav class="footer-col" aria-label="Legal links"><h4>Legal</h4><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Service</a><a href="legal/circular-230.html">IRS Circular 230</a></nav>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Sparkle Tax Advisory · Mo K., Tax Expert ·
      <strong>IRS Circular 230 Disclosure:</strong> Tax advice on this site is not intended to be used, and cannot be used, to avoid penalties under the Internal Revenue Code. ·
      EA representation provided by licensed IRS Enrolled Agent subcontractor.</p>
      <a href="https://www.sitelock.com/verify.php?site=sparkletax.com" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:12px" aria-label="SiteLock security verification">
        <img src="https://seal.sitelock.com/seal/img/sitelock-badge-sm-shield-w-tm.png" alt="SiteLock" width="79" height="72" loading="lazy">
      </a>
    </div>
  </footer>
  <script src="js/contact.js"></script>
  <script src="js/nav.js"></script>
</body>
</html>
```

Set `aria-current="page"` on the matching `<a>` inside `.nav-links` for each page (e.g. `<a href="services.html" aria-current="page">Services</a>`). For legal sub-pages use `href="../css/base.css"` etc. (one level up).

---

### Task 3: Build services.html

**Files:**
- Create: `services.html`

- [ ] **Step 1: Create services.html using the page shell template**

Title: `Our Tax Services` · Description: `Full-spectrum tax services from Sparkle Tax Advisory — preparation, advisory, compliance, and business consulting. IRS-authorized, EA-backed.`

Page-specific `<style>` additions (inside `<style>` in `<head>`):
```css
.services-detail { display: grid; gap: 40px; }
.svc-detail-card { padding: 40px; }
.svc-detail-card .svc-icon-wrap { width:60px;height:60px;font-size:28px;border-radius:16px;background:rgba(251,191,36,0.1);border:1px solid rgba(251,191,36,0.2);display:flex;align-items:center;justify-content:center;margin-bottom:24px;box-shadow:0 0 20px rgba(251,191,36,0.1); }
.svc-detail-card h2 { font-size:clamp(22px,3vw,30px);margin-bottom:14px; }
.svc-detail-card .svc-desc { color:var(--text-secondary);font-size:15px;line-height:1.8;margin-bottom:20px; }
.svc-detail-card .svc-profile { background:rgba(251,191,36,0.05);border:1px solid rgba(251,191,36,0.15);border-radius:var(--radius-md);padding:16px 20px;margin-top:20px; }
.svc-detail-card .svc-profile h4 { color:var(--gold-primary);font-size:11px;letter-spacing:2px;text-transform:uppercase;margin-bottom:8px; }
.svc-detail-card .svc-profile p { color:var(--text-secondary);font-size:13px;line-height:1.7; }
```

`<main>` content:
```html
<section class="page-hero" aria-label="Services hero">
  <div class="badge">✦ What We Do</div>
  <h1>Full-Spectrum <span class="text-gold">Tax Services</span></h1>
  <p>From simple returns to complex business strategy — every service is built around your specific situation.</p>
</section>
<section class="section" aria-labelledby="services-detail-heading">
  <h2 id="services-detail-heading" class="sr-only">Service Details</h2>
  <div class="services-detail">

    <div id="prep" class="svc-detail-card glass-card">
      <div class="svc-icon-wrap" aria-hidden="true">📋</div>
      <h2>Tax Preparation</h2>
      <p class="svc-desc">We prepare accurate, IRS-compliant federal and state tax returns using ProSeries professional software — the same platform used by top CPA firms nationwide. Every return is reviewed for accuracy and maximum deductions before e-filing directly with the IRS. Whether you have one W-2 or a complex portfolio of income sources, we handle it with precision.</p>
      <ul class="svc-benefits" aria-label="Tax preparation inclusions">
        <li>Federal 1040 &amp; multi-state returns</li>
        <li>W-2, 1099-NEC, 1099-DIV, 1099-B, K-1</li>
        <li>Schedule C, D, E, and SE</li>
        <li>Investment, dividend &amp; crypto income reporting</li>
        <li>Education credits (American Opportunity, Lifetime Learning)</li>
        <li>Child &amp; dependent care credits</li>
        <li>Secure e-file direct to IRS and state agencies</li>
        <li>Canopy client portal for secure document exchange</li>
      </ul>
      <div class="svc-profile">
        <h4>Best for</h4>
        <p>Individuals, families, students, gig workers, digital creators, military personnel, and anyone who needs a professionally prepared return — including first-time filers.</p>
      </div>
      <div style="margin-top:24px"><button class="btn-gold" data-contact data-contact-subject="Tax Preparation Inquiry — Sparkle Tax Advisory">Get Started →</button></div>
    </div>

    <div id="advisory" class="svc-detail-card glass-card">
      <div class="svc-icon-wrap" aria-hidden="true">🧭</div>
      <h2>Tax Advisory</h2>
      <p class="svc-desc">Year-round strategic tax planning designed to minimize your liability and maximize your financial position. We don't just file your taxes — we help you make smarter decisions throughout the year so you're never caught off guard at filing time. Our advisory approach is proactive, not reactive.</p>
      <ul class="svc-benefits" aria-label="Tax advisory inclusions">
        <li>Year-round tax planning sessions</li>
        <li>Estimated quarterly tax calculation &amp; guidance</li>
        <li>Tax-loss harvesting strategy for investors</li>
        <li>Retirement contribution optimization (IRA, SEP-IRA, 401k)</li>
        <li>Self-employment tax reduction strategies</li>
        <li>Life event planning (marriage, divorce, home purchase, inheritance)</li>
        <li>Business entity structure analysis</li>
      </ul>
      <div class="svc-profile">
        <h4>Best for</h4>
        <p>Self-employed individuals, investors, small business owners, digital creators, and anyone with complex financial situations who wants proactive — not reactive — tax strategy.</p>
      </div>
      <div style="margin-top:24px"><button class="btn-gold" data-contact data-contact-subject="Tax Advisory Inquiry — Sparkle Tax Advisory">Get Started →</button></div>
    </div>

    <div id="compliance" class="svc-detail-card glass-card">
      <div class="svc-icon-wrap" aria-hidden="true">✅</div>
      <h2>Tax Compliance</h2>
      <p class="svc-desc">Staying current with tax law isn't optional — and when issues arise with the IRS, the right representation matters. Our compliance services cover everything from routine annual filing to resolving IRS notices, back taxes, and penalty disputes. EA-backed representation means you have a licensed professional in your corner.</p>
      <ul class="svc-benefits" aria-label="Tax compliance inclusions">
        <li>IRS notice review, response &amp; resolution</li>
        <li>Back tax filing (multiple prior years)</li>
        <li>IRS Fresh Start &amp; amnesty program navigation</li>
        <li>Penalty abatement requests</li>
        <li>EA-backed IRS representation for audits &amp; appeals</li>
        <li>Payment plan (installment agreement) assistance</li>
        <li>Ongoing regulatory change monitoring</li>
      </ul>
      <div class="svc-profile">
        <h4>Best for</h4>
        <p>Anyone who has received an IRS notice, has unfiled returns, owes back taxes, faces an audit, or wants peace of mind that their filing is fully compliant.</p>
      </div>
      <div style="margin-top:24px"><button class="btn-gold" data-contact data-contact-subject="Tax Compliance Inquiry — Sparkle Tax Advisory">Get Started →</button></div>
    </div>

    <div id="business" class="svc-detail-card glass-card">
      <div class="svc-icon-wrap" aria-hidden="true">💼</div>
      <h2>Business Consulting</h2>
      <p class="svc-desc">From choosing the right entity structure to quarterly planning and year-end strategy, we provide tax-smart business guidance for entrepreneurs and growing companies. We work alongside your operations using QuickBooks to keep bookkeeping clean and ensure your business is positioned to minimize tax liability at every stage.</p>
      <ul class="svc-benefits" aria-label="Business consulting inclusions">
        <li>Business entity selection (LLC, S-Corp, C-Corp, Sole Prop)</li>
        <li>Business return preparation (1120S, 1065, Schedule C)</li>
        <li>QuickBooks bookkeeping review &amp; cleanup</li>
        <li>Payroll tax obligations &amp; self-employment strategy</li>
        <li>Quarterly tax planning &amp; estimated payments</li>
        <li>Year-end tax minimization strategies</li>
        <li>Business startup tax considerations</li>
      </ul>
      <div class="svc-profile">
        <h4>Best for</h4>
        <p>Small business owners, LLCs, S-Corps, sole proprietors, freelancers transitioning to a business entity, and entrepreneurs who want their business structured for maximum tax efficiency.</p>
      </div>
      <div style="margin-top:24px"><button class="btn-gold" data-contact data-contact-subject="Business Consulting Inquiry — Sparkle Tax Advisory">Get Started →</button></div>
    </div>

  </div>
</section>
<!-- CTA — copy from index.html cta-section block -->
```

Add `.sr-only` to base.css:
```css
.sr-only { position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0; }
```

- [ ] **Step 2: Validate**

```bash
cd /home/spark/sparkletax && npx html-validate services.html
```

Expected: 0 errors.

- [ ] **Step 3: Commit**

```bash
git add services.html css/base.css
git commit -m "feat: add services detail page with expanded benefit lists and client profiles"
```

---

### Task 4: Build segments.html

**Files:**
- Create: `segments.html`

- [ ] **Step 1: Create segments.html using the page shell template**

Title: `Who We Serve` · Description: `Sparkle Tax Advisory serves college students, digital creators, small businesses, military, families, seniors, investors, rental owners, and self-employed individuals.`

Page-specific `<style>` (add inside `<head><style>`):
```css
.segments-detail { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
.seg-detail-card { padding: 32px 28px; }
.seg-detail-card .seg-icon { font-size:36px;display:block;margin-bottom:16px; }
.seg-detail-card h2 { font-size:20px;margin-bottom:12px; }
.seg-detail-card p { color:var(--text-secondary);font-size:13px;line-height:1.7;margin-bottom:12px; }
.seg-detail-card .svc-benefits { margin-bottom:16px; }
.seg-detail-card .svc-benefits li { color:var(--text-secondary);font-size:12px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.05);display:flex;align-items:center;gap:8px; }
.seg-detail-card .svc-benefits li::before { content:"✦";color:var(--gold-primary);font-size:9px;flex-shrink:0; }
.seg-detail-card .seg-tags { display:flex;flex-wrap:wrap;gap:5px;margin-bottom:16px; }
.seg-detail-card .seg-tag { background:rgba(251,191,36,0.08);border:1px solid rgba(251,191,36,0.2);color:var(--text-secondary);font-size:10px;padding:3px 10px;border-radius:20px; }
@media (max-width:768px) { .segments-detail { grid-template-columns:1fr 1fr; } }
@media (max-width:480px) { .segments-detail { grid-template-columns:1fr; } }
```

`<main>` content — 9 segment cards, each following this pattern:
```html
<section class="page-hero" aria-label="Segments hero">
  <div class="badge">✦ Who We Serve</div>
  <h1>Tax Help for <span class="text-gold">Every Life Stage</span></h1>
  <p>Whether you're filing your first return or running a growing business — we have a solution built for you.</p>
</section>
<section class="section" aria-labelledby="segments-heading">
  <h2 id="segments-heading" class="sr-only">Client Segments</h2>
  <div class="segments-detail">

    <div class="seg-detail-card glass-card">
      <span class="seg-icon" aria-hidden="true">🎓</span>
      <h2>College Students</h2>
      <p>Filing taxes for the first time can be overwhelming. We make it simple, fast, and affordable — helping students claim every education credit and deduction they're entitled to.</p>
      <p>Whether you have scholarship income, work-study wages, or a part-time job, we'll make sure your first tax season is stress-free and fully compliant.</p>
      <ul class="svc-benefits" aria-label="Student tax services">
        <li>Federal 1040 with education credits</li>
        <li>1098-T tuition statement processing</li>
        <li>Scholarship &amp; fellowship income reporting</li>
        <li>Student loan interest deduction</li>
        <li>American Opportunity &amp; Lifetime Learning Credits</li>
      </ul>
      <div class="seg-tags"><span class="seg-tag">Education Credits</span><span class="seg-tag">1098-T</span><span class="seg-tag">First-Time Filer</span><span class="seg-tag">W-2</span></div>
      <button class="btn-gold" style="width:100%" data-contact data-contact-subject="Student Tax Services — Sparkle Tax Advisory">Get Started →</button>
    </div>

    <div class="seg-detail-card glass-card">
      <span class="seg-icon" aria-hidden="true">💻</span>
      <h2>Digital Creators</h2>
      <p>Content creation is a business, and it comes with complex tax obligations most platforms don't warn you about. We specialize in the creator economy — from YouTube ad revenue to OnlyFans subscriptions to brand deals.</p>
      <p>We'll maximize your deductions, handle self-employment tax, and make sure you're not overpaying the IRS on income that already has thin margins.</p>
      <ul class="svc-benefits" aria-label="Digital creator tax services">
        <li>Schedule C for creator business income</li>
        <li>Home office, equipment &amp; software deductions</li>
        <li>Platform 1099-NEC &amp; 1099-K processing</li>
        <li>Self-employment tax calculation &amp; reduction strategies</li>
        <li>Quarterly estimated tax planning</li>
      </ul>
      <div class="seg-tags"><span class="seg-tag">Schedule C</span><span class="seg-tag">Self-Employment</span><span class="seg-tag">Home Office</span><span class="seg-tag">1099-NEC</span></div>
      <button class="btn-gold" style="width:100%" data-contact data-contact-subject="Digital Creator Tax Services — Sparkle Tax Advisory">Get Started →</button>
    </div>

    <div class="seg-detail-card glass-card">
      <span class="seg-icon" aria-hidden="true">🏢</span>
      <h2>Small Business</h2>
      <p>Running a small business means juggling operations, clients, and finances simultaneously. Tax strategy shouldn't be an afterthought — it should be built into your business from day one.</p>
      <p>We provide full business tax compliance plus year-round strategic planning to keep your tax burden minimal and your cash flow healthy.</p>
      <ul class="svc-benefits" aria-label="Small business tax services">
        <li>LLC, S-Corp, C-Corp &amp; partnership returns</li>
        <li>Payroll tax compliance &amp; 941 filing</li>
        <li>Entity structure optimization</li>
        <li>QuickBooks bookkeeping review</li>
        <li>Quarterly tax planning &amp; estimated payments</li>
      </ul>
      <div class="seg-tags"><span class="seg-tag">Business Returns</span><span class="seg-tag">Payroll Tax</span><span class="seg-tag">Entity Planning</span><span class="seg-tag">QuickBooks</span></div>
      <button class="btn-gold" style="width:100%" data-contact data-contact-subject="Small Business Tax Services — Sparkle Tax Advisory">Get Started →</button>
    </div>

    <div class="seg-detail-card glass-card">
      <span class="seg-icon" aria-hidden="true">🏠</span>
      <h2>Rental Property Owners</h2>
      <p>Real estate investing creates unique and often misunderstood tax situations. Depreciation schedules, passive activity rules, and cost segregation can dramatically reduce your tax bill — but only if done correctly.</p>
      <p>We ensure your rental income is reported accurately and your deductions are fully maximized within IRS guidelines.</p>
      <ul class="svc-benefits" aria-label="Rental property tax services">
        <li>Schedule E preparation for rental income</li>
        <li>Depreciation schedule tracking &amp; reporting</li>
        <li>Passive activity loss rules navigation</li>
        <li>1031 exchange documentation support</li>
        <li>Short-term rental (Airbnb/VRBO) tax treatment</li>
      </ul>
      <div class="seg-tags"><span class="seg-tag">Schedule E</span><span class="seg-tag">Depreciation</span><span class="seg-tag">1031 Exchange</span><span class="seg-tag">Passive Income</span></div>
      <button class="btn-gold" style="width:100%" data-contact data-contact-subject="Rental Property Tax Services — Sparkle Tax Advisory">Get Started →</button>
    </div>

    <div class="seg-detail-card glass-card">
      <span class="seg-icon" aria-hidden="true">📈</span>
      <h2>Investors</h2>
      <p>Investment income — stocks, crypto, ETFs, dividends — comes with its own tax complexity. Short-term vs. long-term rates, wash sale rules, and crypto reporting requirements can significantly impact your bottom line.</p>
      <p>We help investors minimize capital gains exposure and deploy tax-efficient strategies year-round.</p>
      <ul class="svc-benefits" aria-label="Investor tax services">
        <li>Short &amp; long-term capital gains reporting</li>
        <li>Cryptocurrency &amp; NFT income reporting</li>
        <li>Tax-loss harvesting strategy</li>
        <li>Wash sale rule compliance</li>
        <li>Qualified dividend &amp; NIIT planning</li>
      </ul>
      <div class="seg-tags"><span class="seg-tag">Capital Gains</span><span class="seg-tag">Crypto</span><span class="seg-tag">Tax-Loss Harvest</span><span class="seg-tag">1099-B</span></div>
      <button class="btn-gold" style="width:100%" data-contact data-contact-subject="Investor Tax Services — Sparkle Tax Advisory">Get Started →</button>
    </div>

    <div class="seg-detail-card glass-card">
      <span class="seg-icon" aria-hidden="true">🪖</span>
      <h2>Military Personnel</h2>
      <p>Active duty, reserve, veterans, and military families face unique tax situations that civilian tax preparers often miss — from combat pay exclusions to PCS move deductions to multi-state filing requirements.</p>
      <p>We understand the Servicemembers Civil Relief Act, military-specific benefits, and how deployment affects your filing status.</p>
      <ul class="svc-benefits" aria-label="Military tax services">
        <li>Combat pay exclusion elections</li>
        <li>PCS permanent change of station deductions</li>
        <li>Multi-state filing for deployed service members</li>
        <li>VA benefits &amp; disability pay tax treatment</li>
        <li>SCRA interest rate &amp; tax relief navigation</li>
      </ul>
      <div class="seg-tags"><span class="seg-tag">Combat Pay</span><span class="seg-tag">PCS Deductions</span><span class="seg-tag">Veterans</span><span class="seg-tag">SCRA</span></div>
      <button class="btn-gold" style="width:100%" data-contact data-contact-subject="Military Tax Services — Sparkle Tax Advisory">Get Started →</button>
    </div>

    <div class="seg-detail-card glass-card">
      <span class="seg-icon" aria-hidden="true">👨‍👩‍👧</span>
      <h2>Families</h2>
      <p>Household taxes grow in complexity with every life milestone — marriage, children, education, home purchase. The tax code has significant benefits for families that go unclaimed every year.</p>
      <p>We make sure your family captures every available credit and deduction to maximize your refund or minimize what you owe.</p>
      <ul class="svc-benefits" aria-label="Family tax services">
        <li>Child Tax Credit &amp; Additional Child Tax Credit</li>
        <li>Dependent Care FSA &amp; Child &amp; Dependent Care Credit</li>
        <li>529 education savings plan contributions</li>
        <li>Head of Household filing status optimization</li>
        <li>Earned Income Tax Credit eligibility review</li>
      </ul>
      <div class="seg-tags"><span class="seg-tag">Child Tax Credit</span><span class="seg-tag">DCFSA</span><span class="seg-tag">529 Plans</span><span class="seg-tag">EITC</span></div>
      <button class="btn-gold" style="width:100%" data-contact data-contact-subject="Family Tax Services — Sparkle Tax Advisory">Get Started →</button>
    </div>

    <div class="seg-detail-card glass-card">
      <span class="seg-icon" aria-hidden="true">👴</span>
      <h2>Senior Citizens</h2>
      <p>Retirement brings new income sources — Social Security, RMDs, pension, investment withdrawals — each with different tax treatment. Navigating this landscape requires planning, not guesswork.</p>
      <p>We specialize in retirement-phase tax planning to help seniors preserve more of their income and avoid costly surprises.</p>
      <ul class="svc-benefits" aria-label="Senior tax services">
        <li>Social Security income tax treatment</li>
        <li>Required Minimum Distribution (RMD) planning</li>
        <li>Pension &amp; annuity income reporting</li>
        <li>Medicare premium &amp; IRMAA planning</li>
        <li>Qualified Charitable Distribution (QCD) strategy</li>
      </ul>
      <div class="seg-tags"><span class="seg-tag">RMDs</span><span class="seg-tag">Social Security</span><span class="seg-tag">Retirement Income</span><span class="seg-tag">Medicare</span></div>
      <button class="btn-gold" style="width:100%" data-contact data-contact-subject="Senior Tax Services — Sparkle Tax Advisory">Get Started →</button>
    </div>

    <div class="seg-detail-card glass-card">
      <span class="seg-icon" aria-hidden="true">🧑‍💻</span>
      <h2>Self-Employed</h2>
      <p>Freelancers, consultants, and gig workers bear the full burden of self-employment tax — but also have access to powerful deductions that reduce it significantly. The key is knowing how to use them.</p>
      <p>We handle quarterly estimates, deduction optimization, and retirement planning so you can focus on your work, not your taxes.</p>
      <ul class="svc-benefits" aria-label="Self-employed tax services">
        <li>Quarterly estimated tax calculation &amp; filing</li>
        <li>Self-employment tax deduction optimization</li>
        <li>SEP-IRA &amp; Solo 401k contribution planning</li>
        <li>Home office &amp; business expense deductions</li>
        <li>Health insurance premium deduction</li>
      </ul>
      <div class="seg-tags"><span class="seg-tag">Quarterly Taxes</span><span class="seg-tag">SEP-IRA</span><span class="seg-tag">Gig Economy</span><span class="seg-tag">Schedule C</span></div>
      <button class="btn-gold" style="width:100%" data-contact data-contact-subject="Self-Employed Tax Services — Sparkle Tax Advisory">Get Started →</button>
    </div>

  </div>
</section>
<!-- CTA — copy cta-section from index.html -->
```

- [ ] **Step 2: Validate**

```bash
cd /home/spark/sparkletax && npx html-validate segments.html
```

- [ ] **Step 3: Commit**

```bash
git add segments.html
git commit -m "feat: add segments detail page with full client profiles and benefit lists"
```

---

### Task 5: Build packages.html

**Files:**
- Create: `packages.html`

- [ ] **Step 1: Create packages.html using the page shell template**

Title: `Packages & Pricing` · Description: `Transparent tax service pricing from Sparkle Tax Advisory. Essential from $150, Complete Individual from $375, Business & Advisory from $750.`

Page-specific `<style>`:
```css
.packages-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:28px;align-items:start; }
.pkg { padding:36px 28px;position:relative;transition:transform .25s; }
.pkg:hover { transform:translateY(-6px); }
.pkg.featured { background:rgba(251,191,36,0.06);border-color:rgba(251,191,36,0.3);box-shadow:0 0 60px rgba(251,191,36,0.1),0 20px 60px rgba(0,0,0,0.3);animation:borderGlow 3s ease-in-out infinite; }
.pkg-popular { position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:var(--gold-grad);color:#0f0c29;font-size:10px;font-weight:800;padding:4px 16px;border-radius:12px;letter-spacing:1px;text-transform:uppercase;white-space:nowrap;box-shadow:0 4px 16px rgba(251,191,36,0.4); }
.pkg-tier { color:var(--text-muted);font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px; }
.pkg-name { font-size:20px;font-weight:800;margin-bottom:6px; }
.pkg-price { font-size:44px;font-weight:900;color:var(--gold-primary);line-height:1;margin:16px 0 4px; }
.pkg-price sup { font-size:18px;vertical-align:super;font-weight:600; }
.pkg-from { color:var(--text-muted);font-size:12px;margin-bottom:24px; }
.pkg-divider { height:1px;background:rgba(255,255,255,0.08);margin-bottom:20px; }
.pkg-features { list-style:none;margin-bottom:28px; }
.pkg-features li { display:flex;align-items:flex-start;gap:10px;color:var(--text-secondary);font-size:14px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05); }
.pkg-features li::before { content:"✦";color:var(--gold-primary);font-size:10px;flex-shrink:0;margin-top:3px; }
.pkg-btn { width:100%;padding:14px;border-radius:var(--radius-md);font-size:14px;font-weight:700;cursor:pointer;text-align:center;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.3);color:var(--gold-primary); }
.pkg.featured .pkg-btn { background:var(--gold-grad);color:#0f0c29;border:none;box-shadow:0 8px 24px rgba(251,191,36,0.35); }
/* Comparison table */
.compare-table { width:100%;border-collapse:collapse;margin-top:48px; }
.compare-table th { padding:14px 16px;text-align:left;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--gold-primary);border-bottom:1px solid rgba(251,191,36,0.2); }
.compare-table td { padding:12px 16px;font-size:14px;color:var(--text-secondary);border-bottom:1px solid rgba(255,255,255,0.05); }
.compare-table tr:last-child td { border-bottom:none; }
.compare-table .check { color:var(--gold-primary);font-size:16px; }
.compare-table .dash { color:rgba(255,255,255,0.2); }
@media (max-width:768px) { .packages-grid{grid-template-columns:1fr;} .pkg.featured{order:-1;} .compare-table{font-size:12px;} .compare-table th,.compare-table td{padding:10px 8px;} }
```

`<main>` content:
```html
<section class="page-hero">
  <div class="badge">✦ Packages &amp; Pricing</div>
  <h1>Transparent <span class="text-gold">Pricing</span></h1>
  <p>No hidden fees. No surprises. Every package includes secure Canopy portal access and direct communication with Mo K.</p>
</section>
<section class="section" aria-labelledby="packages-heading">
  <h2 id="packages-heading" class="sr-only">Pricing Packages</h2>
  <div class="packages-grid">
    <div class="pkg glass-card">
      <p class="pkg-tier">Tier 1</p>
      <h3 class="pkg-name">Essential Simple Return</h3>
      <p class="pkg-price"><sup>$</sup>150</p>
      <p class="pkg-from">Starting from · complexity may vary</p>
      <div class="pkg-divider"></div>
      <ul class="pkg-features"><li>Federal 1040 return</li><li>W-2 &amp; basic 1099 income</li><li>Standard deduction</li><li>Secure e-file to IRS</li><li>Canopy portal access</li></ul>
      <button class="pkg-btn" data-contact data-contact-subject="Essential Simple Return — Sparkle Tax Advisory">Get Started →</button>
    </div>
    <div class="pkg featured glass-card">
      <span class="pkg-popular">✦ Most Popular</span>
      <p class="pkg-tier">Tier 2</p>
      <h3 class="pkg-name">Complete Individual Tax Package</h3>
      <p class="pkg-price"><sup>$</sup>375</p>
      <p class="pkg-from">Starting from · complexity may vary</p>
      <div class="pkg-divider"></div>
      <ul class="pkg-features"><li>Federal + state return(s)</li><li>Itemized deductions</li><li>Investment &amp; crypto income</li><li>Education &amp; credits review</li><li>Tax advisory consultation</li><li>Priority portal access</li></ul>
      <button class="pkg-btn" data-contact data-contact-subject="Complete Individual Package — Sparkle Tax Advisory">Get Started →</button>
    </div>
    <div class="pkg glass-card">
      <p class="pkg-tier">Tier 3</p>
      <h3 class="pkg-name">Business &amp; Advisory Package</h3>
      <p class="pkg-price"><sup>$</sup>750</p>
      <p class="pkg-from">Starting from · complexity may vary</p>
      <div class="pkg-divider"></div>
      <ul class="pkg-features"><li>Business return (LLC/S-Corp/Sole Prop)</li><li>Schedule C, E, or K-1</li><li>Year-round advisory access</li><li>Quarterly tax planning</li><li>QuickBooks review</li><li>Priority response &amp; portal</li></ul>
      <button class="pkg-btn" data-contact data-contact-subject="Business &amp; Advisory Package — Sparkle Tax Advisory">Get Started →</button>
    </div>
  </div>
  <p style="text-align:center;color:var(--text-muted);font-size:13px;margin-top:20px">Final price depends on return complexity. <button class="svc-cta-link" data-contact style="background:none;border:none;cursor:pointer;font-size:13px">Contact us for a free assessment.</button></p>

  <!-- Comparison table -->
  <h3 style="text-align:center;margin-top:64px;margin-bottom:8px">Feature Comparison</h3>
  <p style="text-align:center;color:var(--text-muted);font-size:14px;margin-bottom:0">See exactly what's included in each tier.</p>
  <table class="compare-table" aria-label="Package feature comparison">
    <thead>
      <tr><th scope="col">Feature</th><th scope="col">Essential</th><th scope="col">Complete</th><th scope="col">Business</th></tr>
    </thead>
    <tbody>
      <tr><td>Federal return</td><td class="check">✦</td><td class="check">✦</td><td class="check">✦</td></tr>
      <tr><td>State return</td><td class="dash">—</td><td class="check">✦</td><td class="check">✦</td></tr>
      <tr><td>Itemized deductions</td><td class="dash">—</td><td class="check">✦</td><td class="check">✦</td></tr>
      <tr><td>Investment &amp; crypto income</td><td class="dash">—</td><td class="check">✦</td><td class="check">✦</td></tr>
      <tr><td>Tax advisory session</td><td class="dash">—</td><td class="check">✦</td><td class="check">✦</td></tr>
      <tr><td>Business return (LLC/S-Corp)</td><td class="dash">—</td><td class="dash">—</td><td class="check">✦</td></tr>
      <tr><td>Year-round advisory access</td><td class="dash">—</td><td class="dash">—</td><td class="check">✦</td></tr>
      <tr><td>Quarterly tax planning</td><td class="dash">—</td><td class="dash">—</td><td class="check">✦</td></tr>
      <tr><td>QuickBooks review</td><td class="dash">—</td><td class="dash">—</td><td class="check">✦</td></tr>
      <tr><td>Canopy portal access</td><td class="check">✦</td><td class="check">✦ Priority</td><td class="check">✦ Priority</td></tr>
    </tbody>
  </table>

  <!-- FAQ Teaser -->
  <h3 style="text-align:center;margin-top:64px;margin-bottom:8px">Common Pricing Questions</h3>
  <div style="max-width:680px;margin:24px auto 0;display:grid;gap:12px">
    <details class="glass-card" style="padding:20px 24px;cursor:pointer">
      <summary style="font-weight:700;font-size:15px;list-style:none;display:flex;justify-content:space-between;align-items:center">What does "starting from" mean? <span style="color:var(--gold-primary)">+</span></summary>
      <p style="margin-top:12px;color:var(--text-secondary);font-size:14px;line-height:1.7">Our starting prices reflect the minimum for a typical return in that tier. Final pricing depends on complexity — number of income sources, states, schedules, and advisory needs. We'll always give you a clear quote before starting any work.</p>
    </details>
    <details class="glass-card" style="padding:20px 24px;cursor:pointer">
      <summary style="font-weight:700;font-size:15px;list-style:none;display:flex;justify-content:space-between;align-items:center">Can I upgrade my package mid-year? <span style="color:var(--gold-primary)">+</span></summary>
      <p style="margin-top:12px;color:var(--text-secondary);font-size:14px;line-height:1.7">Yes. If your situation changes — you start a business, acquire rental property, or need year-round advisory — we'll upgrade your package and prorate appropriately. Just reach out and we'll figure it out together.</p>
    </details>
    <details class="glass-card" style="padding:20px 24px;cursor:pointer">
      <summary style="font-weight:700;font-size:15px;list-style:none;display:flex;justify-content:space-between;align-items:center">Are there any hidden fees? <span style="color:var(--gold-primary)">+</span></summary>
      <p style="margin-top:12px;color:var(--text-secondary);font-size:14px;line-height:1.7">No. The price we quote is the price you pay. There are no per-form fees, no portal fees, and no surprise invoices. If your return turns out to be more complex than originally discussed, we'll communicate any price change before proceeding.</p>
    </details>
  </div>
</section>
<!-- CTA — copy cta-section from index.html -->
```

- [ ] **Step 2: Validate**

```bash
cd /home/spark/sparkletax && npx html-validate packages.html
```

- [ ] **Step 3: Commit**

```bash
git add packages.html
git commit -m "feat: add packages pricing page with comparison table and FAQ teaser"
```

---

## Chunk 4: About, FAQ, Contact, and Legal Pages

### Task 6: Build about.html

**Files:**
- Create: `about.html`

- [ ] **Step 1: Create about.html using the page shell template**

Title: `About Mo K.` · Description: `Meet Mo K., Tax Expert — 11 years of tax experience, IRS-authorized preparer, EA-backed. Serving individuals, families, and small businesses at Sparkle Tax Advisory.`

Page-specific `<style>`:
```css
.about-bio { max-width:780px;margin:0 auto;padding:48px 40px; }
.about-bio p { color:var(--text-secondary);font-size:16px;line-height:1.8;margin-bottom:16px; }
.creds-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:40px; }
.cred-card { padding:28px 24px;text-align:center; }
.cred-icon { font-size:32px;display:block;margin-bottom:12px; }
.cred-title { font-size:15px;font-weight:700;margin-bottom:6px; }
.cred-desc { color:var(--text-secondary);font-size:13px;line-height:1.6; }
.tools-bar { display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-bottom:48px; }
.tool-pill { background:rgba(251,191,36,0.08);border:1px solid rgba(251,191,36,0.25);color:var(--gold-primary);padding:10px 24px;border-radius:24px;font-size:14px;font-weight:600; }
.ea-disclosure { max-width:780px;margin:0 auto;padding:28px 32px;border-color:rgba(251,191,36,0.35);background:rgba(251,191,36,0.05); }
.ea-disclosure h3 { color:var(--gold-primary);font-size:13px;letter-spacing:2px;text-transform:uppercase;margin-bottom:12px; }
.ea-disclosure p { color:var(--text-secondary);font-size:14px;line-height:1.8; }
@media (max-width:768px){.creds-grid{grid-template-columns:1fr 1fr;}}
@media (max-width:480px){.creds-grid{grid-template-columns:1fr;}.about-bio{padding:32px 20px;}}
```

`<main>` content:
```html
<section class="page-hero">
  <div class="badge">✦ 11 Years Experience</div>
  <h1><span class="text-gold">Mo K.</span>, Tax Expert</h1>
  <p>IRS-authorized tax preparer · EA-backed compliance · Serving individuals &amp; businesses</p>
</section>
<section class="section" aria-labelledby="about-heading">
  <h2 id="about-heading" class="sr-only">About Mo K.</h2>

  <!-- Bio -->
  <div class="about-bio glass-card">
    <p>With over 11 years of tax preparation and advisory experience, I founded Sparkle Tax Advisory with one mission: to make expert, personalized tax services accessible to everyone — not just those who can afford a big firm. I specialize in serving millennials, Gen Z professionals, digital creators, small business owners, and underserved communities who deserve the same caliber of tax expertise as any Fortune 500 company.</p>
    <p>I use ProSeries professional software — the gold standard for tax preparation — combined with Canopy Tax's secure client portal to ensure your documents are always protected and your experience is seamless. Every return I prepare is reviewed meticulously before filing. Every advisory session is tailored to your specific situation.</p>
    <p>Tax law is complex and constantly changing. My job is to stay ahead of it so you don't have to — and to make sure you're never leaving money on the table or paying more than you owe.</p>
  </div>

  <!-- Credentials -->
  <h3 style="text-align:center;margin:48px 0 24px">Credentials &amp; Expertise</h3>
  <div class="creds-grid">
    <div class="cred-card glass-card">
      <span class="cred-icon" aria-hidden="true">🏛️</span>
      <div class="cred-title">IRS-Authorized Preparer</div>
      <p class="cred-desc">Licensed tax preparer with active IRS PTIN, authorized to prepare and e-file federal and state returns.</p>
    </div>
    <div class="cred-card glass-card">
      <span class="cred-icon" aria-hidden="true">⭐</span>
      <div class="cred-title">11 Years Experience</div>
      <p class="cred-desc">Over a decade of hands-on tax preparation and strategic advisory for individuals, families, and businesses.</p>
    </div>
    <div class="cred-card glass-card">
      <span class="cred-icon" aria-hidden="true">🛡️</span>
      <div class="cred-title">EA-Backed Compliance</div>
      <p class="cred-desc">IRS Enrolled Agent representation available for audits, appeals, and IRS disputes via licensed EA subcontractor.</p>
    </div>
  </div>

  <!-- Tools -->
  <h3 style="text-align:center;margin-bottom:20px">Professional Tools</h3>
  <div class="tools-bar" aria-label="Software tools used">
    <span class="tool-pill">⚡ ProSeries Professional</span>
    <span class="tool-pill">🔒 Canopy Tax Portal</span>
    <span class="tool-pill">📊 QuickBooks</span>
  </div>

  <!-- EA Disclosure (required) -->
  <div class="ea-disclosure glass-card" role="note" aria-label="EA representation disclosure">
    <h3>EA Representation Disclosure</h3>
    <p>Enrolled Agent (EA) representation services are provided by a licensed IRS Enrolled Agent subcontractor. Mo K. is an IRS-authorized tax preparer (PTIN holder). EA representation is engaged on a case-by-case basis for clients requiring IRS representation, audit defense, or appeals. This arrangement complies with IRS Circular 230 requirements.</p>
  </div>

  <!-- CTA -->
  <div style="text-align:center;margin-top:48px">
    <p style="color:var(--text-secondary);font-size:17px;margin-bottom:24px">Ready to work with a tax expert who truly gets your situation?</p>
    <button class="btn-gold" data-contact data-contact-subject="Working With Mo K. — Sparkle Tax Advisory">✉ Let's Get Started</button>
  </div>
</section>
```

- [ ] **Step 2: Validate**

```bash
cd /home/spark/sparkletax && npx html-validate about.html
```

- [ ] **Step 3: Commit**

```bash
git add about.html
git commit -m "feat: add about page with bio, credentials, tools, and EA disclosure"
```

---

### Task 7: Build faq.html

**Files:**
- Create: `faq.html`

- [ ] **Step 1: Create faq.html using the page shell template**

Title: `FAQ` · Description: `Answers to common questions about Sparkle Tax Advisory's tax services, pricing, process, and IRS compliance.`

Page-specific `<style>`:
```css
.faq-group { margin-bottom:48px; }
.faq-group-title { font-size:13px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:var(--gold-primary);margin-bottom:16px; }
.faq-item { margin-bottom:10px; }
.faq-item summary { list-style:none;font-weight:700;font-size:15px;padding:18px 24px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;border-radius:var(--radius-md); }
.faq-item summary::-webkit-details-marker { display:none; }
.faq-item summary .faq-icon { color:var(--gold-primary);font-size:18px;flex-shrink:0;transition:transform .25s; }
.faq-item[open] summary .faq-icon { transform:rotate(45deg); }
.faq-item .faq-answer { padding:0 24px 20px;color:var(--text-secondary);font-size:14px;line-height:1.8; }
.faq-item .faq-answer a { color:var(--gold-primary); }
```

`<main>` content — use `<details class="faq-item glass-card">` for each Q&A:
```html
<section class="page-hero">
  <div class="badge">✦ FAQ</div>
  <h1>Frequently Asked <span class="text-gold">Questions</span></h1>
  <p>Everything you need to know about working with Sparkle Tax Advisory.</p>
</section>
<section class="section" aria-labelledby="faq-heading">
  <h2 id="faq-heading" class="sr-only">Frequently Asked Questions</h2>
  <div style="max-width:780px;margin:0 auto">

    <div class="faq-group">
      <p class="faq-group-title">✦ Getting Started</p>
      <details class="faq-item glass-card"><summary>Who is Sparkle Tax Advisory for? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>We serve a wide range of clients: college students filing for the first time, digital creators with complex income streams, self-employed professionals, small business owners, military personnel, families, investors, rental property owners, and seniors navigating retirement income. If you have taxes to file — we're for you.</p></div></details>
      <details class="faq-item glass-card"><summary>How do I get started? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>Simply <button class="svc-cta-link" data-contact style="background:none;border:none;cursor:pointer;font-size:14px">send us a message</button> describing your tax situation. We'll respond within 1 business day, recommend the right package, and get you set up in your secure Canopy client portal.</p></div></details>
      <details class="faq-item glass-card"><summary>What information do I need to provide? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>It depends on your situation, but typically: your W-2s, 1099s, last year's tax return, Social Security number, and any relevant financial documents (investment statements, mortgage interest, business income records). We'll send you a checklist once you're onboarded.</p></div></details>
      <details class="faq-item glass-card"><summary>How long does the process take? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>Most individual returns are completed within 5–7 business days of receiving all documents. Business returns and complex situations may take 7–14 business days. Extensions can be filed if needed to avoid penalties while we work through complex situations.</p></div></details>
    </div>

    <div class="faq-group">
      <p class="faq-group-title">✦ Pricing &amp; Packages</p>
      <details class="faq-item glass-card"><summary>What does "starting from" mean? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>Our listed prices are starting points for typical returns in each tier. Final pricing depends on complexity — number of income sources, states filed in, schedules required, and advisory needs. We always provide a clear quote before starting any work. No surprises.</p></div></details>
      <details class="faq-item glass-card"><summary>Are there any hidden fees? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>No. The price we quote is the price you pay. There are no per-form fees, portal access fees, or surprise invoices. If additional complexity is discovered mid-process, we communicate before proceeding.</p></div></details>
      <details class="faq-item glass-card"><summary>Can I upgrade my package mid-year? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>Yes — if your situation changes (you start a business, acquire rental property, or need ongoing advisory), we'll upgrade your package and prorate accordingly. Just reach out and we'll handle the transition seamlessly.</p></div></details>
      <details class="faq-item glass-card"><summary>Do you offer payment plans? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>We understand that tax services are an investment. <button class="svc-cta-link" data-contact data-contact-subject="Payment Plan Inquiry — Sparkle Tax Advisory" style="background:none;border:none;cursor:pointer;font-size:14px">Contact us</button> to discuss payment options for your specific situation.</p></div></details>
    </div>

    <div class="faq-group">
      <p class="faq-group-title">✦ The Process</p>
      <details class="faq-item glass-card"><summary>How do I share my documents? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>All documents are shared through your encrypted Canopy Tax client portal. Once onboarded, you'll have a secure login where you can upload files, review your return, and communicate with us — all in one place. We never accept sensitive documents via regular email.</p></div></details>
      <details class="faq-item glass-card"><summary>How do I know my data is secure? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>Canopy Tax uses bank-level 256-bit AES encryption for all stored files and TLS encryption for data in transit. Our site is SiteLock-secured. We never share your information with third parties outside of what's required for tax preparation (e.g., e-filing with the IRS).</p></div></details>
      <details class="faq-item glass-card"><summary>Do I need to come in person? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>No — our process is entirely remote. You upload documents through the portal, we prepare your return, you review and approve digitally, and we e-file. You never need to leave your home or office.</p></div></details>
      <details class="faq-item glass-card"><summary>When will my return be filed? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>We e-file your return immediately after you review and approve it. Federal returns are typically accepted by the IRS within 24–48 hours. State returns vary. You'll receive confirmation once accepted.</p></div></details>
    </div>

    <div class="faq-group">
      <p class="faq-group-title">✦ IRS &amp; Compliance</p>
      <details class="faq-item glass-card"><summary>What does "EA-backed" mean? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>An Enrolled Agent (EA) is a federally-licensed tax professional authorized by the IRS to represent taxpayers in all matters before the IRS — including audits, appeals, and collections. Sparkle Tax Advisory engages a licensed EA subcontractor for clients who need IRS representation. Mo K. is an IRS-authorized tax preparer; EA services are provided by the subcontractor on a case-by-case basis.</p></div></details>
      <details class="faq-item glass-card"><summary>What is IRS Circular 230? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>IRS Circular 230 governs the practice of tax professionals before the IRS. It establishes ethical and professional standards for tax preparers, including rules about written advice, competency, and conflicts of interest. Our full <a href="legal/circular-230.html">Circular 230 Disclosure</a> is available on this site.</p></div></details>
      <details class="faq-item glass-card"><summary>Can you represent me if I get audited? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>Yes. Through our licensed EA subcontractor, we can represent you before the IRS in audits, appeals, and collection matters. If you receive an IRS notice or audit letter, <button class="svc-cta-link" data-contact data-contact-subject="IRS Audit Representation — Sparkle Tax Advisory" style="background:none;border:none;cursor:pointer;font-size:14px">contact us immediately</button> so we can review it and respond on your behalf.</p></div></details>
      <details class="faq-item glass-card"><summary>Do you file extensions? <span class="faq-icon">+</span></summary><div class="faq-answer"><p>Yes. If you need more time, we can file an automatic extension (Form 4868 for individuals) to extend your filing deadline by 6 months. Note: an extension extends the time to file, not the time to pay — any taxes owed are still due by the original deadline. We'll calculate your estimated liability so you can pay on time and avoid penalties.</p></div></details>
    </div>

  </div>
</section>
<!-- CTA — copy cta-section from index.html -->
```

- [ ] **Step 2: Validate**

```bash
cd /home/spark/sparkletax && npx html-validate faq.html
```

- [ ] **Step 3: Commit**

```bash
git add faq.html
git commit -m "feat: add FAQ page with 16 Q&As across 4 categories"
```

---

### Task 8: Build contact.html

**Files:**
- Create: `contact.html`

- [ ] **Step 1: Create contact.html using the page shell template**

Title: `Contact Us` · Description: `Get in touch with Sparkle Tax Advisory. We respond within 1 business day. Email Mo K. directly for tax preparation, advisory, and compliance services.`

Page-specific `<style>`:
```css
.contact-grid { display:grid;grid-template-columns:1fr 1fr;gap:24px;max-width:900px;margin:0 auto; }
.contact-card { padding:36px 32px; }
.contact-card h2 { font-size:22px;margin-bottom:14px; }
.contact-card p { color:var(--text-secondary);font-size:15px;line-height:1.8;margin-bottom:20px; }
.contact-note { background:rgba(251,191,36,0.05);border:1px solid rgba(251,191,36,0.2);border-radius:var(--radius-md);padding:14px 18px;color:var(--text-secondary);font-size:13px;line-height:1.7;margin-top:16px; }
.checklist { list-style:none; }
.checklist li { color:var(--text-secondary);font-size:14px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);display:flex;align-items:flex-start;gap:10px; }
.checklist li::before { content:"✦";color:var(--gold-primary);font-size:10px;flex-shrink:0;margin-top:3px; }
@media (max-width:768px){.contact-grid{grid-template-columns:1fr;}}
```

`<main>` content:
```html
<section class="page-hero">
  <div class="badge">✦ We Respond Within 1 Business Day</div>
  <h1>Get in <span class="text-gold">Touch</span></h1>
  <p>Have a tax question or ready to get started? Send us a message — we'll be in touch promptly.</p>
</section>
<section class="section" aria-labelledby="contact-heading">
  <h2 id="contact-heading" class="sr-only">Contact Information</h2>
  <div class="contact-grid">
    <div class="contact-card glass-card">
      <h2>Send a Message</h2>
      <p>Click below to open your email client with a pre-filled subject line. Tell us about your tax situation — individual, business, or both — and we'll recommend the right package and next steps.</p>
      <button class="btn-gold" style="width:100%;justify-content:center" data-contact>✉ Send a Message</button>
      <div class="contact-note">
        <strong style="color:var(--gold-primary)">Response time:</strong> We typically respond within 1 business day.<br>
        <strong style="color:var(--gold-primary)">Existing client?</strong> Log in to your <a href="https://sparkletax.clientportal.com" target="_blank" rel="noopener noreferrer" style="color:var(--gold-primary)">Canopy client portal</a> to upload documents and message us directly.
      </div>
    </div>
    <div class="contact-card glass-card">
      <h2>What to Include</h2>
      <p>To help us respond quickly and accurately, include the following in your message:</p>
      <ul class="checklist" aria-label="Information to include in your message">
        <li>Your name and the tax year(s) you need help with</li>
        <li>Type of return (individual, business, or both)</li>
        <li>Your primary income sources (W-2, 1099, business, investments)</li>
        <li>Any IRS notices or letters you've received</li>
        <li>Any major life changes this year (marriage, new business, home purchase)</li>
        <li>Questions or specific concerns you'd like addressed</li>
      </ul>
    </div>
  </div>
</section>
<!-- Trust bar — copy trust-bar div from index.html -->
```

- [ ] **Step 2: Validate**

```bash
cd /home/spark/sparkletax && npx html-validate contact.html
```

- [ ] **Step 3: Commit**

```bash
git add contact.html
git commit -m "feat: add contact page with two-column layout and checklist"
```

---

### Task 9: Build legal pages

**Files:**
- Create: `privacy.html`
- Create: `terms.html`
- Create: `legal/circular-230.html`

Note: Legal sub-pages live in `legal/` subdirectory — use `../css/base.css` etc. for asset paths. Nav links also need `../` prefix (e.g. `../index.html`).

- [ ] **Step 1: Create legal/ directory**

```bash
mkdir -p /home/spark/sparkletax/legal
```

- [ ] **Step 2: Create privacy.html using the page shell template**

Title: `Privacy Policy` · Description: `Privacy Policy for Sparkle Tax Advisory. How we collect, use, and protect your information.`

`<main>` content (single-column glass card, `max-width: 780px; margin: 0 auto`):
```html
<section class="page-hero"><div class="badge">✦ Legal</div><h1><span class="text-gold">Privacy</span> Policy</h1><p>Last updated: January 2026</p></section>
<section class="section"><div style="max-width:780px;margin:0 auto" class="glass-card" style="padding:40px">
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Information We Collect</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:24px">We collect information you provide when using our services: name, contact information, Social Security number, tax documents, and financial information necessary to prepare your tax return. We also collect technical data (IP address, browser type) for security purposes.</p>
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">How We Use Your Information</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:24px">Your information is used solely to provide tax preparation and advisory services. We share information with the IRS and state tax agencies only as required for filing. We use Canopy Tax's encrypted platform for document storage. We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Data Security</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:24px">All documents are stored in Canopy Tax's encrypted portal (256-bit AES encryption). Our website is SiteLock-secured. We follow IRS Publication 4557 safeguards for protecting taxpayer data.</p>
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Data Retention</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:24px">We retain tax records for a minimum of 7 years as required by IRS guidelines. You may request deletion of your data (subject to legal retention requirements) by contacting us.</p>
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Contact</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8">Questions about this policy? <button class="svc-cta-link" data-contact data-contact-subject="Privacy Policy Inquiry — Sparkle Tax Advisory" style="background:none;border:none;cursor:pointer;font-size:14px">Contact us.</button></p>
</div></section>
```

- [ ] **Step 3: Create terms.html using the page shell template**

Title: `Terms of Service` · Description: `Terms of Service for Sparkle Tax Advisory.`

Same single-column glass card layout. Key sections: Scope of Services · Client Responsibilities · Payment Terms · Limitation of Liability · IRS Circular 230 Reference · Governing Law. Content for each:

```html
<!-- main content -->
<section class="page-hero"><div class="badge">✦ Legal</div><h1>Terms of <span class="text-gold">Service</span></h1><p>Last updated: January 2026</p></section>
<section class="section"><div style="max-width:780px;margin:0 auto" class="glass-card" style="padding:40px">
  <!-- Scope -->
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Scope of Services</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:24px">Sparkle Tax Advisory provides tax preparation, tax advisory, compliance, and business consulting services as described on this website. Services are provided by Mo K., Tax Expert, with EA representation provided by a licensed IRS Enrolled Agent subcontractor where required.</p>
  <!-- Client Responsibilities -->
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Client Responsibilities</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:24px">Clients are responsible for providing accurate, complete, and timely information. Sparkle Tax Advisory is not responsible for errors resulting from incomplete or inaccurate information provided by the client. Clients must review their return before approving e-filing.</p>
  <!-- Payment -->
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Payment Terms</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:24px">Fees are due prior to delivery of the completed return. Pricing is as listed on this website, starting from the amounts indicated. Final fees are confirmed before work begins. No refunds after a return has been e-filed.</p>
  <!-- Liability -->
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Limitation of Liability</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:24px">Sparkle Tax Advisory's liability is limited to the fees paid for the specific service at issue. We are not responsible for IRS penalties arising from inaccurate information provided by the client, changes in tax law after filing, or force majeure events.</p>
  <!-- Circular 230 -->
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">IRS Circular 230</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:24px">Tax advice provided by Sparkle Tax Advisory is not intended to be used, and cannot be used, to avoid penalties under the Internal Revenue Code. See our full <a href="legal/circular-230.html" style="color:var(--gold-primary)">Circular 230 Disclosure</a>.</p>
  <!-- Contact -->
  <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Contact</h2>
  <p style="color:var(--text-secondary);font-size:14px;line-height:1.8">Questions? <button class="svc-cta-link" data-contact data-contact-subject="Terms of Service Inquiry — Sparkle Tax Advisory" style="background:none;border:none;cursor:pointer;font-size:14px">Contact us.</button></p>
</div></section>
```

- [ ] **Step 4: Create legal/circular-230.html using the page shell template**

Note: In this file, all asset paths need `../` prefix: `../css/base.css`, `../js/contact.js`, etc. Nav links: `../index.html`, `../services.html`, etc.

Title: `IRS Circular 230 Disclosure` · Description: `IRS Circular 230 disclosure for Sparkle Tax Advisory. Understanding your rights and our obligations as tax professionals.`

`<main>` content:
```html
<section class="page-hero"><div class="badge">✦ Legal · IRS Compliance</div><h1>IRS Circular <span class="text-gold">230</span> Disclosure</h1><p>Our obligations and your rights under IRS regulations governing tax professionals.</p></section>
<section class="section"><div style="max-width:780px;margin:0 auto;display:grid;gap:20px">
  <div class="glass-card" style="padding:32px">
    <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">What is IRS Circular 230?</h2>
    <p style="color:var(--text-secondary);font-size:14px;line-height:1.8">IRS Circular 230 (31 CFR Part 10) governs the practice of attorneys, certified public accountants, enrolled agents, enrolled actuaries, enrolled retirement plan agents, and registered tax return preparers before the Internal Revenue Service. It establishes ethical and professional standards, including rules on written advice, competency requirements, conflicts of interest, and practitioner conduct.</p>
  </div>
  <div class="glass-card" style="padding:32px;border-color:rgba(251,191,36,0.35);background:rgba(251,191,36,0.05)">
    <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Our Circular 230 Disclosure</h2>
    <p style="color:var(--text-secondary);font-size:14px;line-height:1.8;margin-bottom:12px"><strong style="color:white">Required IRS Disclosure:</strong> Tax advice provided by Sparkle Tax Advisory — whether oral, written, or included on this website — is not intended to be used, and cannot be used, by any taxpayer for the purpose of avoiding tax penalties that may be imposed on the taxpayer by the Internal Revenue Service.</p>
    <p style="color:var(--text-secondary);font-size:14px;line-height:1.8">This disclosure is made pursuant to Treasury Department Circular 230 and applies to all tax advice provided by Sparkle Tax Advisory in connection with any federal tax matter.</p>
  </div>
  <div class="glass-card" style="padding:32px">
    <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">EA Representation Disclosure</h2>
    <p style="color:var(--text-secondary);font-size:14px;line-height:1.8">Enrolled Agent (EA) representation services are provided by a licensed IRS Enrolled Agent subcontractor. Mo K. is an IRS-authorized tax preparer (PTIN holder). EA representation is engaged on a case-by-case basis for matters requiring IRS representation, including audits, appeals, and collection proceedings. All EA representation complies with IRS Circular 230 requirements.</p>
  </div>
  <div class="glass-card" style="padding:32px">
    <h2 style="font-size:18px;margin-bottom:12px;color:var(--gold-primary)">Your Rights as a Taxpayer</h2>
    <p style="color:var(--text-secondary);font-size:14px;line-height:1.8">As a taxpayer, you have rights under the IRS Taxpayer Bill of Rights, including the right to quality service, the right to pay no more than the correct amount of tax, the right to challenge the IRS's position, and the right to retain representation. Visit <a href="https://www.irs.gov/taxpayer-bill-of-rights" target="_blank" rel="noopener noreferrer" style="color:var(--gold-primary)">irs.gov</a> for the complete Taxpayer Bill of Rights.</p>
  </div>
  <div style="text-align:center;padding:24px 0">
    <button class="btn-gold" data-contact data-contact-subject="Circular 230 / Compliance Question — Sparkle Tax Advisory">Questions? Contact Us →</button>
  </div>
</div></section>
```

- [ ] **Step 5: Validate all three**

```bash
cd /home/spark/sparkletax && npx html-validate privacy.html terms.html legal/circular-230.html
```

- [ ] **Step 6: Commit**

```bash
git add privacy.html terms.html legal/
git commit -m "feat: add privacy policy, terms of service, and IRS Circular 230 pages"
```

---

## Chunk 5: Responsive QA, Accessibility Polish, and Final Validation

### Task 10: Responsive QA pass

**Files:**
- Modify: `css/responsive.css` (fixes as needed)
- Modify: any HTML files with layout issues

- [ ] **Step 1: Start local dev server**

```bash
cd /home/spark/sparkletax && npx serve . -l 3000
```

Open `http://localhost:3000` in your browser. Check each page at 3 widths using DevTools device simulation:
- 375px (iPhone SE — smallest common mobile)
- 768px (tablet)
- 1280px (desktop)

Check for:
- No horizontal scroll at any width
- Nav hamburger appears at ≤768px, links hidden
- All grids collapse correctly (services 2→1, segments 3→2→1, packages 3→1, process 4→2→1)
- Featured package card appears first on mobile (`order: -1`)
- CTA buttons full-width on mobile
- Trust bar wraps cleanly to 2-col on mobile
- Footer grid collapses to 1-col on mobile
- Hero sparkles (`.spark-sm`) hidden on mobile (<480px)
- No text overflow or clipped content

- [ ] **Step 2: Fix any responsive issues found**

Edit `css/responsive.css` to correct discovered issues. Re-check in browser after each fix.

- [ ] **Step 3: Commit responsive fixes**

```bash
git add css/responsive.css
git commit -m "fix: responsive layout QA pass — mobile/tablet adjustments"
```

### Task 11: Accessibility audit

**Files:**
- Modify: Any HTML files with a11y issues

- [ ] **Step 1: Verify keyboard navigation on each page**

Tab through each page. Verify:
- Skip-to-content link appears on first Tab
- Nav links are reachable in order
- All buttons and links have visible focus rings (gold outline)
- Mobile hamburger opens overlay, Escape closes it, focus returns to hamburger
- `data-contact` buttons are keyboard-operable

- [ ] **Step 2: Verify screen reader labels**

Check all `aria-label`, `aria-current`, `aria-expanded`, `aria-hidden` attributes are present and accurate:
- Nav: `aria-label="Main navigation"`, current page link has `aria-current="page"`
- Hamburger: `aria-label="Open navigation menu"`, `aria-expanded`, `aria-controls`
- Decorative SVGs and emoji: `aria-hidden="true"`
- Section headings: all content sections have `aria-labelledby` pointing to an `h2`
- Lists used semantically (nav links as `<ul>`, process steps as `<ol>`, features as `<ul>`)

- [ ] **Step 3: Verify color contrast**

Check gold on dark background in browser DevTools accessibility panel. Minimum ratios:
- `#fbbf24` on `#080617` → should exceed 4.5:1 (it does — ~8:1)
- White on glass card (`rgba(255,255,255,0.04)` over dark bg) → verify body text passes
- Gold text on card backgrounds → verify passes

- [ ] **Step 4: Fix any a11y issues**

Update HTML as needed.

- [ ] **Step 5: Verify prefers-reduced-motion**

In Chrome DevTools → Rendering tab → Emulate CSS media feature → set `prefers-reduced-motion: reduce`. Reload the homepage. Verify all sparkle animations, scan line, floating numbers, and shimmer sweeps are stopped (CSS `animation-duration: 0.01ms`).

- [ ] **Step 6: Commit a11y fixes**

```bash
git add index.html services.html segments.html packages.html about.html faq.html contact.html privacy.html terms.html legal/circular-230.html
git commit -m "fix: accessibility audit — aria labels, focus management, contrast, reduced-motion"
```

### Task 12: Final HTML validation and cleanup

**Files:**
- All HTML files

- [ ] **Step 1: Run full validation suite**

```bash
cd /home/spark/sparkletax && npm run validate
```

Expected: 0 errors across all pages.

- [ ] **Step 2: Verify all internal links work**

Manually check (or use a link checker):
```bash
# Quick grep to find all href values pointing to local files
grep -h 'href="[^#h]' *.html legal/*.html | grep -oP 'href="\K[^"]+' | sort -u
```

Verify each listed file exists:
```bash
while IFS= read -r f; do [ -f "$f" ] || echo "MISSING: $f"; done < <(grep -h 'href="[^#h]' *.html legal/*.html | grep -oP 'href="\K[^"]+' | grep -v '^http' | sort -u)
```

- [ ] **Step 3: Final commit**

```bash
git add index.html services.html segments.html packages.html about.html faq.html contact.html privacy.html terms.html legal/circular-230.html css/ js/
git commit -m "chore: final validation pass — all pages validate, all links verified"
```

### Task 13: Open PR for review milestone

- [ ] **Step 1: Push to remote (skip if no remote configured yet)**

```bash
# Only run if a remote repository exists:
git remote -v  # confirm remote is set
git push -u origin main
```

- [ ] **Step 2: Create PR (skip if no remote configured)**

```bash
gh pr create \
  --title "feat: complete Sparkle Tax Advisory website revitalization" \
  --body "$(cat <<'EOF'
## Summary
- Aurora Dark glassmorphism design with Sparkle Gold accents
- 10 pages: Home, Services, Segments, Packages, About, FAQ, Contact, Privacy, Terms, Circular 230
- Pure HTML/CSS/JS — no framework, no build step
- Mobile-first responsive (480/768/1200px breakpoints)
- Anti-bot obfuscated mailto contact (no raw email in HTML)
- IRS Circular 230 compliant, EA disclosure on About and all footers
- Accessible: WCAG 2.1 AA, keyboard nav, aria labels, skip-to-content

## Test plan
- [ ] HTML validation passes (`npm run validate`) — 0 errors
- [ ] All pages display correctly at 375px, 768px, 1280px
- [ ] Mobile hamburger nav opens/closes, Escape key works
- [ ] All "Get Started" / "Send a Message" buttons open email client
- [ ] Sign In links to sparkletax.clientportal.com
- [ ] IRS Circular 230 link in footer of every page works
- [ ] All internal links resolve to existing files

🤖 Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
```

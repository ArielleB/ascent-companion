# Ascent Companion Design System

**Version:** 0.1  
**Status:** Draft  
**Last Updated:** 2026-07-22  
**Audience:** Product, design, and engineering

This document defines the visual and interaction language for Ascent Companion. It is the source of truth for building UI **before** homepage and feature implementation. Application code should not be updated until design tokens and components are explicitly mapped to this spec.

---

## 1. Brand Foundation

### 1.1 Design Principles

Ascent Companion serves women in technology navigating chronic illness. The interface must feel like a **steady career partner**—not a wellness clinic, not a lifestyle brand, and not a generic SaaS dashboard.

| Principle | What it means in UI |
|-----------|---------------------|
| **Calm** | Generous whitespace, muted surfaces, restrained motion, no alarm colors unless something is truly wrong |
| **Modern** | Clean typography, subtle depth, contemporary layout patterns; avoid dated gradients or skeuomorphism |
| **Professional** | Career-first language and visuals; credible enough for workplace conversations and resume prep |
| **Hopeful** | Warm accents and forward-looking copy tone; light without being saccharine or “inspirational poster” |
| **Trustworthy** | Clear hierarchy, consistent patterns, visible focus states, honest empty states, no dark patterns |
| **Inclusive** | Gender-neutral visual language; accessible contrast and motion; respects cognitive and energy limits |

### 1.2 What We Avoid

| Avoid | Why | Instead |
|-------|-----|---------|
| Clinical whites + cold blues | Feels like a patient portal | Warm stone surfaces + sage/teal primary |
| Pink, lavender, floral motifs | Reads as “for women only” or lifestyle, not career | Neutral base + grounded green/teal + warm accent |
| Medical iconography (crosses, stethoscopes) | Implies diagnosis/treatment | Career, navigation, growth metaphors |
| High-saturation “motivational” palettes | Feels performative when users may be low-energy | Soft contrast, one confident accent |
| Dense dashboards by default | Overwhelming during flares or brain fog | Progressive disclosure, scannable cards |
| Playful illustration overload | Undermines professional trust | Restrained icon use; typography-led layouts |

### 1.3 Voice & Tone (UI Copy)

- **Direct, warm, and respectful** — “Start a coaching chat” not “Begin your journey!”
- **Acknowledge reality without dramatizing** — “Pick up where you left off” not “You’ve got this, queen!”
- **Avoid clinical jargon** — “Workplace flexibility” not “symptom management plan”
- **Avoid gendered diminutives** — no “girl boss,” “superwoman,” or similar

---

## 2. Color Palette

Colors use **OKLCH** for perceptual uniformity and accessible tuning. Semantic tokens map to CSS variables for Tailwind/shadcn integration.

### 2.1 Core Brand Colors

| Token | OKLCH | Hex (approx.) | Role |
|-------|-------|---------------|------|
| `--ascent-brand` | `oklch(0.42 0.07 165)` | `#2F6B62` | Primary actions, links, key brand moments |
| `--ascent-brand-hover` | `oklch(0.38 0.08 165)` | `#255850` | Primary hover / pressed |
| `--ascent-brand-foreground` | `oklch(0.98 0.01 165)` | `#F7FBFA` | Text on primary surfaces |
| `--ascent-accent` | `oklch(0.72 0.09 55)` | `#C4A24E` | Hopeful highlight — badges, insights, sparing emphasis |
| `--ascent-accent-foreground` | `oklch(0.22 0.04 55)` | `#3D3420` | Text on accent surfaces |

**Rationale:** Sage/teal reads as calm and trustworthy (nature, stability) without hospital blue. Warm amber accent adds optimism without pink or purple “feminine” coding.

### 2.2 Neutrals (Surfaces & Text)

Light mode:

| Token | OKLCH | Usage |
|-------|-------|-------|
| `--background` / `--ascent-surface` | `oklch(0.97 0.012 85)` | Page background — warm stone, not pure white |
| `--ascent-surface-elevated` | `oklch(0.995 0.006 85)` | Cards, modals, raised panels |
| `--foreground` | `oklch(0.22 0.02 165)` | Primary body text |
| `--muted-foreground` | `oklch(0.48 0.03 165)` | Secondary text, captions, placeholders |
| `--border` | `oklch(0.88 0.015 85)` | Dividers, input borders |
| `--muted` | `oklch(0.94 0.012 85)` | Subtle fills, disabled backgrounds |

Dark mode:

| Token | OKLCH | Usage |
|-------|-------|-------|
| `--background` | `oklch(0.16 0.02 165)` | Page background |
| `--ascent-surface-elevated` | `oklch(0.24 0.025 165)` | Cards, panels |
| `--foreground` | `oklch(0.95 0.01 85)` | Primary text |
| `--muted-foreground` | `oklch(0.68 0.03 165)` | Secondary text |
| `--border` | `oklch(1 0 0 / 12%)` | Borders on dark surfaces |

### 2.3 Semantic Colors

| Token | Light OKLCH | Usage |
|-------|-------------|-------|
| `--destructive` | `oklch(0.577 0.245 27.325)` | Errors, destructive actions — use sparingly |
| `--success` | `oklch(0.55 0.10 145)` | Confirmations, completed states |
| `--warning` | `oklch(0.75 0.12 75)` | Caution, non-blocking alerts |
| `--info` | `oklch(0.55 0.06 230)` | Informational callouts — cooler than brand, not clinical |

**Rule:** Never use red/green alone to convey status. Pair with icon + text label.

### 2.4 Gradients & Atmosphere

| Token | Definition | Usage |
|-------|------------|-------|
| `--ascent-hero-gradient` | `145deg`: stone → soft sage → muted teal | Marketing hero, auth backgrounds — max one per viewport |
| `--ascent-subtle-glow` | Radial sage at 8% opacity | Optional behind hero headline — subtle only |

Gradients should feel like **morning light**, not startup neon.

### 2.5 Contrast Requirements

All text and interactive elements must meet **WCAG 2.2 AA**:

| Pairing | Minimum ratio |
|---------|---------------|
| Body text on background | 4.5:1 |
| Large text (≥ 18px regular / 14px bold) | 3:1 |
| UI components & focus indicators | 3:1 |
| Primary button label on `--ascent-brand` | 4.5:1 |

Validate with APCA or contrast checker whenever tokens change.

### 2.6 Color Usage Rules

1. **One primary action per section** — filled brand button; secondary actions use outline or ghost.
2. **Accent is an highlight, not a second primary** — insights, tags, one stat; never full-width accent buttons.
3. **Muted surfaces for rest** — dashboard default; reserve strong color for CTAs and active states.
4. **Dark mode is first-class** — every semantic token has a dark value; no hard-coded hex in components.

---

## 3. Typography

### 3.1 Typefaces

| Role | Font | Fallback stack | Why |
|------|------|----------------|-----|
| **Display / headings** | [Fraunces](https://fonts.google.com/specimen/Fraunces) | Georgia, serif | Warm, distinctive, professional — avoids generic SaaS sans |
| **UI / body** | [DM Sans](https://fonts.google.com/specimen/DM+Sans) | system-ui, sans-serif | Highly legible, neutral, works at small sizes |
| **Monospace** | [Geist Mono](https://vercel.com/font) | ui-monospace, monospace | Code snippets, optional metadata |

**Do not use:** Inter, Roboto, Arial as primary brand fonts. Avoid script or overly rounded “friendly” display faces.

### 3.2 Type Scale (Mobile-First)

Base: `16px` (`1rem`) on mobile — never below 16px for body inputs (prevents iOS zoom).

| Token | Mobile | Desktop (≥ `768px`) | Weight | Line height | Use |
|-------|--------|---------------------|--------|-------------|-----|
| `display-xl` | 2.25rem / 36px | 3rem / 48px | 600 | 1.15 | Hero headline (homepage) |
| `display-lg` | 1.875rem / 30px | 2.25rem / 36px | 600 | 1.2 | Page titles |
| `heading-md` | 1.25rem / 20px | 1.5rem / 24px | 600 | 1.3 | Section headings |
| `heading-sm` | 1.125rem / 18px | 1.125rem / 18px | 500 | 1.35 | Card titles |
| `body-lg` | 1.125rem / 18px | 1.125rem / 18px | 400 | 1.6 | Lead paragraphs |
| `body-md` | 1rem / 16px | 1rem / 16px | 400 | 1.6 | Default body |
| `body-sm` | 0.875rem / 14px | 0.875rem / 14px | 400 | 1.5 | Captions, helper text |
| `label` | 0.875rem / 14px | 0.875rem / 14px | 500 | 1.4 | Form labels |
| `overline` | 0.75rem / 12px | 0.8125rem / 13px | 500 | 1.4 | Eyebrows, uppercase optional |

### 3.3 Typography Rules

- **Max line length:** 65–75 characters (`max-w-prose` / ~`42rem`) for long-form content.
- **Heading hierarchy:** One `h1` per page; never skip levels (`h1` → `h3`).
- **Letterspacing:** Default for body; `tracking-tight` on display only.
- **All caps:** Sparingly for overlines; never for paragraphs or buttons.
- **Bold for emphasis**, not color alone.

### 3.4 CSS Variable Mapping (Future Implementation)

```css
--font-heading: var(--font-fraunces);
--font-sans: var(--font-dm-sans);
--font-mono: var(--font-geist-mono);
```

---

## 4. Spacing System

Based on a **4px base unit** aligned with Tailwind’s default scale.

### 4.1 Spacing Scale

| Token | Value | Tailwind | Typical use |
|-------|-------|----------|-------------|
| `space-1` | 4px | `1` | Tight icon gaps |
| `space-2` | 8px | `2` | Inline spacing, compact lists |
| `space-3` | 12px | `3` | Form field internal padding |
| `space-4` | 16px | `4` | Card padding (sm), stack gaps |
| `space-5` | 20px | `5` | — |
| `space-6` | 24px | `6` | Section padding (mobile), card padding |
| `space-8` | 32px | `8` | Section gaps |
| `space-10` | 40px | `10` | — |
| `space-12` | 48px | `12` | Large section breaks |
| `space-16` | 64px | `16` | Hero vertical padding (desktop) |
| `space-20` | 80px | `20` | Marketing section separation |

### 4.2 Layout Spacing

| Context | Mobile | Desktop (≥ `1024px`) |
|---------|--------|----------------------|
| Page horizontal padding | `16px` (`px-4`) | `24px` (`px-6`) |
| Max content width | `100%` | `1152px` (`max-w-6xl`) |
| Section vertical rhythm | `48–64px` | `64–96px` |
| Card grid gap | `16px` | `24px` |
| Stack gap (related items) | `12–16px` | `16–24px` |

### 4.3 Density Modes (Future)

For users who prefer compact UI (optional setting post-MVP):

- **Comfortable (default):** scale above
- **Compact:** reduce vertical padding by one step (`py-6` → `py-4`); never reduce touch targets below 44px

### 4.4 Border Radius

| Token | Value | Use |
|-------|-------|-----|
| `--radius-sm` | `6px` | Chips, small badges |
| `--radius-md` | `8px` | Inputs, buttons |
| `--radius-lg` | `10px` (`0.625rem` base) | Cards, dialogs |
| `--radius-xl` | `14px` | Feature cards, marketing blocks |
| `full` | `9999px` | Avatars, pill badges only |

Corners are **soft, not bubbly** — avoid pill-shaped primary buttons.

---

## 5. Button Styles

Built on shadcn/ui `Button` with Base UI primitives. All buttons meet **44×44px minimum touch target** on mobile (via padding or `min-h-11`).

### 5.1 Variants

| Variant | Background | Border | Text | Use |
|---------|------------|--------|------|-----|
| **Primary (default)** | `--ascent-brand` | transparent | `--ascent-brand-foreground` | One main CTA per view |
| **Secondary** | `--secondary` | transparent | `--secondary-foreground` | Supporting actions |
| **Outline** | transparent | `--border` | `--foreground` | Alternate CTAs, “Learn more” |
| **Ghost** | transparent | transparent | `--foreground` | Nav, tertiary actions |
| **Destructive** | `--destructive` at 10% | transparent | `--destructive` | Delete account, remove data |
| **Link** | transparent | none | `--ascent-brand` | Inline text actions |

### 5.2 Sizes

| Size | Height | Horizontal padding | Font | Use |
|------|--------|-------------------|------|-----|
| `sm` | 36px (`h-9`) | 16px | 14px | Dense toolbars (desktop only) |
| `default` | 40px (`h-10`) | 20px | 14px | Standard |
| `lg` | 44px (`h-11`) | 24px | 16px | Hero CTAs, mobile primary |

### 5.3 States

| State | Treatment |
|-------|-----------|
| **Hover** | Primary darkens 8%; outline/ghost get `--muted` fill |
| **Focus-visible** | `ring-3 ring-ring/50` + border emphasis — never remove outline |
| **Active** | Subtle `translate-y-px` (optional); darker fill |
| **Disabled** | 50% opacity, `pointer-events-none`, no hover change |
| **Loading** | Spinner + “Loading…” or action-specific verb; maintain width to prevent layout shift |

### 5.4 Button Rules

1. **Verb-first labels:** “Create account”, “Send message”, “Browse resources”.
2. **No more than two buttons** side-by-side in hero; stack on mobile if needed.
3. **Icon + label** for ambiguous actions; icon-only only with `aria-label`.
4. **Destructive actions** require confirmation dialog — never instant delete.

---

## 6. Card Styles

Cards are the primary content container for dashboard, resources, and auth.

### 6.1 Anatomy

```
┌─────────────────────────────────────┐
│  CardHeader (optional icon/eyebrow) │
│  CardTitle                          │
│  CardDescription                    │
├─────────────────────────────────────┤
│  CardContent                        │
├─────────────────────────────────────┤
│  CardFooter (actions)               │
└─────────────────────────────────────┘
```

### 6.2 Visual Spec

| Property | Value |
|----------|-------|
| Background | `--card` / `--ascent-surface-elevated` |
| Border | `1px ring-foreground/10` or `--border` |
| Radius | `--radius-lg` / `--radius-xl` for feature cards |
| Padding | `16px` (sm) / `24px` (default) |
| Shadow | None by default; optional `shadow-sm` on hover for interactive cards |
| Gap (internal) | `12–16px` between header and content |

### 6.3 Card Variants

| Variant | Use |
|---------|-----|
| **Default** | Static information, resource previews |
| **Interactive** | Entire card clickable — add hover ring, `cursor-pointer`, focus ring |
| **Stat** | Dashboard metrics — large value, small label, muted description |
| **Empty state** | Centered message + single CTA when no data |

### 6.4 Card Rules

1. One primary idea per card — split dense content across cards or use accordion.
2. Align actions to footer; keep titles scannable (≤ 60 characters).
3. On mobile, cards are **full-width** in a single column; no horizontal scroll for core content.

---

## 7. Form Styles

Forms appear in auth, profile, and future coaching settings.

### 7.1 Field Anatomy

```
Label *
[ Input field                    ]
Helper text (optional)
Error message (when invalid)
```

### 7.2 Input Spec

| Property | Value |
|----------|-------|
| Height | 40px (`h-10`) minimum — 44px on mobile primary forms |
| Padding | `12px` horizontal |
| Border | `1px solid --input` |
| Radius | `--radius-md` |
| Font | `body-md` (16px on mobile) |
| Placeholder | `--muted-foreground` at full opacity — still meet contrast on focus |
| Background | transparent (light) / `--input/30` (dark) |

### 7.3 States

| State | Treatment |
|-------|-----------|
| **Default** | Border `--input` |
| **Focus** | Border `--ring`, `ring-3 ring-ring/50` |
| **Invalid** | Border `--destructive`, error text below, `aria-invalid="true"` |
| **Disabled** | Muted background, 50% opacity, not focusable |

### 7.4 Labels & Help

- Labels **always visible** — no placeholder-only labels.
- Required fields: asterisk in label + `(required)` in visually hidden text or `aria-required`.
- Helper text: `body-sm`, `--muted-foreground`, linked via `aria-describedby`.
- Errors: `--destructive` text, announced to screen readers on submit.

### 7.5 Form Layout

| Context | Layout |
|---------|--------|
| Auth (login/signup) | Single column, max-width `448px` (`max-w-md`) |
| Settings | Single column mobile; two-column only for short related fields on desktop |
| Field spacing | `16px` vertical between fields |
| Submit | Full-width primary button on mobile |

### 7.6 Sensitive Input Considerations

- Password fields: show/hide toggle with accessible label.
- Health or accommodation notes (future): calm helper copy about privacy; no alarming lock icons unless encryption is technically accurate.

---

## 8. Accessibility Considerations

Target: **WCAG 2.2 Level AA** on all primary flows (see `docs/TECHNICAL_DESIGN.md`).

### 8.1 Core Requirements

| Area | Requirement |
|------|-------------|
| **Color** | 4.5:1 body text; status never color-only |
| **Focus** | Visible focus on all interactive elements; logical tab order |
| **Motion** | Respect `prefers-reduced-motion`; no auto-playing animation > 5s |
| **Touch** | 44×44px minimum targets; adequate spacing between tappable items |
| **Language** | `lang="en"` on `<html>`; mark other languages inline when needed |
| **Landmarks** | `header`, `main`, `nav`, `footer` on every page |
| **Headings** | Logical hierarchy; no skipped levels |

### 8.2 Cognitive & Energy Accessibility

Many users experience brain fog or fatigue. Design for **low cognitive load**:

- **Predictable layouts** — nav and primary actions in consistent locations.
- **Plain language** — short sentences; avoid jargon without explanation.
- **Progressive disclosure** — show essentials first; “Advanced options” collapsed by default.
- **Forgiving flows** — autosave drafts where possible; clear recovery from errors.
- **No time pressure** — avoid countdown timers except session security with warning.
- **Generous click areas** — full row tappable for list items.

### 8.3 Screen Reader Patterns

| Component | Pattern |
|-----------|---------|
| Chat messages | `role="log"` or list with `aria-live="polite"` — debounce streaming updates |
| Loading | `aria-busy="true"` on region; live region for completion |
| Modals | Focus trap, `aria-modal`, return focus on close |
| Toasts | `role="status"` or `role="alert"` based on urgency |
| Icons | Decorative: `aria-hidden="true"`; functional: text alternative |

### 8.4 Testing Checklist (Per Feature)

- [ ] Keyboard-only navigation complete
- [ ] VoiceOver / NVDA smoke test on primary flow
- [ ] axe DevTools — zero critical violations
- [ ] 200% zoom usable without horizontal scroll
- [ ] Reduced motion verified

---

## 9. Mobile-First Design Principles

Design and build for **320px width first**, then enhance at breakpoints.

### 9.1 Breakpoints

| Name | Min width | Tailwind | Layout shift |
|------|-----------|----------|--------------|
| **Mobile** | 0 | default | Single column, stacked CTAs |
| **Tablet** | 640px | `sm:` | Side-by-side buttons; 2-col grids optional |
| **Desktop** | 768px | `md:` | Wider gutters; 2–3 col grids |
| **Wide** | 1024px | `lg:` | Max-width container centered |
| **XL** | 1280px | `xl:` | Optional 3-col marketing grids |

### 9.2 Mobile-First Rules

1. **Content priority** — hero headline + one CTA visible without scroll on common viewports (~667px height).
2. **Touch-first** — design tap targets before hover states; hover is enhancement only.
3. **No essential hover** — never hide actions behind hover-only reveals on mobile.
4. **Readable type** — 16px body minimum; avoid long unbroken paragraphs on small screens.
5. **Performance** — limit hero gradient complexity; prefer CSS over heavy images on first paint.
6. **Thumb zone** — primary actions in lower half or sticky footer for long forms (future).
7. **Stack, don’t shrink** — multi-column desktop layouts become single column on mobile; never squeeze columns below readable width.

### 9.3 Navigation (Planned)

| Viewport | Pattern |
|----------|---------|
| Mobile | Top bar with logo + menu drawer (future) or minimal links |
| Desktop | Horizontal nav with clear auth CTAs |

### 9.4 Homepage-Specific Guidance (Pre-Build)

When implementing the homepage:

- **Above the fold:** value proposition, one sentence subcopy, primary + secondary CTA.
- **Feature grid:** 1 column mobile → 3 columns desktop; equal-height cards.
- **Social proof / mission:** short, factual — avoid testimonial carousels that auto-advance.
- **Footer:** minimal links; sufficient contrast on muted text.

---

## 10. Elevation, Icons & Imagery

### 10.1 Depth

| Level | Treatment |
|-------|-----------|
| 0 — Flat | Page background |
| 1 — Raised | Cards (`ring-1`) |
| 2 — Overlay | Dropdowns, popovers (`shadow-md`) |
| 3 — Modal | Dialogs (`shadow-lg` + backdrop blur) |

Avoid heavy shadows — calm UI prefers borders and subtle rings.

### 10.2 Icons

- **Library:** Lucide (consistent with shadcn setup)
- **Size:** 16px inline, 20px in buttons, 24px in feature blocks
- **Stroke:** Default 2px; match text color or `--muted-foreground`
- **Avoid:** Medical, gendered, or infantilizing metaphors

### 10.3 Photography & Illustration (Future)

- Real diversity in representation; avoid “sick person in bed” tropes.
- Prefer workplace, collaboration, and quiet confidence over heroic athletic imagery.
- Illustrations: geometric or abstract; muted palette aligned with brand tokens.

---

## 11. Motion & Animation

| Type | Duration | Easing | Notes |
|------|----------|--------|-------|
| Micro (hover, focus) | 150ms | `ease-out` | Color, border, opacity |
| Small (dropdown) | 200ms | `ease-out` | Scale/opacity |
| Medium (page transition) | 250ms | `ease-in-out` | Optional; prefer instant for MVP |
| **Reduced motion** | 0ms | — | `@media (prefers-reduced-motion: reduce)` disables nonessential motion |

**Do not:** parallax, bouncing CTAs, confetti, or celebration animations on routine actions.

---

## 12. Component Token Map (Implementation Reference)

When implementing, map semantic tokens to shadcn CSS variables:

| Design token | shadcn / CSS variable |
|--------------|----------------------|
| Primary brand | `--primary` ← `--ascent-brand` |
| Primary text on brand | `--primary-foreground` |
| Page background | `--background` ← `--ascent-surface` |
| Card surface | `--card` |
| Muted text | `--muted-foreground` |
| Focus ring | `--ring` |
| Border | `--border` |
| Destructive | `--destructive` |

Existing exploratory tokens in `styles/tokens.css` align with this spec; full alignment happens during homepage build.

---

## 13. Design QA Checklist

Before shipping any UI surface:

- [ ] Matches calm / professional tone — no clinical or overly feminine cues
- [ ] One clear primary action
- [ ] All text meets contrast requirements
- [ ] Focus states visible on every interactive control
- [ ] Mobile layout tested at 320px and 375px
- [ ] Touch targets ≥ 44px where applicable
- [ ] Copy reviewed for plain language and inclusive tone
- [ ] Dark mode tokens verified (if dark mode enabled)

---

## 14. Related Documents

| Document | Relationship |
|----------|--------------|
| `docs/PRD.md` | Product scope and user needs |
| `docs/ARCHITECTURE.md` | Tech stack (Tailwind, shadcn, Next.js) |
| `docs/TECHNICAL_DESIGN.md` | Engineering a11y and testing requirements |
| `styles/tokens.css` | Brand token implementation (to sync on build) |

---

## Document History

| Date | Author | Change |
|------|--------|--------|
| 2026-07-22 | Design system init | Initial DESIGN_SYSTEM.md |

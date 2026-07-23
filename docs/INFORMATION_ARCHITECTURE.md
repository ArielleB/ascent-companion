# Information Architecture

**Product:** Ascent Companion  
**Version:** 0.1  
**Status:** Draft  
**Last Updated:** 2026-07-23  
**Audience:** Product, design, engineering

This document defines **site structure**, **navigation**, **dashboard layout**, and **feature organization** for Ascent Companion. Strategy context lives in [`PRODUCT_STRATEGY.md`](PRODUCT_STRATEGY.md); delivery timing in [`ROADMAP.md`](../ROADMAP.md).

---

## 1. IA Overview

Ascent Companion organizes content and features around:

- **Four pillars:** Career Growth, Healthcare Navigation, Lifelong Learning, Community
- **One supporting system:** Evidence-based research engine
- **One first-class academy:** Build With Ascent

```
Platform
├── Marketing (public)
├── App (authenticated)
│   ├── Dashboard (hub)
│   ├── Career Growth
│   ├── Healthcare Navigation
│   ├── Lifelong Learning
│   │   └── Build With Ascent ★
│   ├── Community
│   ├── Ask / Research (cross-pillar)
│   └── Account
└── Global: Search · Help · Disclaimer
```

★ **Build With Ascent** appears under Lifelong Learning in navigation but has **top-level prominence** (homepage section, dashboard card, dedicated routes).

---

## 2. Site Map

### 2.1 Public (Marketing)

```
/                                   Home
├── #career                         Career Growth (section)
├── #healthcare                     Healthcare Navigation (section)
├── #learning                       Lifelong Learning (section)
├── #community                      Community (section)
├── #research                       Research engine (section)
├── #build-with-ascent              Build With Ascent (section)
├── #about                          About Ascent (section)
/login                              Sign in
/signup                             Get started
/trust                              Trust, disclaimer, evidence policy (future page)
/privacy                            Privacy policy (future)
/terms                              Terms of service (future)
```

### 2.2 Authenticated (Application)

```
/dashboard                          Cross-pillar home

/career                             Career Growth hub
├── /career/coach                   AI career coach (chat)
├── /career/coach/[conversationId]  Resume conversation
├── /career/resume                  Resume review (Phase 2)
├── /career/interview               Interview prep (Phase 2)
├── /career/accommodations          Workplace accommodations (Phase 3)
└── /career/goals                   Career goals (Phase 3)

/healthcare                         Healthcare Navigation hub
├── /healthcare/guides              Topic guides
├── /healthcare/guides/[slug]       Guide detail
├── /healthcare/insurance           Insurance & appeals literacy (Phase 2)
├── /healthcare/organizer           Health info organizer (Phase 3)
└── /healthcare/prep                Visit prep export (Phase 3)

/learning                           Lifelong Learning hub
├── /learning/paths                 Curated learning paths
├── /learning/paths/[slug]          Path detail
└── /build-with-ascent              Build With Ascent academy ★
    ├── /build-with-ascent          Academy home / catalog
    ├── /build-with-ascent/[module] Module (e.g. product-ux, ai-safety)
    └── /build-with-ascent/[module]/[lesson] Lesson

/community                          Community hub
├── /community/spaces               Discussion spaces (Phase 3)
├── /community/spaces/[slug]        Space detail
├── /community/resources            Community-contributed resources (Phase 2)
└── /community/mentors              Mentor directory (future)

/ask                                Evidence-based research query (Phase 2+)
├── /ask                            New query
└── /ask/[sessionId]                Query session with citations

/library                            Unified resource library (MVP)
├── /library                        Browse / filter
└── /library/[slug]                 Resource detail

/account
├── /account/profile
├── /account/settings
├── /account/privacy
└── /account/data                   Export / delete (Phase 3)
```

### 2.3 Route Phase Legend

| Symbol | Meaning |
|--------|---------|
| No label | MVP |
| Phase 2 | Second release |
| Phase 3 | Third release |
| future | Post–Phase 3 |

---

## 3. Navigation

### 3.1 Design Goals

1. **Pillar clarity** — Users always know where they are.
2. **Research everywhere** — “Ask” reachable from any pillar without burying it.
3. **Build With Ascent visible** — Academy is discoverable, not a hidden doc link.
4. **Low cognitive load** — Max 7 primary nav items; progressive disclosure inside hubs.
5. **Mobile-first** — Touch targets ≥ 44px; bottom nav on small screens.

### 3.2 Marketing Header

| Item | Target | Priority |
|------|--------|----------|
| Logo | `/` | — |
| Career | `/#career` | Primary nav |
| Healthcare | `/#healthcare` | Primary nav |
| Learning | `/#learning` | Primary nav |
| Community | `/#community` | Primary nav |
| Build With Ascent | `/#build-with-ascent` | Highlighted nav or sub-item under Learning |
| About | `/#about` | Secondary |
| Sign In | `/login` | Utility |
| Get Started | `/signup` | Primary CTA |

**Mobile:** Menu drawer with pillar list → Build With Ascent → auth CTAs. Skip link to `#main-content`.

### 3.3 App Header (Desktop)

```
[Logo → Dashboard]  [Career] [Healthcare] [Learning ▾] [Community]  [Ask]     [Profile ▾]
                                      │
                                      └── Build With Ascent
```

| Item | Route | Notes |
|------|-------|-------|
| Dashboard | `/dashboard` | Home icon optional |
| Career Growth | `/career` | |
| Healthcare Navigation | `/healthcare` | |
| Lifelong Learning | `/learning` | Dropdown includes **Build With Ascent** |
| Community | `/community` | |
| Ask | `/ask` | Research engine entry; Phase 2 |
| Profile | `/account` | Settings, disclaimer, sign out |

### 3.4 App Navigation (Mobile)

**Option A (recommended MVP):** Bottom bar

| Tab | Route |
|-----|-------|
| Home | `/dashboard` |
| Career | `/career` |
| Healthcare | `/healthcare` |
| Learning | `/learning` |
| More | Sheet: Community, Build With Ascent, Ask, Library, Account |

**Option B (Phase 2+):** Add Community as fifth tab; move Ask to header.

### 3.5 Contextual Sub-Navigation (Pillar Hubs)

Each pillar hub uses **horizontal tabs** or **left sub-nav** (desktop):

**Career Growth**

| Tab | Route |
|-----|-------|
| Overview | `/career` |
| Coach | `/career/coach` |
| Resume | `/career/resume` (Phase 2) |
| Interview | `/career/interview` (Phase 2) |
| Goals | `/career/goals` (Phase 3) |

**Healthcare Navigation**

| Tab | Route |
|-----|-------|
| Overview | `/healthcare` |
| Guides | `/healthcare/guides` |
| Insurance | `/healthcare/insurance` (Phase 2) |
| Organizer | `/healthcare/organizer` (Phase 3) |

**Lifelong Learning**

| Tab | Route |
|-----|-------|
| Overview | `/learning` |
| Paths | `/learning/paths` |
| **Build With Ascent** | `/build-with-ascent` |

**Community**

| Tab | Route |
|-----|-------|
| Overview | `/community` |
| Spaces | `/community/spaces` (Phase 3) |
| Resources | `/community/resources` (Phase 2) |

### 3.6 Global Utilities

| Utility | Placement | Purpose |
|---------|-----------|---------|
| **Disclaimer** | Footer + Help menu | Educational boundary |
| **Library** | More menu / dashboard | Cross-pillar resources |
| **Search** | Header (Phase 2) | Resources + guides |
| **Notifications** | Header (Phase 3) | Replies, cohort reminders |

### 3.7 Breadcrumbs

Format: `Dashboard / Career Growth / Coach`

Required on all nested routes depth ≥ 2. Build With Ascent: `Learning / Build With Ascent / Module 3 / Lesson 2`.

---

## 4. Dashboard Information Architecture

The dashboard is the **authenticated landing page**—a cross-pillar command center, not a feature dump.

### 4.1 Dashboard Purpose

| Question | Dashboard answer |
|----------|------------------|
| Where was I? | Resume card (last chat, lesson, discussion) |
| What’s available? | Four pillar snapshot cards |
| What’s evidence-backed? | Research highlight of the week |
| What can I learn to build? | Build With Ascent progress card |
| What’s next? | One recommended action |

### 4.2 Layout — Desktop

```
┌────────────────────────────────────────────────────────────────┐
│ App header + pillar nav                                         │
├────────────────────────────────────────────────────────────────┤
│ Greeting + optional pacing subtitle                             │
│ “Welcome back, Maya. Continue at your pace.”                    │
├────────────────────────────────────────────────────────────────┤
│ RESUME CARD (full width, primary)                               │
│ Last activity · pillar badge · CTA                              │
├────────────────────────────────────────────────────────────────┤
│ PILLAR SNAPSHOTS (4-column grid)                                │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────────┐ │
│ │ Career      │ │ Healthcare  │ │ Learning    │ │ Community │ │
│ │ 2 chats     │ │ Guide saved │ │ Path 40%    │ │ 3 topics  │ │
│ └─────────────┘ └─────────────┘ └─────────────┘ └───────────┘ │
├────────────────────────────────────────────────────────────────┤
│ BUILD WITH ASCENT CARD (featured, full width)                   │
│ Current module · progress bar · Continue learning               │
├────────────────────────────────────────────────────────────────┤
│ EVIDENCE HIGHLIGHT                                              │
│ Cited resource · evidence quality badge · Read summary          │
├────────────────────────────────────────────────────────────────┤
│ QUICK ACTIONS (max 4)                                           │
│ [Start coach chat] [Browse guides] [Open academy] [Library]     │
├────────────────────────────────────────────────────────────────┤
│ Disclaimer strip (persistent)                                   │
└────────────────────────────────────────────────────────────────┘
```

### 4.3 Layout — Mobile

Single column, priority order:

1. Greeting
2. Resume card
3. Quick actions (stacked, full-width buttons)
4. Build With Ascent card
5. Pillar snapshots (accordion or 2×2 grid)
6. Evidence highlight
7. Disclaimer

### 4.4 Dashboard Modules

| Module | Data source | Empty state |
|--------|-------------|-------------|
| **Resume** | Last conversation, lesson, or thread | “Start your first career coaching chat” |
| **Pillar snapshot** | Per-pillar activity counts | “Explore Healthcare guides” |
| **Build With Ascent** | Module progress | “Start Module 1: Product vision” |
| **Evidence highlight** | Editorial + research engine | Featured static citation (MVP) |
| **Quick actions** | Onboarding intent + usage | Default set of four |

### 4.5 Onboarding → Dashboard

```
Sign up → Disclaimer acknowledgment → Pillar intent (multi-select)
       → Optional profile fields (skippable) → Dashboard
```

Onboarding sets **primary pillar** (expanded snapshot) and **recommended first action**.

---

## 5. Homepage Information Architecture

### 5.1 Section Order

| # | Section ID | Content |
|---|------------|---------|
| 1 | `hero` | Value prop, four pillars, CTA, trust strip |
| 2 | `problem` | Why fragmented tools fail |
| 3 | `pillars` | Four pillar cards (Career, Healthcare, Learning, Community) |
| 4 | `research` | Evidence engine: sources, citations, evidence quality |
| 5 | `build-with-ascent` | Academy preview: learn by building the real product |
| 6 | `how-it-works` | Sign up → explore pillar → ask with evidence |
| 7 | `about` | Ascent community mission |
| 8 | `cta` | Create account + full disclaimer |

### 5.2 Pillar Card Template

Each card in `#pillars`:

- Pillar name + outcome headline
- Three capability bullets
- Link: “Explore [Pillar]” → signup with intent param (future)

### 5.3 Build With Ascent Section (`#build-with-ascent`)

- Headline: learn AI dev, Cursor, GitHub, TPM, startup building
- Three curriculum track teasers
- CTA: “Start learning” → `/signup` or public Module 1 preview (future)

---

## 6. Feature Organization

Features map to **pillars**, **platform capabilities**, or **Build With Ascent**.

### 6.1 Platform Capabilities (Cross-Pillar)

| Feature | Description | Primary surfaces |
|---------|-------------|------------------|
| **Authentication** | Sign up, sign in, session | Auth routes, middleware |
| **AI chat** | OpenAI Responses API | Career coach, Healthcare Q&A, Ask |
| **Conversation history** | Persist threads | All chat surfaces |
| **Research engine** | RAG + citations + evidence quality | Ask, Healthcare, Learning, Library |
| **Resource library** | Curated content | `/library`, pillar hubs |
| **Dashboard** | Cross-pillar hub | `/dashboard` |
| **Disclaimers & safety** | Refusals, evals | All AI surfaces |
| **Account & privacy** | Profile, export, delete | `/account` |

### 6.2 Career Growth

| Feature | Phase | Surfaces |
|---------|-------|----------|
| AI career coach | MVP | `/career/coach` |
| Conversation history | MVP | Coach |
| Resume review | Phase 2 | `/career/resume` |
| Interview preparation | Phase 2 | `/career/interview` |
| Workplace accommodations | Phase 3 | `/career/accommodations` |
| Career goals | Phase 3 | `/career/goals` |

### 6.3 Healthcare Navigation

| Feature | Phase | Surfaces |
|---------|-------|----------|
| Navigation guides | MVP (seed) / Phase 2 (full) | `/healthcare/guides` |
| Insurance & appeals literacy | Phase 2 | `/healthcare/insurance` |
| Visit prep export | Phase 3 | `/healthcare/prep` |
| Health info organizer | Phase 3 | `/healthcare/organizer` |

### 6.4 Lifelong Learning

| Feature | Phase | Surfaces |
|---------|-------|----------|
| Curated learning paths | Phase 2 | `/learning/paths` |
| AI literacy modules | Phase 2 | Paths |
| Professional development content | Phase 2+ | Paths, Library |

### 6.5 Build With Ascent ★

| Feature | Phase | Surfaces |
|---------|-------|----------|
| Academy catalog | MVP (seed) | `/build-with-ascent` |
| Modules 1–3 (docs, design, scaffold) | MVP | Academy |
| Modules 4–6 (auth, AI, safety) | Phase 2 | Academy |
| Modules 7–9 (RAG, deploy, contribute) | Phase 3 | Academy |
| Progress tracking | Phase 2 | Academy, Dashboard |
| Cursor exercises | Phase 2 | Lessons |
| GitHub contribution guides | Phase 3 | Academy |
| Live cohorts (optional) | Future | Community + Learning |

**Module catalog (evolves with product):**

| Module | Title | Ships when |
|--------|-------|------------|
| 1 | Product vision & strategy | MVP |
| 2 | Design system & UX | MVP |
| 3 | Scaffold the app | MVP |
| 4 | Authentication with Supabase | Phase 2 |
| 5 | AI coaching & safety | Phase 2 |
| 6 | Healthcare content & disclaimers | Phase 2 |
| 7 | Research engine & RAG | Phase 3 |
| 8 | Ship to production | Phase 3 |
| 9 | Contribute via GitHub | Phase 3 |
| 10+ | TPM, metrics, monetization | Future |

### 6.6 Community

| Feature | Phase | Surfaces |
|---------|-------|----------|
| About / mission content | MVP | Homepage, `/community` |
| Community resource listings | Phase 2 | `/community/resources` |
| Async discussion spaces | Phase 3 | `/community/spaces` |
| Mentor directory | Future | `/community/mentors` |

### 6.7 Research Engine

| Feature | Phase | Surfaces |
|---------|-------|----------|
| Curated citations in library | MVP | Library, Dashboard highlight |
| Ask (query + citations) | Phase 2 | `/ask` |
| PubMed / NIH / FDA / ClinicalTrials.gov ingestion | Phase 2–3 | Ask, Healthcare |
| Evidence quality labels | Phase 2 | Ask, summaries |
| Abstain when low confidence | Phase 3 | Ask |

**Evidence quality labels (UI):**

| Label | Meaning shown to user |
|-------|------------------------|
| **Peer-reviewed** | Published in a journal; abstract available |
| **Government guidance** | NIH, FDA, or similar official source |
| **Clinical trial registry** | ClinicalTrials.gov entry; not results guarantee |
| **Curated educational** | Ascent-reviewed explainer; not primary research |

---

## 7. Content Taxonomy

### 7.1 Resource Tags

Every library item carries:

- `pillar`: career | healthcare | learning | community
- `content_type`: guide | article | citation | exercise | template
- `source`: curated | pubmed | nih | fda | clinicaltrials | community
- `evidence_level`: optional, for research-backed items

### 7.2 Conversation Types

| Type | Pillar | Research engine |
|------|--------|-----------------|
| `career_coach` | Career | Optional |
| `healthcare_qa` | Healthcare | Recommended |
| `research_ask` | Cross-pillar | Required |
| `learning_tutor` | Learning | Optional |

---

## 8. URL & Naming Conventions

| Rule | Example |
|------|---------|
| kebab-case slugs | `/healthcare/guides/insurance-basics` |
| Pillar prefix | `/career/*`, `/healthcare/*` |
| Academy prefix | `/build-with-ascent/*` |
| No trailing slashes | Consistent redirect |
| Intent params (future) | `/signup?intent=build-with-ascent` |

---

## 9. Related Documents

| Document | Purpose |
|----------|---------|
| [`PRODUCT_STRATEGY.md`](PRODUCT_STRATEGY.md) | Vision, values, personas, differentiation |
| [`ROADMAP.md`](../ROADMAP.md) | Phase delivery plan |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Visual patterns for nav and dashboard |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Technical routes, data model |

---

## Document History

| Date | Change |
|------|--------|
| 2026-07-23 | Initial information architecture |

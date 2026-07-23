# Roadmap

**Product:** Ascent Companion  
**Last Updated:** 2026-07-23

Ascent Companion helps women confidently navigate **Career Growth**, **Healthcare Navigation**, **Lifelong Learning**, and **Community**—supported by an **evidence-based research engine** and the **Build With Ascent** academy.

Phases: **MVP** → **Phase 2** → **Phase 3** → **Future vision**

Related: [`PRODUCT_STRATEGY.md`](docs/PRODUCT_STRATEGY.md) · [`INFORMATION_ARCHITECTURE.md`](docs/INFORMATION_ARCHITECTURE.md)

---

## Guiding Principles

1. **Trust before breadth** — disclaimers, safety evals, and citation discipline precede feature sprawl.
2. **Educational only** — explain, cite, and organize; never diagnose, prescribe, or guarantee outcomes.
3. **Four pillars + engine + academy** — Career, Healthcare, Learning, Community; research supports all; Build With Ascent ships alongside product.
4. **Pacing-first delivery** — async learning and resume-anywhere UX; no artificial urgency.
5. **Accessible by default** — WCAG 2.2 AA at each phase exit.

**Platform disclaimer (all phases):**

> Ascent Companion provides educational information and is not a substitute for professional medical advice, diagnosis, or treatment.

---

## Platform Overview

| Layer | Description |
|-------|-------------|
| **Career Growth** | Coaching, resume/interview, accommodations, goals |
| **Healthcare Navigation** | Guides, insurance literacy, organizer, visit prep |
| **Lifelong Learning** | Paths, AI literacy, professional development |
| **Community** | Resources, discussions, mentorship |
| **Research engine** | PubMed, NIH, FDA, ClinicalTrials.gov, curated corpus — citations + evidence quality |
| **Build With Ascent** | Academy: Cursor, GitHub, web dev, AI, TPM, startup building |

---

## MVP — Foundation

**Goal:** Ship a production Career Growth experience with four-pillar IA, educational disclaimers, resource library, dashboard, marketing homepage, and **Build With Ascent Modules 1–3**—architected for Phase 2 expansion.

**Timeline:** First public milestone (dates TBD when capacity set).

### Exit Criteria

- [ ] **Vercel** + **Supabase** + **OpenAI Responses API** in production
- [ ] Auth: sign up, sign in, sign out; protected app shell
- [ ] **Career Growth:** AI coach chat + conversation history
- [ ] **Dashboard:** cross-pillar layout, resume card, pillar snapshot placeholders, Build With Ascent card
- [ ] **Homepage:** four-pillar sections, research engine band, Build With Ascent section, disclaimer
- [ ] **IA shell:** routes/nav for all pillars (inactive pillars show honest “coming soon” states)
- [ ] **Resource library:** browse/filter with pillar taxonomy; seeded career + healthcare literacy content
- [ ] **Research engine (foundation):** curated citations with source links in library; no live RAG yet
- [ ] **Build With Ascent:** academy catalog + Modules 1–3 (product strategy, design system, app scaffold)
- [ ] **Trust:** disclaimer on homepage, chat, dashboard footer; basic clinical-boundary refusals in prompts
- [ ] **Quality:** lint, typecheck, a11y baseline on auth, dashboard, coach, homepage

### Workstreams

| Workstream | Deliverables |
|------------|--------------|
| Foundation | Next.js 15, TypeScript, Tailwind, shadcn, CI |
| Auth | Supabase Auth, middleware, profiles |
| Career coach | Chat UI, Responses API, history, RLS |
| Dashboard | Hub layout per INFORMATION_ARCHITECTURE.md |
| Homepage | Hero, pillars, research, Build With Ascent, about, CTA |
| Library | Pillar tags, seeded content, detail pages |
| Build With Ascent | `/build-with-ascent` route, Modules 1–3 content from repo docs |
| Trust | Disclaimer component, prompt guardrails |

### Explicitly Deferred

Live RAG, PubMed ingestion, `/ask`, resume/interview tools, health organizer, community discussions, subscriptions, live cohorts.

### MVP Success Metrics

| Metric | Target |
|--------|--------|
| Signup → first coach chat (7d) | ≥ 60% |
| Disclaimer shown before first chat | 100% |
| Dashboard pillar comprehension (usability) | ≥ 80% |
| Build With Ascent Module 1 starts | Track baseline |
| Critical safety failures | 0 |

---

## Phase 2 — Depth & Evidence

**Goal:** Expand Career tools, launch Healthcare Navigation and research **Ask**, ship Build With Ascent Modules 4–6, and introduce Community resources—validated with limited community beta.

### Exit Criteria

- [ ] **Career Growth:** resume review + interview preparation
- [ ] **Healthcare Navigation:** guides hub, insurance & appeals literacy, healthcare-scoped AI Q&A
- [ ] **Research engine:** `/ask` with citations; PubMed abstract ingestion begins; NIH/FDA public content
- [ ] **Evidence quality UI:** labels (peer-reviewed, government, trial registry, curated)
- [ ] **Lifelong Learning:** curated paths (AI literacy, career skills)
- [ ] **Build With Ascent:** Modules 4–6 (Supabase auth, AI coaching & safety, healthcare content); progress tracking
- [ ] **Community:** community resource listings; link to external Ascent spaces if applicable
- [ ] **Safety:** eval suite for diagnosis/treatment refusals; citation required for factual health claims
- [ ] **Homepage v2:** equal four-pillar emphasis; live Ask preview
- [ ] **Platform:** rate limits, error tracking, basic analytics, feedback channel

### Workstreams

| Workstream | Key deliverables |
|------------|------------------|
| Career | Resume upload/paste critique; interview scenarios |
| Healthcare | Guide CMS/seed; insurance explainers; visit prep templates (static) |
| Research | RAG pipeline v1, pgvector, citation panel, ClinicalTrials.gov metadata |
| Learning | 2–3 structured paths |
| Build With Ascent | Auth module, AI safety module, Cursor exercises |
| Community | Curated member resources, moderation guidelines |
| Beta ops | Staging, cohort invite, bug bash |

### Phase 2 Success Metrics

| Metric | Target |
|--------|--------|
| Ask queries with ≥1 citation | ≥ 95% |
| Clinical advice leakage (eval) | 0 critical |
| Resume/interview feature adoption (beta) | ≥ 40% of actives |
| Build With Ascent Module 4 completion | ≥ 25% of learners |
| D7 retention | ≥ 25% |

---

## Phase 3 — Platform Maturity

**Goal:** Full research engine maturity, Healthcare organizer, Community discussions, Career accommodations, Build With Ascent Modules 7–9, and data-rights readiness for broader launch.

### Exit Criteria

- [ ] **Research engine:** PubMed + NIH + FDA + **ClinicalTrials.gov** in retrieval; abstain on low confidence; evidence quality on every summary
- [ ] **Healthcare Navigation:** health info organizer; visit prep export (questions + summaries, not directives)
- [ ] **Career Growth:** workplace accommodations assistant; career goals on dashboard
- [ ] **Community:** async discussion spaces; pinned topics; basic moderation
- [ ] **Build With Ascent:** Modules 7–9 (RAG, Vercel deploy, GitHub contribution); contribution playbook
- [ ] **Account:** data export + delete pathways; privacy policy live
- [ ] **Homepage v3:** four pillars + academy + research as mature story
- [ ] **Monetization decision:** tier design documented (even if still free)

### Workstreams

| Workstream | Key deliverables |
|------------|------------------|
| Research | Full ingestion workers, re-rank, takedown admin, copyright metadata |
| Healthcare | Organizer schema + RLS; prep PDF/markdown export |
| Career | Accommodations guided flows; goals CRUD |
| Community | Spaces, threads, report flow |
| Build With Ascent | RAG lesson, deploy lesson, first PR exercise |
| Trust & compliance | Retention policy, terms, privacy |
| Polish | Performance, empty states, mobile pass |

### Phase 3 Success Metrics

| Metric | Target |
|--------|--------|
| Cross-pillar usage (30d) | ≥ 20% use 2+ pillars |
| Citation integrity audit | ≥ 98% valid links |
| Community posts without moderation crisis | Qualitative gate |
| External doc PRs from learners | ≥ 5/month |
| Export/delete request success | 100% |

---

## Future Vision

Beyond Phase 3, Ascent Companion evolves toward a **trusted life-navigation platform** for women in tech and aligned communities.

### Product

| Direction | Description |
|-----------|-------------|
| **Research expansion** | Additional corpora (CDC, CMS, condition-specific partners with permission); multilingual summaries |
| **Mentor matching** | Opt-in matching within Ascent network |
| **Live Build With Ascent cohorts** | Paid optional; scholarships for unemployed members |
| **Employer programs** | Accommodation literacy for managers—no employee health surveillance |
| **Mobile apps** | Evaluate after web maturity |
| **Regional localization** | Non-US insurance and health systems research |

### Build With Ascent (Future Modules)

| Module topic | Description |
|--------------|-------------|
| TPM deep dive | Roadmapping, stakeholder comms, incident response |
| Startup finance basics | Runway, pricing experiments (tied to monetization) |
| Advanced RAG | Eval harnesses, citation graphs, abstain tuning |
| Open source & licensing | When to open components of the research engine |
| Community facilitation | Running safe, moderated technical cohorts |

### Monetization (Future)

| Tier | Direction |
|------|-----------|
| **Free** | Core chats (limited), library, Build With Ascent Modules 1–3, community read |
| **Companion Pro** | Unlimited chat, resume/interview, organizer, full Ask |
| **Builder** | All academy modules, Cursor exercise packs, templates |
| **Community+** | Mentor access, office hours, discussion hosting |

Principle: **never paywall basic healthcare literacy or emergency guidance paths.**

### Technology

- Pillar-specific agents with shared safety orchestrator
- Versioned corpora with scheduled refresh and diff alerts
- Open-source research citation components where licensing allows
- Federation with Ascent community tools (calendar, events) via APIs

### What We Will Not Pursue

- Clinical diagnosis or prescribing features
- Automated insurance appeal submission as a service
- EHR replacement or deep HIPAA-covered clinical workflows without explicit scope
- Engagement-optimized infinite feeds
- Sale or licensing of member health data

---

## Phase Dependency Map

```
MVP
 ├── Auth → Career coach → Dashboard → Library → Homepage
 ├── Build With Ascent (Modules 1–3)
 └── IA shell for all pillars + disclaimer
         │
         ▼
Phase 2
 ├── Career: resume + interview
 ├── Healthcare: guides + insurance + healthcare Q&A
 ├── Research: /ask + RAG v1 (PubMed, NIH, FDA, ClinicalTrials.gov)
 ├── Learning: paths
 ├── Build With Ascent (Modules 4–6)
 └── Community: resource listings
         │
         ▼
Phase 3
 ├── Research: full engine + evidence quality + abstain
 ├── Healthcare: organizer + visit prep
 ├── Career: accommodations + goals
 ├── Community: discussion spaces
 ├── Build With Ascent (Modules 7–9)
 └── Trust: export/delete, policies
         │
         ▼
Future vision
 ├── Monetization · mentors · cohorts · expanded corpora · mobile
```

---

## Build With Ascent — Release Alignment

| Module | Title | Release |
|--------|-------|---------|
| 1 | Product vision & strategy | **MVP** |
| 2 | Design system & UX | **MVP** |
| 3 | Scaffold the app | **MVP** |
| 4 | Authentication with Supabase | Phase 2 |
| 5 | AI coaching & safety | Phase 2 |
| 6 | Healthcare content & disclaimers | Phase 2 |
| 7 | Research engine & RAG | Phase 3 |
| 8 | Ship to production | Phase 3 |
| 9 | Contribute via GitHub | Phase 3 |
| 10+ | TPM, metrics, monetization | Future |

Curriculum content lives in `docs/build-with-ascent/` (to be created as modules ship).

---

## Tracking & Governance

| Artifact | Owner | Update when |
|----------|-------|-------------|
| `PRODUCT_STRATEGY.md` | Product | Vision or pillar changes |
| `INFORMATION_ARCHITECTURE.md` | UX / Product | Nav or route changes |
| `ROADMAP.md` | Product + Eng | Phase scope changes |
| `CHANGELOG.md` | Eng | Each release |
| Build With Ascent modules | Product + Eng | Feature ships |

---

## Document History

| Date | Change |
|------|--------|
| 2026-07-22 | Initial roadmap (MVP, Beta, V1) |
| 2026-07-23 | Three-pillar + research update |
| 2026-07-23 | Four pillars, Build With Ascent, MVP / Phase 2 / Phase 3 / Future vision |

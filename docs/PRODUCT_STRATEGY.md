# Product Strategy

**Product:** Ascent Companion  
**Version:** 0.2  
**Status:** Draft  
**Last Updated:** 2026-07-23  
**Audience:** Leadership, product, design, engineering, community

Ascent Companion helps women confidently navigate **career growth**, **healthcare navigation**, **lifelong learning**, and **community**—supported by an evidence-based research engine and an educational academy called **Build With Ascent**.

Related documents: [`INFORMATION_ARCHITECTURE.md`](INFORMATION_ARCHITECTURE.md), [`ROADMAP.md`](../ROADMAP.md), [`PRD.md`](PRD.md), [`ARCHITECTURE.md`](ARCHITECTURE.md).

---

## 1. Mission

**Extend the Ascent community into a trustworthy AI platform that reduces isolation, translates complexity into plain language, and helps women move forward in their careers, health journeys, and learning—without replacing the professionals who care for them.**

We exist because women navigating technology careers and complex health realities deserve tools built for their actual lives: unpredictable energy, caregiving load, workplace advocacy needs, and hunger for evidence they can understand and trace.

---

## 2. Vision

### 2.1 Vision Statement

**Ascent Companion is the calm, credible companion women turn to for career growth, healthcare navigation, lifelong learning, and community—grounded in cited evidence, respectful of their pace, and transparent about what AI can and cannot do.**

### 2.2 What We Are

| We are | We are not |
|--------|------------|
| An educational AI platform | A clinic, pharmacy, or telehealth provider |
| A career and navigation companion | A replacement for therapists, lawyers, or insurers |
| A research literacy layer with citations | A source of diagnosis, prescriptions, or treatment plans |
| A community-aligned learning environment | An attention-maximizing social feed |
| A living case study in ethical AI product building | A black-box chatbot |

### 2.3 Platform Model

Four **pillars** serve member outcomes. One **research engine** supports them. One **academy** teaches members to build.

```
┌─────────────────────────────────────────────────────────────────┐
│              Evidence-Based Research Engine                      │
│  PubMed · NIH · FDA · ClinicalTrials.gov · curated sources       │
│  Citations · plain-language summaries · evidence quality notes   │
└───────────────────────────────┬─────────────────────────────────┘
                                │ supports
     ┌──────────────┬───────────┼───────────┬──────────────┐
     ▼              ▼           ▼           ▼              │
 ┌────────┐  ┌────────────┐ ┌─────────┐ ┌───────────┐       │
 │ Career │  │ Healthcare │ │ Learning│ │ Community │       │
 │ Growth │  │ Navigation │ │         │ │           │       │
 └────────┘  └────────────┘ └────┬────┘ └───────────┘       │
                                 │                           │
                          ┌──────▼──────┐                    │
                          │ Build With  │  (first-class      │
                          │   Ascent    │   academy)         │
                          └─────────────┘                    │
```

### 2.4 Pillar Definitions

| Pillar | Member outcome | Example capabilities |
|--------|----------------|----------------------|
| **Career Growth** | Advance professionally with sustainable pacing | AI coach, resume/interview support, accommodations framing, goals |
| **Healthcare Navigation** | Understand systems, options, and processes | Insurance literacy, appeals explainers, visit prep, health organizer |
| **Lifelong Learning** | Build skills that fit real life | Curated paths, AI literacy, professional development |
| **Community** | Connect with peers who understand | Discussions, shared resources, mentorship, Ascent alignment |

### 2.5 Research Engine (Supporting Layer)

The research engine retrieves from **trusted public sources**, presents **citations**, **plain-language summaries**, and **evidence quality explanations** (study type, limitations, recency)—never clinical directives.

**Initial source classes:**

| Source | Use |
|--------|-----|
| **PubMed** | Peer-reviewed abstracts and metadata |
| **NIH** | Public health guidance and institute resources |
| **FDA** | Drug/device guidance, public safety communications |
| **ClinicalTrials.gov** | Trial descriptions, eligibility context (educational) |
| **Ascent curated corpus** | Community-vetted career and navigation content |
| **Other reputable orgs** | CDC, CMS (future), licensed/partner content |

**Educational disclaimer (platform-wide):**

> Ascent Companion provides educational information and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult qualified healthcare professionals for decisions about your care.

---

## 3. Core Values

| Value | Meaning |
|-------|---------|
| **Dignity** | Members are whole people—not patients, not “cases,” not productivity metrics |
| **Evidence** | Claims link to sources; uncertainty is stated honestly |
| **Clarity** | Plain language over jargon; calm design over noise |
| **Pacing** | Progress respects energy, flares, and caregiving reality |
| **Privacy** | Health and career data are sensitive; collect minimally, protect fiercely |
| **Transparency** | How AI works, what it was trained on, and how Ascent is built—in the open |
| **Community** | Technology serves the Ascent mission; members support one another |
| **Access** | Core education remains reachable; paid tiers add depth, not survival information |

---

## 4. Product Principles

These principles guide every feature, prompt, and pixel:

1. **Educational boundary first** — If a feature could be read as clinical advice, add disclaimers, refusals, and citations before launch.
2. **Cite or abstain** — Research-backed answers include sources; low-confidence retrieval abstains rather than hallucinates.
3. **One clear next step** — Each screen offers a primary action; reduce decision fatigue for low-energy users.
4. **Pillar-aware, not siloed** — Career, Healthcare, Learning, and Community connect; the research engine is reachable from anywhere.
5. **Resume where you left off** — Conversations, lessons, and drafts persist; no punishment for pausing.
6. **Professional, not clinical or cutesy** — Credible for workplace use; avoid gendered diminutives and medical fear aesthetics.
7. **Build in public** — Product development is curriculum; **Build With Ascent** evolves with every shipped milestone.
8. **Accessible by default** — WCAG 2.2 AA on primary flows; keyboard, screen reader, and cognitive accessibility considered.
9. **Copyright-respecting research** — Store metadata and permitted text; link out; attribute always.
10. **Trust scales before growth** — Safety evals and community feedback gates precede feature breadth.

---

## 5. User Personas

### 5.1 Maya — Mid-Level Engineer (Primary)

| Attribute | Detail |
|-----------|--------|
| **Context** | 32, SWE, autoimmune flares, considering senior track |
| **Pillars** | Career Growth, Healthcare Navigation, Lifelong Learning |
| **Goals** | Promotion plan, accommodation language, understand research before rheumatology visits |
| **Pain** | Generic career tools; opaque insurance; unreadable papers |
| **Build With Ascent** | Wants to understand how the coach works; may contribute docs PRs |
| **Success** | Cited visit prep summary + coaching history + completed resume module |

### 5.2 Priya — Returning Professional

| Attribute | Detail |
|-----------|--------|
| **Context** | 38, re-entering tech after medical leave |
| **Pillars** | Career Growth, Healthcare Navigation, Community |
| **Goals** | Interview readiness, benefits literacy, peer connection |
| **Pain** | Resume gap stigma; isolated search; confusing enrollment |
| **Build With Ascent** | Not primary; prefers structured career content first |
| **Success** | Mock interview log + insurance checklist + mentor intro |

### 5.3 Jordan — Emerging Leader

| Attribute | Detail |
|-----------|--------|
| **Context** | 40, staff IC, chronic pain, exploring management |
| **Pillars** | Career Growth, Lifelong Learning, Community |
| **Goals** | Sustainable leadership, AI product literacy, mentor others |
| **Pain** | Leadership content ignores health; bootcamps too fast |
| **Build With Ascent** | Active learner—Cursor, GitHub, wants to ship a side project |
| **Success** | Leadership path + Build With Ascent Module 6 complete + office hours |

### 5.4 Elena — Community Organizer (Secondary)

| Attribute | Detail |
|-----------|--------|
| **Context** | 45, Ascent volunteer, former PM |
| **Pillars** | Community, Lifelong Learning |
| **Goals** | Preserve community knowledge, run cohorts, curate resources |
| **Pain** | Answers lost in chat threads; hard onboarding |
| **Build With Ascent** | Co-facilitates builder cohorts; links discussions to repo issues |
| **Success** | Pinned resource sets + active discussion space + cohort calendar |

### 5.5 Sam — Aspiring Builder

| Attribute | Detail |
|-----------|--------|
| **Context** | 28, junior dev, interested in AI products and TPM skills |
| **Pillars** | Lifelong Learning (primary), Career Growth |
| **Goals** | Learn Cursor, Next.js, GitHub workflow, how startups get built |
| **Pain** | Tutorials disconnected from real product tradeoffs |
| **Build With Ascent** | Primary motivation for joining |
| **Success** | Ships first PR to Ascent docs; deploys a forked preview app |

### 5.6 Dr. Reyes — Clinician Ally (Non-user stakeholder)

| Attribute | Detail |
|-----------|--------|
| **Context** | Member’s specialist; not a platform user |
| **Relationship** | Indirect—evaluates whether patients arrive better prepared |
| **Platform need** | Must never compete with clinical judgment |
| **Design implication** | Visit prep exports are questions and summaries, not directives |

---

## 6. Competitive Differentiation

### 6.1 Market Landscape

| Category | Examples | Gap Ascent fills |
|----------|----------|------------------|
| Generic AI chat | ChatGPT, Claude | No chronic-illness/career context; weak citation discipline; no community |
| Career coaches / apps | LinkedIn Learning, Teal | Ignore health, insurance, and pacing reality |
| Patient portals | MyChart, etc. | System-bound; don’t educate or connect career + health |
| Health info sites | WebMD, Healthline | Often ad-driven; variable evidence quality; no personalization |
| Research tools | PubMed, Google Scholar | Not accessible to non-researchers; no plain-language layer |
| Bootcamps | General Assembly, etc. | Expensive, fast-paced, not tied to a mission-driven product |
| Women-in-tech communities | Various Slack/Discord groups | Knowledge not structured, searchable, or evidence-backed |

### 6.2 Ascent Companion Differentiators

| Differentiator | Why it matters |
|----------------|----------------|
| **Four-pillar integration** | Career and health are not separate lives—neither should tools be |
| **Cited research engine** | Trust through PubMed/NIH/FDA/ClinicalTrials.gov—not vibes |
| **Evidence quality transparency** | Explains study type, limits, recency—not just summaries |
| **Educational boundary as feature** | Honest about limits; builds long-term trust |
| **Ascent community alignment** | Built for women who live this intersection |
| **Build With Ascent academy** | Learn AI dev, TPM, and startup building from a **real shipping product** |
| **Pacing-first UX** | Designed for flares and brain fog—not hustle culture |
| **Open build log** | Product transparency rare in AI SaaS |

### 6.3 Positioning Statement

**For women navigating technology careers and complex health journeys, Ascent Companion is the AI-powered platform that combines career coaching, healthcare navigation, lifelong learning, and community—grounded in cited evidence and taught through the open development of the product itself—unlike generic chatbots or siloed wellness apps.**

---

## 7. Build With Ascent (First-Class Feature)

**Build With Ascent** is an educational academy where members learn **AI development**, **Cursor**, **GitHub**, **modern web development**, **technical program management**, and **startup building** by following the **real development of Ascent Companion**.

### 7.1 Why First-Class

Build With Ascent is not a marketing blog—it is a **product surface** with its own navigation, progress tracking, and curriculum tied to shipped milestones.

| Dimension | Treatment |
|-----------|-----------|
| **IA** | Top-level app area: `/build-with-ascent` |
| **Homepage** | Dedicated marketing section + CTA |
| **Dashboard** | Learning progress card alongside other pillars |
| **Roadmap** | Curriculum modules ship in parallel with product phases |

### 7.2 Curriculum Tracks

| Track | Topics | Tied to Ascent Companion |
|-------|--------|--------------------------|
| **Product & UX** | PRD, strategy, IA, design system | `docs/PRODUCT_STRATEGY.md`, `DESIGN_SYSTEM.md` |
| **Frontend** | Next.js, TypeScript, Tailwind, shadcn, a11y | `app/`, `components/` |
| **Backend & data** | Supabase, RLS, schema design | `ARCHITECTURE.md`, migrations |
| **AI & safety** | Prompts, refusals, evals, RAG | Research engine, chat services |
| **TPM & startup** | Roadmaps, scoping, metrics, launch | `ROADMAP.md`, CHANGELOG |
| **Tooling** | Cursor, GitHub, Vercel, CI | Repo workflow itself |

### 7.3 Curriculum Principles

- **Ship-aligned** — New module when a feature ships, not before
- **Exercise-driven** — Cursor prompts against the real repo
- **Contribution path** — Docs and good-first issues for graduates
- **Ethics embedded** — Safety, attribution, accessibility in every track
- **Pacing-friendly** — Async-first; live cohorts optional (future monetization)

### 7.4 Success Metrics

| Metric | Direction |
|--------|-----------|
| Module completion rate | Track per track |
| Community PRs from learners | Count monthly post-Phase 2 |
| Self-reported confidence | “I could build an AI side project” survey |
| Cohort NPS | For live Build With Ascent sessions |

Detail: [`INFORMATION_ARCHITECTURE.md`](INFORMATION_ARCHITECTURE.md) · [`ROADMAP.md`](../ROADMAP.md)

---

## 8. Long-Term Vision (3–5 Years)

### 8.1 Platform

- **Trusted research companion** across dozens of vetted corpora with multilingual summaries
- **Full four-pillar maturity** with deep integrations between career, health navigation, learning, and community
- **Build With Ascent** recognized as a model for ethical, transparent AI product education
- **Member contributors** routinely shipping docs, content, and vetted resources
- **Optional employer programs** for accommodation literacy (not employee surveillance)

### 8.2 Community

- Ascent Companion becomes the **structured memory** of the community—not a replacement for human connection
- Mentor matching, office hours, and cohort-based Build With Ascent at scale
- Regional chapters optionally linked to platform spaces

### 8.3 Business

- Sustainable freemium with **free access to educational health literacy**
- Builder and community tiers without dark patterns
- Grant and nonprofit partnerships for access equity

### 8.4 Technology

- RAG pipeline with versioned corpora, citation graphs, and abstain-when-unsure defaults
- Pillar-specific AI agents orchestrated by a safety layer
- Open-source components of the research engine where licensing allows

### 8.5 What We Will Not Become

- A diagnostic or prescribing tool
- An insurer or appeals submission service
- A generic social network optimized for engagement over wellbeing
- A data broker selling health information

---

## 9. MVP Scope (Summary)

MVP delivers **Career Growth** depth, **pillar-ready IA**, **Build With Ascent** seed content, and **research engine** foundations (curated citations, not full RAG).

| In MVP | Deferred |
|--------|----------|
| Auth, dashboard, career AI chat | Full PubMed RAG pipeline |
| Four-pillar homepage & nav shell | Community discussions |
| Resource library with pillar taxonomy | Health organizer |
| Disclaimers on all AI surfaces | Subscriptions |
| Build With Ascent: Modules 1–3 (docs, design, scaffold) | Live cohorts |

Full detail: [`ROADMAP.md`](../ROADMAP.md)

---

## 10. Related Documents

| Document | Purpose |
|----------|---------|
| [`INFORMATION_ARCHITECTURE.md`](INFORMATION_ARCHITECTURE.md) | Site map, navigation, dashboard, feature organization |
| [`ROADMAP.md`](../ROADMAP.md) | MVP, Phase 2, Phase 3, future vision |
| [`PRD.md`](PRD.md) | Requirements, metrics, boundaries |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Technical architecture, RAG design |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Visual and UX standards |

---

## Document History

| Date | Change |
|------|--------|
| 2026-07-23 | v0.1 — Initial product strategy |
| 2026-07-23 | v0.2 — Four pillars, research engine sources, Build With Ascent first-class, strategy-focused scope |

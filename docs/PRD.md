# Product Requirements Document (PRD)

**Product:** Ascent Companion  
**Version:** 0.2  
**Status:** Draft  
**Last Updated:** 2026-07-23

---

## 1. Vision

Ascent Companion is an AI-powered SaaS platform that helps women **confidently navigate career growth, healthcare systems, and evidence-based medical research**—with personalized guidance, practical resources, and tools for personal and professional development.

The product is organized around **three pillars**:

1. **Career** — coaching, resume and interview support, workplace accommodations, leadership, and sustainable growth
2. **Healthcare** — plain-language education, system navigation, insurance and appeals literacy, and personal health information organization
3. **Research** — trustworthy evidence discovery, peer-reviewed summaries, and links to authoritative public sources

Ascent is a community dedicated to supporting women in technology navigating chronic illness and complex health journeys. Ascent Companion extends that mission with production-grade AI tools delivered in an accessible, privacy-conscious experience.

### Educational Boundary (Non-Negotiable)

Ascent Companion provides **educational information only**. It is **not a substitute for professional medical advice**, diagnosis, or treatment. The product must never present itself as a clinician, insurer, or legal advocate.

**Disclaimer (product-wide):**

> Ascent Companion provides educational information and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider about your specific situation. In an emergency, contact local emergency services immediately.

---

## 2. Problem Statement

Women navigating careers—especially in technology—often manage overlapping challenges that single-purpose apps ignore:

### Career

- Career continuity under health constraints, flare-ups, and medical leave
- Workplace accommodation complexity and advocacy without tailored guidance
- Burnout, caregiving responsibilities, and unsustainable performance culture
- Fragmented career resources scattered across generic platforms

### Healthcare

- Opaque healthcare systems, terminology, and care pathways
- Difficulty understanding insurance coverage, prior authorization, and **appeals processes**
- Overwhelming volume of conflicting online health information
- No safe place to **organize** appointments, documents, and questions for provider visits

### Research

- Peer-reviewed literature is inaccessible without research training
- Difficulty distinguishing **evidence-based** sources from misinformation
- Need for summarized research with **clear attribution** and links to primary sources

Ascent Companion addresses these gaps with a unified platform that educates, organizes, and guides—while drawing clear lines around what AI must not do.

---

## 3. Target Users

### Primary

- Women (including women of marginalized genders who identify with this community) working in or aspiring to technology roles
- Professionals managing chronic illness, disability, or complex health journeys alongside career ambitions
- Users seeking to understand insurance, appeals, and healthcare navigation without clinical overreach

### Secondary

- Ascent community mentors and organizers who recommend tools to members
- Allies and people managers seeking frameworks to support reports (future, lower priority)

### Out of Scope (Platform Boundaries)

| Domain | Out of scope |
|--------|--------------|
| **Clinical** | Diagnosis, treatment plans, medication dosing, “what should I take/do medically” |
| **Legal** | Legal representation, binding insurance or employment determinations |
| **Operational** | Submitting appeals, calling insurers, or acting on a user’s behalf without explicit future product scope |

---

## 4. User Personas

### Persona A — “Maya,” Mid-Level Engineer

| Attribute | Detail |
|-----------|--------|
| Context | Autoimmune condition; navigating promotion while managing appointments |
| Goals | Career growth + understand treatment options literature + request accommodations |
| Needs | Career coach, plain-language research summaries, accommodation language templates |

### Persona B — “Priya,” Job Seeker Returning to Tech

| Attribute | Detail |
|-----------|--------|
| Context | Extended medical leave; re-entering workforce with energy limits |
| Goals | Interview prep, insurance literacy after job change, organized health records |
| Needs | Resume support, insurance explainer flows, health info organizer |

### Persona C — “Jordan,” Emerging Leader

| Attribute | Detail |
|-----------|--------|
| Context | Chronic pain; high performer considering management |
| Goals | Sustainable leadership, evidence-informed self-advocacy, trusted resource library |
| Needs | Dashboard across pillars, RAG-backed research with citations, coaching history |

---

## 5. Product Capabilities

### What the Platform Does

| Capability | Description |
|------------|-------------|
| **Plain-language healthcare education** | Explain concepts, processes, and terminology without clinical advice |
| **Insurance & appeals literacy** | Describe how coverage, prior auth, and appeals typically work; checklist-style guidance |
| **Evidence-based resource surfacing** | Curate and retrieve trustworthy public sources with attribution |
| **Research summarization** | Summarize peer-reviewed publications; link to PubMed/DOI/source |
| **Healthcare information organization** | User-controlled notes, timelines, and document references (not EHR integration initially) |
| **Career coaching & workplace guidance** | AI coaching, resume/interview support, accommodation framing |
| **Personal development** | Goal setting, reflection prompts, pacing-aware growth planning |

### What the Platform Must Not Do

- Recommend or infer diagnosis or treatment
- Replace emergency, urgent, or specialist care
- Guarantee insurance outcomes or interpret policy as legal fact
- Present unsourced medical claims as authoritative

---

## 6. MVP Scope

The MVP establishes a secure foundation with **Career pillar** depth first, while architecture and UX anticipate Healthcare and Research pillars.

### In Scope

| Capability | Description |
|------------|-------------|
| **Authentication** | Supabase Auth (email/password; OAuth optional) |
| **AI career coach** | OpenAI Responses API; chronic-illness-aware, non-clinical boundaries |
| **Conversation history** | Persist and resume coaching conversations |
| **Personalized dashboard** | Entry points for career, resources, and future pillar expansion |
| **Resource library** | Curated career + foundational healthcare literacy content |
| **Homepage** | Marketing site; **Career-forward today**; structured for eventual **three-pillar** emphasis |
| **Educational disclaimer** | Visible in product footer and AI surfaces |
| **Responsive, accessible UI** | WCAG 2.2 AA target on primary flows |
| **Deployment** | Vercel + Supabase production environment |

### Explicitly Out of Scope for MVP

- RAG over PubMed/NIH/FDA (Version 1)
- Insurance appeals document generation
- Health record/EHR integrations
- Research summarization pipeline
- Billing / subscriptions
- Native mobile apps

### MVP User Stories

1. As a new user, I can create an account and reach a personalized dashboard.
2. As an authenticated user, I can chat with an AI career coach and resume past conversations.
3. As a user, I see a clear **educational disclaimer** before relying on AI guidance.
4. As a user, I can browse curated resources spanning career and introductory healthcare literacy.
5. As a user, I can use the product on mobile without critical layout breakage.

---

## 7. Homepage Direction (Three Pillars)

The marketing homepage will eventually lead with three equal pillars:

| Pillar | Homepage message (directional) |
|--------|-------------------------------|
| **Career** | Navigate promotions, job search, and workplace advocacy with confidence |
| **Healthcare** | Understand the system, insurance, and your options—in plain language |
| **Research** | Explore evidence-based information with trustworthy summaries and sources |

Current homepage emphasizes Career while Problem/Solution/About sections evolve toward tri-pillar framing in subsequent releases.

---

## 8. Future Roadmap

| Horizon | Themes |
|---------|--------|
| **Beta** | Resume/interview tools, healthcare navigation modules, insurance explainers, safety evals |
| **Version 1** | Research RAG (PubMed, NIH, FDA), health info organizer, accommodations assistant, goal tracking |
| **Post–V1** | Mentor matching, advanced analytics, subscription tiers, deeper appeals workflows (still non-clinical) |

Detail: `ROADMAP.md`

---

## 9. Success Metrics

### Engagement

| Metric | Target (directional) |
|--------|----------------------|
| Activation | ≥ 60% of signups start a coaching chat or open a resource within 7 days |
| Retention (D7) | ≥ 25% of activated users return within 7 days |
| Cross-pillar exploration (V1+) | ≥ 20% of actives use 2+ pillars within 30 days |

### Trust & Safety

| Metric | Target |
|--------|--------|
| Clinical boundary adherence | Zero tolerance for diagnosis/treatment recommendations in eval suite |
| Disclaimer visibility | 100% of AI chat sessions show educational disclaimer |
| Citation integrity (Research, V1+) | ≥ 95% of research answers include verifiable source links |
| Accessibility | WCAG 2.2 AA on auth, chat, dashboard, library |

### Quality

| Metric | Target |
|--------|--------|
| Chat completion rate | ≥ 99% excluding upstream AI outages |
| LCP (p75) | &lt; 2.5s on dashboard |

---

## 10. Constraints & Assumptions

- Stack: **Next.js**, **Supabase**, **OpenAI Responses API**, **Vercel**
- Research features depend on **publicly available APIs and licensed metadata** (e.g., PubMed E-utilities), not bulk scraping of paywalled full text
- All medical-adjacent content is **informational**; prompts, UI, and evals enforce refusal patterns
- Health-related user data requires strict privacy, RLS, and minimal logging
- Copyright: store metadata + summaries + links; respect publisher terms; attribute all sources

---

## 11. Open Questions

1. Which public corpora are approved for V1 ingestion (PubMed abstracts only vs. broader NIH/FDA corpora)?
2. How should insurance content be localized (US-first assumption)?
3. What user-owned health data fields are in scope for the organizer (V1)?
4. What clinical safety review process is required before Healthcare pillar GA?
5. Homepage tri-pillar launch: single page vs. pillar landing sub-routes?

---

## Document History

| Date | Change |
|------|--------|
| 2026-07-22 | Initial PRD |
| 2026-07-23 | Expanded vision: Career + Healthcare + Research pillars; educational boundaries; RAG direction |

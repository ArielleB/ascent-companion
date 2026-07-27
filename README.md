# Ascent Companion

> An AI-powered platform helping women confidently navigate career growth, healthcare, and evidence-based research—with practical guidance, trustworthy resources, and workplace support.

---

## Vision

Ascent Companion empowers women to navigate the intersection of **career**, **healthcare**, and **personal development** with clarity and confidence. The platform combines AI-assisted coaching, plain-language education, and curated evidence-based resources—without replacing doctors, lawyers, or insurers.

### Three Pillars

The product experience (including the homepage) is organized around:

| Pillar | What it covers |
|--------|----------------|
| **Career** | Coaching, resume and interview prep, workplace accommodations, leadership, and sustainable professional growth |
| **Healthcare** | Navigating the healthcare system, understanding concepts in plain language, organizing health information, insurance processes, and appeals |
| **Research** | Surfacing trustworthy evidence, summarizing peer-reviewed literature, and linking to authoritative public sources |

---

## What Ascent Companion Does

- Explains healthcare concepts in **plain language**
- Helps users **understand insurance processes** and appeals workflows
- Surfaces **trustworthy, evidence-based resources**
- **Summarizes peer-reviewed research** with clear attribution
- Helps users **organize healthcare information**
- Provides **career coaching** and **workplace guidance**

## What Ascent Companion Does Not Do

Ascent Companion **does not** provide medical diagnosis, treatment recommendations, or individualized clinical advice. It **does not** submit insurance appeals, provide legal representation, or act as a licensed healthcare provider.

> **Disclaimer:** Ascent Companion provides **educational information only** and is **not a substitute for professional medical advice**, diagnosis, or treatment. Always seek the advice of a qualified healthcare provider with questions about a medical condition. For emergencies, call your local emergency number immediately.

---

## Features

### MVP (In Progress)

- AI Career Coach
- Secure Authentication
- Resource Library
- Personalized Dashboard
- Conversation History
- Marketing homepage (Career pillar emphasis; Healthcare and Research pillars planned)

### Planned

**Career**
- Resume review and interview preparation
- Workplace accommodation assistant
- Career goal tracking

**Healthcare**
- Healthcare navigation guides
- Insurance and appeals explainers
- Personal health information organizer (user-controlled)

**Research**
- Evidence-based resource discovery
- Peer-reviewed research summaries with citations
- RAG over trusted public sources (PubMed, NIH, FDA, and similar)

**Platform**
- Retrieval-Augmented Generation (RAG) with attribution
- Community resource search
- Mentor matching (post–V1)

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Backend | Next.js API Routes / Server Actions |
| Database | Supabase (PostgreSQL + pgvector) |
| Authentication | Supabase Auth |
| AI | OpenAI Responses API |
| Deployment | Vercel |

---

## Project Goals

- Build meaningful technology that supports women navigating career and health complexity
- Deliver educational AI experiences with strong safety boundaries and clear disclaimers
- Implement production-quality RAG over **trusted, publicly available sources** with copyright respect and attribution
- Demonstrate modern, accessible SaaS engineering
- Extend the Ascent community mission through scalable tools

---

## Repository Structure

```
app/
components/
features/
hooks/
lib/
services/
styles/
types/
public/
docs/

README.md
ROADMAP.md
CHANGELOG.md
```

See `docs/ARCHITECTURE.md` for system design and `docs/PRD.md` for product requirements.

---

## Roadmap Summary

| Milestone | Focus |
|-----------|--------|
| **MVP** | Auth, career coaching, dashboard, resource library, homepage |
| **Beta** | Career tools + healthcare navigation basics + disclaimer/safety hardening |
| **Version 1** | Research RAG (PubMed/NIH/FDA), insurance explainers, accommodations, health organizer |

Full detail: [`ROADMAP.md`](ROADMAP.md)

---

## About Ascent

Ascent is a community dedicated to supporting women in technology navigating chronic illness and complex health journeys.

Ascent Companion extends that mission by combining community values with AI-powered guidance across **career**, **healthcare navigation**, and **evidence-based research**—always as education, never as clinical care.

---

## Documentation

| Document | Description |
|----------|-------------|
| [`docs/PRD.md`](docs/PRD.md) | Product vision, scope, personas, success metrics |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | System design, data model, AI/RAG architecture |
| [`docs/ENGINEERING_STANDARDS.md`](docs/ENGINEERING_STANDARDS.md) | Contributor contract: folder structure, git, PRs, reviews |
| [`docs/TECHNICAL_DESIGN.md`](docs/TECHNICAL_DESIGN.md) | Patterns, security depth, state management |
| [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) | Visual and UX design system |
| [`ROADMAP.md`](ROADMAP.md) | Delivery milestones |

---

## License

This project is licensed under the MIT License.

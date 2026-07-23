# Architecture

**Product:** Ascent Companion  
**Version:** 0.2  
**Status:** Draft  
**Last Updated:** 2026-07-23

This document describes the system architecture for Ascent Companion—a three-pillar platform (**Career**, **Healthcare**, **Research**) built on Next.js, Supabase, and OpenAI, with a planned **trusted-source RAG** layer for evidence-based content.

---

## 1. Overall System Architecture

Ascent Companion is a **server-rendered / hybrid Next.js SaaS** on Vercel, with **Supabase** for auth/data, **OpenAI Responses API** for AI generation, and a future **RAG pipeline** grounded in publicly available, attributable sources.

```
┌──────────────────────────────────────────────────────────────────────────┐
│                              Clients                                      │
│                   Browser (Desktop / Mobile Web)                          │
└───────────────────────────────┬──────────────────────────────────────────┘
                                │ HTTPS
                                ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                         Vercel (Next.js App)                              │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────────────────────┐  │
│  │ App Router  │  │ Route        │  │ Server Actions / RSC           │  │
│  │ Marketing   │  │ Handlers     │  │ Auth-aware orchestration       │  │
│  │ Dashboard   │  │ /api/chat    │  │                                │  │
│  │ Chat        │  │ /api/rag     │  │                                │  │
│  └─────────────┘  └──────┬───────┘  └───────────────┬────────────────┘  │
│                          │                          │                     │
│                   ┌──────▼──────────────────────────▼──────────────┐   │
│                   │              services/ (domain layer)             │   │
│                   │  coaching · healthcare · research · rag · safety  │   │
│                   └──────┬───────────────────────┬───────────────────┘   │
└──────────────────────────┼───────────────────────┼───────────────────────┘
                           │                       │
         ┌─────────────────▼─────────┐   ┌─────────▼──────────────────────┐
         │ OpenAI Responses API       │   │ Supabase                        │
         │ (generation + summaries)   │   │ Auth · Postgres · pgvector      │
         └────────────────────────────┘   │ Storage (user documents)        │
                                          └─────────┬────────────────────┘
                                                    │
                          ┌─────────────────────────▼─────────────────────────┐
                          │ Ingestion workers (future)                         │
                          │ PubMed · NIH · FDA · curated Ascent corpus         │
                          └───────────────────────────────────────────────────┘
```

### Product Pillars (Logical Domains)

| Pillar | Primary capabilities | AI behavior |
|--------|---------------------|-------------|
| **Career** | Coaching, resume/interview, accommodations framing | Practical, empathetic, non-clinical |
| **Healthcare** | Navigation, insurance literacy, concept explainers, user notes | Plain language; no diagnosis/treatment |
| **Research** | Evidence discovery, abstract summaries, citations | Grounded in retrieved sources; attribute always |

### Architectural Principles

1. **Server-first by default** — RSC and server-side AI/RAG; client for interactivity only.
2. **Grounded or general, never fabricated clinical claims** — Research and healthcare answers must cite retrieved sources or refuse.
3. **Least privilege** — RLS on all user data; service role only on server for ingestion/admin.
4. **Educational boundary enforced at every layer** — prompts, retrieval filters, output validators, UI disclaimers.
5. **Attribution by design** — source metadata stored with chunks; citations rendered in UI.
6. **Copyright-respecting ingestion** — metadata + abstracts + public-domain/government text; link out for full text.

---

## 2. Tech Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Framework | **Next.js 15** (App Router) | SSR, Route Handlers, Vercel-native |
| Language | **TypeScript** (strict) | Safety across AI/RAG pipelines |
| Styling | **Tailwind CSS** + **shadcn/ui** | Accessible, consistent UI |
| Backend | **Route Handlers / Server Actions** | Colocated API surface |
| Database | **Supabase PostgreSQL** | Auth, RLS, relational data |
| Vector search | **pgvector** (Supabase) | Embedding retrieval for RAG |
| Auth | **Supabase Auth** | Session + SSR integration |
| AI | **OpenAI Responses API** | Chat, summarization, tool orchestration |
| Embeddings | **OpenAI embedding models** | Chunk indexing (future) |
| Deployment | **Vercel** | Preview + production |
| Validation | **Zod** | Request/env/schema validation |

---

## 3. Folder Structure

```
ascent-companion/
├── app/
│   ├── (auth)/
│   ├── (app)/                 # dashboard, chat, library, organizer (future)
│   ├── api/
│   │   ├── chat/
│   │   └── rag/               # retrieval endpoints (future)
│   └── page.tsx               # marketing homepage (three-pillar evolution)
├── components/
├── features/
│   ├── career/
│   ├── healthcare/            # future pillar modules
│   ├── research/              # future pillar modules
│   └── marketing/
├── lib/
│   ├── supabase/
│   ├── openai/
│   └── rag/                   # clients, chunking, citation helpers (future)
├── services/
│   ├── coaching/
│   ├── healthcare/
│   ├── research/
│   ├── rag/
│   └── safety/                # disclaimers, refusal policies, eval hooks
├── supabase/migrations/
└── docs/
```

---

## 4. Database Design

### Core Entities (MVP + planned)

#### `profiles`
User profile and onboarding state; future pillar preferences.

#### `conversations` / `messages`
Chat history with `pillar` enum (`career` | `healthcare` | `research`) and safety metadata.

#### `resources`
Curated library items with `pillar`, `category`, `source_url`, `attribution`, `published`.

#### `user_health_notes` (future — Healthcare pillar)
User-authored notes, tags, and optional file references—never shared without RLS.

#### `source_documents` (future — RAG)
| Column | Notes |
|--------|-------|
| `id` | UUID |
| `source_type` | `pubmed` \| `nih` \| `fda` \| `ascend_curated` \| … |
| `external_id` | PMID, document ID, etc. |
| `title`, `authors`, `published_at` | Bibliographic metadata |
| `url`, `license` | Canonical link + license note |
| `raw_text_scope` | e.g. `abstract_only` — tracks copyright posture |

#### `source_chunks` (future — RAG)
| Column | Notes |
|--------|-------|
| `document_id` | FK → `source_documents` |
| `chunk_index` | Order within document |
| `content` | Text used for retrieval (typically abstract/summary) |
| `embedding` | `vector` via pgvector |
| `metadata` | JSON: section, page, revision date |

#### `citations` (future)
Links assistant messages to `source_documents` used in generation.

### RLS Strategy

- Users CRUD only their own profiles, conversations, messages, and health notes.
- `resources` and `source_documents` are read-only to authenticated users.
- Ingestion writes via service role in background jobs only.

---

## 5. Authentication

Unchanged core model: **Supabase Auth** with middleware-protected `(app)` routes, session verification on all mutations, Postgres RLS keyed on `auth.uid()`.

Future: optional step-up consent before storing health notes or insurance details.

---

## 6. AI Integration

### 6.1 Generation (OpenAI Responses API)

All AI calls run **server-side**. Conversations are scoped by pillar with pillar-specific system prompts and shared safety instructions.

```
User message
  → Auth check
  → Resolve pillar + conversation context
  → (Research/Healthcare) Retrieve top-k chunks from pgvector
  → Compose system prompt + disclaimers + retrieved context
  → OpenAI Responses API
  → Safety post-check (no diagnosis/treatment patterns)
  → Persist message + citation records
  → Stream/return response with source links
```

### 6.2 Educational Boundary & Disclaimers

**System prompt requirements (all pillars):**

- Never diagnose, prescribe, or recommend specific treatments.
- Use plain language; define jargon when used.
- Encourage professional consultation for clinical decisions.
- For insurance: explain typical processes; do not guarantee outcomes.

**UI requirements:**

- Persistent footer disclaimer on marketing and app shells.
- Pre-chat or inline notice on Healthcare and Research surfaces.
- Citations block on Research responses (title, source, link, date).

**Example disclaimer copy:**

> Ascent Companion provides educational information only and is not a substitute for professional medical advice, diagnosis, or treatment.

### 6.3 Safety Layer (`services/safety/`)

| Control | Purpose |
|---------|---------|
| Prompt templates | Pillar-specific boundaries |
| Refusal patterns | Block diagnosis/treatment/dosing requests |
| Output linting | Flag high-risk phrasing before display |
| Eval suite | Regression tests for boundary cases |

---

## 7. Trusted-Source RAG Architecture (Future)

RAG supports the **Research** pillar and augments **Healthcare** explainers with evidence-backed content. Design prioritizes **trust, attribution, and copyright compliance**.

### 7.1 Approved Source Classes (Initial)

| Source | Access pattern | Ingestion scope | Notes |
|--------|----------------|-----------------|-------|
| **PubMed** | [NCBI E-utilities](https://www.ncbi.nlm.nih.gov/home/develop/api/) | Metadata + **abstracts** | Respect E-utilities usage guidelines; store PMID + DOI |
| **NIH** | Public web/API content | Title, summary, URL, selected public text | Prefer API/syndication over scraping |
| **FDA** | openFDA / public guidance docs | Metadata, public guidance excerpts | Government works; still attribute and version |
| **Ascent curated** | Editorial corpus | Full text (owned/licensed) | Community-vetted career + health literacy |
| **CMS / other .gov** | Public insurance literacy | Selected public-domain content | US-first; locale-aware later |

**Not in scope for automated ingestion:** paywalled journal full text, scraped clinician forums, unverified social content.

### 7.2 Ingestion Pipeline

```
Scheduler (cron / queue)
  → Fetch from source API (PubMed esearch + efetch, etc.)
  → Normalize to source_documents schema
  → Chunk (abstract sections, guidance headings)
  → Embed via OpenAI embeddings
  → Upsert source_chunks + embeddings
  → Record license, URL, retrieved_at, content_hash
```

**Idempotency:** upsert by `(source_type, external_id)`; re-embed only when content hash changes.

**Rate limits:** honor NCBI API keys and request throttling; cache metadata locally.

### 7.3 Retrieval Pipeline

```
User query (Research or Healthcare chat)
  → Classify intent + pillar
  → Refuse if clinical advice request
  → Embed query
  → pgvector similarity search (filtered by source_type, recency)
  → Re-rank top-k (optionally cross-encoder later)
  → Pass chunks + bibliographic metadata to LLM
  → Generate summary/answer with inline citation markers
  → Return UI payload: answer + citations[] + disclaimer
```

### 7.4 Copyright & Attribution

| Rule | Implementation |
|------|----------------|
| **Store abstracts, not pirated PDFs** | `raw_text_scope = abstract_only` for PubMed |
| **Link to canonical source** | Every citation includes URL, PMID/DOI when available |
| **Display attribution** | UI citation list: title, authors, journal, date, link |
| **License metadata** | `license` column on `source_documents` |
| **Summaries are derivative** | Label as AI-generated summary; do not imply endorsement |
| **User-visible copyright** | “© respective publishers; summaries for education only” |
| **Takedown path** | Admin flag to disable document + purge chunks |

### 7.5 RAG Quality Controls

- Minimum similarity threshold; abstain if no confident match.
- Require ≥ 1 citation for factual medical/research claims.
- Periodic eval set with golden questions + expected PMIDs.
- Log retrieval set for debugging (not user-facing PHI).

---

## 8. Homepage Architecture (Three Pillars)

Marketing homepage (`app/page.tsx`) evolves to foreground three pillars:

```
Hero (tri-pillar value prop + disclaimer snippet)
  → Career section
  → Healthcare section
  → Research section
  → About Ascent
  → CTA + full educational disclaimer
```

Current implementation is Career-forward; section components in `features/marketing/` will expand without routing changes initially.

---

## 9. Deployment Strategy

| Environment | Purpose |
|-------------|---------|
| Local | Dev + Supabase local/cloud project |
| Preview | PR deploys on Vercel |
| Production | Live users |

**Future ingestion jobs:** Vercel Cron, Supabase Edge Functions, or dedicated worker (evaluate when corpus size grows).

**Secrets:** `OPENAI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NCBI_API_KEY` (recommended) — server only.

---

## 10. Cross-Cutting Concerns

| Concern | Approach |
|---------|----------|
| Privacy | RLS, minimal logs, user export/delete (V1) |
| Security | Input validation, rate limits, no secrets client-side |
| Accessibility | WCAG 2.2 AA; readable citations |
| Observability | Request IDs, retrieval latency, refusal rates |
| Compliance posture | Educational-only; document limitations in Terms/Privacy (future) |

Engineering detail: `docs/TECHNICAL_DESIGN.md`  
Product detail: `docs/PRD.md`

---

## Document History

| Date | Change |
|------|--------|
| 2026-07-22 | Initial architecture |
| 2026-07-23 | Three-pillar domains; trusted-source RAG; educational boundary architecture |

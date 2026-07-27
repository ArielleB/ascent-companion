# Engineering Standards

**Product:** Ascent Companion  
**Version:** 0.1  
**Status:** Active  
**Last Updated:** 2026-07-27  
**Audience:** All contributors (staff, community, Build With Ascent learners shipping PRs)

This document is the **single contributor contract** for how we write, organize, review, and ship code. It complements [`TECHNICAL_DESIGN.md`](TECHNICAL_DESIGN.md) (patterns and security depth) and [`ARCHITECTURE.md`](ARCHITECTURE.md) (system design).

**Before your first PR:** read this document end-to-end, run `npm install`, `npm run lint`, `npm run typecheck`, and `npm run build` locally.

---

## 1. Principles

1. **Server-first** — secrets, AI, and database access stay on the server.
2. **Educational boundary** — no diagnosis, prescription, or unsourced clinical claims in code paths or copy.
3. **Fail closed** — auth and authorization errors deny access; never leak internals to clients.
4. **Cite or abstain** — research and healthcare features require sources or explicit refusal.
5. **Accessible by default** — WCAG 2.2 AA on primary flows.
6. **Small, reviewable diffs** — one concern per PR when possible.
7. **Match existing conventions** — consistency beats personal preference.

---

## 2. Folder Organization

### 2.1 Repository Layout

```
ascent-companion/
├── app/                          # Next.js App Router (routes only — thin pages)
│   ├── (auth)/                   # login, signup
│   ├── (app)/                    # authenticated shell (dashboard, pillars)
│   ├── api/                      # Route Handlers
│   ├── layout.tsx                # root layout
│   ├── page.tsx                  # marketing homepage
│   ├── globals.css               # Tailwind + theme imports
│   ├── loading.tsx               # optional segment loaders
│   ├── error.tsx                 # optional segment errors
│   └── not-found.tsx             # optional 404
├── components/                   # shared UI (not pillar-specific)
│   ├── ui/                       # shadcn/ui primitives (do not edit casually)
│   ├── layout/                   # headers, footers, shells
│   ├── marketing/                # reusable marketing blocks
│   └── brand/                    # logo, brand assets
├── features/                     # pillar & domain feature modules
│   ├── career/
│   ├── healthcare/
│   ├── learning/
│   │   └── build-with-ascent/    # academy UI + content components
│   ├── community/
│   ├── marketing/                # homepage sections
│   ├── auth/
│   └── dashboard/
├── hooks/                        # shared client hooks
├── lib/                          # adapters, utils, config (no business rules)
│   ├── supabase/
│   ├── openai/
│   ├── rag/
│   └── env.ts                    # typed environment validation
├── services/                     # domain logic & orchestration
│   ├── coaching/
│   ├── healthcare/
│   ├── research/
│   ├── rag/
│   └── safety/
├── styles/                       # design tokens, a11y CSS
├── types/                        # shared TypeScript types
├── supabase/                     # migrations, seed, config
├── public/                       # static assets
└── docs/                         # product & engineering documentation
```

### 2.2 Ownership Rules

| Directory | Owns | Does not own |
|-----------|------|--------------|
| `app/` | Routing, layouts, page composition, Route Handlers | Business logic, direct SDK calls |
| `features/` | Pillar-specific UI, local components, feature hooks | Generic primitives |
| `components/` | Shared, reusable UI | Pillar-specific workflows |
| `lib/` | Clients, utils, env, low-level adapters | Domain orchestration |
| `services/` | Business rules, auth checks, AI/RAG orchestration | React components |
| `types/` | Cross-cutting types and DTOs | Component-only prop types |

### 2.3 Feature Module Structure

Each pillar under `features/` follows:

```
features/{pillar}/
├── components/           # UI scoped to this pillar
├── hooks/                # optional client hooks
├── lib/                  # optional pillar-specific helpers
└── types.ts              # optional pillar types
```

**Example:** `features/career/components/coach-panel.tsx`

### 2.4 Import Paths

- Use **`@/`** absolute imports for all internal modules (`@/lib/utils`, `@/features/career/...`).
- Never use deep relative imports that cross more than one sibling level (`../../../`).
- Import order (Prettier plugin handles Tailwind; group manually if needed):
  1. React / Next.js
  2. External packages
  3. `@/` internal modules
  4. Relative imports (avoid when `@/` works)

### 2.5 What Not to Commit

- `.env`, `.env.local`, secrets, API keys
- `.next/`, `node_modules/`, build artifacts
- Unrelated drive-by refactors in feature PRs
- Paywalled full-text medical content in repo or database seeds

---

## 3. Naming Conventions

### 3.1 Files & Directories

| Kind | Convention | Example |
|------|------------|---------|
| Route segments (`app/`) | kebab-case | `build-with-ascent/` |
| React component files | kebab-case | `coach-panel.tsx` |
| Component export name | PascalCase | `export function CoachPanel` |
| Hooks | kebab-case file, camelCase export | `use-media-query.ts` → `useMediaQuery` |
| Services | kebab-case or camelCase file | `conversation-service.ts` |
| Utils / lib | kebab-case or camelCase | `utils.ts`, `constants.ts` |
| Types file | kebab-case or `types.ts` | `types/index.ts` |
| Tests | same name + suffix | `coach-panel.test.tsx` |
| SQL migrations | timestamp prefix | `20260723120000_add_conversations.sql` |

### 3.2 Code Identifiers

| Kind | Convention | Example |
|------|------------|---------|
| Variables, functions | camelCase | `createConversation` |
| Constants | SCREAMING_SNAKE or camelCase | `MAX_MESSAGE_LENGTH` |
| Types, interfaces, enums | PascalCase | `Conversation`, `MessageRole` |
| React components | PascalCase | `DashboardOverview` |
| Zod schemas | camelCase + `Schema` suffix | `createMessageSchema` |
| DB tables & columns | snake_case | `conversation_id` |
| Environment variables | SCREAMING_SNAKE | `OPENAI_API_KEY` |
| CSS custom properties | kebab-case | `--ascent-brand` |

### 3.3 Route & API Naming

| Rule | Example |
|------|---------|
| Nouns for resources | `/api/conversations`, `/api/conversations/[id]/messages` |
| Verbs only for actions | `/api/conversations/[id]/archive` (POST) |
| Pillar prefix in app routes | `/career/coach`, `/healthcare/guides` |
| No trailing slashes | `/dashboard` not `/dashboard/` |

---

## 4. Component Organization

### 4.1 Component Categories

| Category | Location | Example |
|----------|----------|---------|
| **Primitives** | `components/ui/` | `Button`, `Card`, `Input` |
| **Layout** | `components/layout/` | `MarketingHeader`, `AppShell` |
| **Marketing blocks** | `components/marketing/` | `SectionHeader`, `SectionShell` |
| **Brand** | `components/brand/` | `AscentLogo` |
| **Pillar features** | `features/{pillar}/components/` | `CoachPanel`, `GuideCard` |
| **Page composition** | `app/**/page.tsx` | Imports and arranges feature components |

### 4.2 Component Rules

1. **One primary component per file** (small subcomponents in same file only if private and &lt; ~30 lines).
2. **Colocate props types** at top of file or in adjacent `types.ts` if shared within feature.
3. **No business logic in UI primitives** — call services from Server Components, Route Handlers, or Server Actions.
4. **Prefer composition** over prop drilling more than two levels; use context sparingly.
5. **Do not modify `components/ui/`** generated by shadcn unless fixing a11y or project-wide styling—document why in PR.
6. **Disclaimers** on AI and healthcare surfaces use shared components from `components/` or `features/` safety modules—not copy-pasted strings.

### 4.3 File Template (Component)

```tsx
import { cn } from "@/lib/utils"

type CoachPanelProps = {
  conversationId: string
  className?: string
}

export function CoachPanel({ conversationId, className }: CoachPanelProps) {
  return (
    <section aria-labelledby="coach-heading" className={cn("...", className)}>
      {/* ... */}
    </section>
  )
}
```

---

## 5. Server vs Client Components

### 5.1 Default: Server Components

All components are **Server Components** unless they require client capabilities.

**Use Server Components for:**

- Data fetching (Supabase, services)
- Reading environment variables
- Rendering static or server-fetched marketing content
- Layout shells without interactivity
- SEO-sensitive pages

### 5.2 When to Add `'use client'`

Add `'use client'` at the top of the file **only** when the component needs:

- React hooks (`useState`, `useEffect`, `useRef`, etc.)
- Browser APIs (`window`, `document`, `matchMedia`)
- Event handlers (`onClick`, `onChange`) on interactive elements
- Third-party libraries that require the DOM

**Current client components in repo (examples):**

- `components/layout/mobile-nav.tsx` — menu state, focus trap
- `features/auth/components/auth-form-placeholder.tsx` — form handler
- `hooks/use-media-query.ts` — browser API

### 5.3 Client Boundary Rules

1. **Push `'use client'` down the tree** — wrap the smallest interactive leaf, not entire pages.
2. **Never import server-only modules into client components** — no `services/`, no raw Supabase service role, no `OPENAI_API_KEY`.
3. **Pass serializable props only** from Server → Client (no functions, no class instances, no Dates without serialization).
4. **Fetch on the server**; pass data as props to client islands.
5. **No OpenAI or secret-bearing SDK calls in client bundles** — ever.

### 5.4 Server Actions vs Route Handlers

| Use | When |
|-----|------|
| **Server Actions** | Form mutations, simple CRUD from UI, revalidation after write |
| **Route Handlers** (`app/api/`) | Streaming AI responses, webhooks, third-party integrations, explicit REST APIs |

Both must: verify auth, validate input with Zod, call `services/`, return structured errors.

### 5.5 Decision Checklist

```
Needs hooks or browser API?     → Client Component
Needs secrets or DB?            → Server Component / Route Handler / Server Action
Needs streaming AI?             → Route Handler (server)
Marketing static section?       → Server Component
Mobile menu / chat composer?    → Client Component (minimal)
```

---

## 6. API Route Standards

### 6.1 Route Handler Location

```
app/api/
├── chat/
│   └── route.ts              # POST: send message, stream response
├── conversations/
│   ├── route.ts              # GET list, POST create
│   └── [id]/
│       ├── route.ts          # GET, PATCH, DELETE
│       └── messages/
│           └── route.ts      # GET messages
├── health/
│   └── route.ts              # GET liveness (no auth)
└── rag/
    └── query/
        └── route.ts          # POST research query (Phase 2+)
```

### 6.2 Handler Structure

Every Route Handler follows this order:

1. **Authenticate** — `supabase.auth.getUser()`; return `401` if missing.
2. **Validate** — Zod parse body/query; return `400` on failure.
3. **Authorize** — ownership check or RLS-backed service call; return `403` on failure.
4. **Execute** — delegate to `services/`.
5. **Respond** — JSON or stream; consistent error shape on failure.
6. **Log** — structured log with request id (no PHI/PII content).

### 6.3 HTTP Conventions

| Method | Usage |
|--------|--------|
| `GET` | Read; idempotent; no body |
| `POST` | Create or non-idempotent actions (chat send) |
| `PATCH` | Partial update |
| `DELETE` | Remove |
| `PUT` | Avoid unless full replacement is explicit |

### 6.4 Response Shape

**Success:**

```json
{
  "data": { }
}
```

**Error:**

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Message is required.",
    "details": []
  }
}
```

In **production**, omit stack traces and internal details. In **development**, optional `details` for debugging.

### 6.5 Error Codes

| HTTP | Code | When |
|------|------|------|
| 400 | `VALIDATION_ERROR` | Invalid input |
| 401 | `UNAUTHORIZED` | Missing or invalid session |
| 403 | `FORBIDDEN` | Not owner / RLS denial |
| 404 | `NOT_FOUND` | Resource missing |
| 409 | `CONFLICT` | Duplicate or state conflict |
| 429 | `RATE_LIMITED` | Too many requests |
| 502 | `AI_UNAVAILABLE` | OpenAI upstream failure |
| 503 | `SERVICE_UNAVAILABLE` | Dependency down |
| 500 | `INTERNAL_ERROR` | Unexpected server error |

### 6.6 Streaming (AI Chat)

- Use `ReadableStream` or SSE from Route Handler.
- Set appropriate headers (`Content-Type: text/event-stream` if SSE).
- Handle client disconnect; abort upstream OpenAI request when possible.
- Persist assistant message **after** stream completes or on chunked checkpoint (implementation choice—document in PR).

### 6.7 Rate Limiting

- Apply rate limits to `/api/chat`, `/api/rag/*`, and auth-adjacent routes (Phase 2+).
- Return `429` with `Retry-After` header when exceeded.

---

## 7. Error Handling

### 7.1 Layers

| Layer | Responsibility |
|-------|----------------|
| **Route Handler / Server Action** | Catch, map to HTTP/code, log, return safe message |
| **Service** | Throw typed domain errors (`NotFoundError`, `ForbiddenError`) |
| **UI** | Display user-safe message; offer retry; preserve draft input on chat failure |
| **`error.tsx`** | Segment-level fallback for unexpected render errors |
| **`not-found.tsx`** | 404 for missing routes/resources |

### 7.2 Domain Errors (Services)

Define typed errors in `lib/errors.ts` or `services/errors.ts`:

```ts
export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public status: number = 500
  ) {
    super(message)
    this.name = "AppError"
  }
}
```

Services throw `AppError`; Route Handlers map to JSON responses.

### 7.3 User-Facing Copy

- **Calm and actionable** — especially on healthcare and AI failures.
- **Never blame the user** for validation errors.
- **Never expose** SQL, stack traces, model names as error codes to users.
- Chat send failure: *“We couldn’t send your message. Please try again.”* — keep composer draft.

### 7.4 AI Safety Errors

When user requests diagnosis or treatment:

- Return `200` with assistant refusal message (not HTTP error)—unless implementing explicit moderation API.
- Log `safety_refusal` event without storing full message body in production logs.

---

## 8. Logging

### 8.1 Principles

1. **Structured JSON** in production (when log aggregator added).
2. **Never log secrets** — API keys, tokens, cookies, service role keys.
3. **Minimize PHI/PII** — no full chat transcripts, health notes, or insurance IDs in production logs by default.
4. **Include correlation** — `requestId`, `userId` (opaque UUID), `route`, `durationMs`, `errorCode`.

### 8.2 Log Levels

| Level | Use |
|-------|-----|
| `debug` | Local development only |
| `info` | Successful requests, startup, deploy markers |
| `warn` | Recoverable issues, rate limits, upstream retries |
| `error` | Failed requests, unhandled exceptions |

### 8.3 Standard Log Fields

```ts
{
  "level": "info",
  "requestId": "req_abc123",
  "userId": "uuid-or-anonymized",
  "route": "POST /api/chat",
  "pillar": "career",
  "durationMs": 842,
  "message": "chat.completed"
}
```

### 8.4 What Not to Log

- Full user messages or assistant responses (production)
- Environment variable values
- Supabase JWTs or session tokens
- Raw OpenAI API responses containing user health content

### 8.5 Future: Observability

- **Sentry** (or similar) for Phase 2+ — scrub sensitive fields before send.
- Request ID propagated from middleware or generated per Route Handler.

---

## 9. Accessibility

**Target:** [WCAG 2.2 Level AA](https://www.w3.org/WAI/WCAG22/quickref/) on auth, dashboard, chat, library, and marketing homepage.

### 9.1 Required Practices

- Semantic HTML: `main`, `nav`, `header`, `footer`, heading hierarchy (`h1` → `h2` → `h3`, no skips).
- **Skip link** to `#main-content` on marketing and app shells.
- Visible **focus indicators** on all interactive elements.
- **Color contrast** ≥ 4.5:1 body text; do not convey status by color alone.
- Form **labels** associated with inputs; errors linked via `aria-describedby`.
- Decorative icons: `aria-hidden="true"`.
- Meaningful images: descriptive `alt` text.
- Respect **`prefers-reduced-motion`** (see `motion-safe-*` utilities in `globals.css`).
- Touch targets ≥ **44×44px** on mobile primary actions.

### 9.2 Chat & AI Surfaces

- New assistant messages: `aria-live="polite"` with debounce to avoid screen reader spam during streaming.
- Send button: disabled state during send; announce failures.
- Do not trap focus except in modals/menus (mobile nav uses focus trap—return focus on close).

### 9.3 PR Requirements for UI

- [ ] Keyboard-only walkthrough completed for new interactive flows
- [ ] Heading order verified
- [ ] Focus order logical
- [ ] axe DevTools (or equivalent) — zero critical violations on changed pages

See also: [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md)

---

## 10. Testing Strategy

### 10.1 Test Pyramid

| Layer | Tool (planned) | Scope |
|-------|----------------|-------|
| **Unit** | Vitest | Services, validators, prompt builders, `lib/` utils |
| **Component** | Vitest + React Testing Library | Forms, chat input, interactive UI |
| **Integration** | Vitest | Route Handlers with mocked Supabase/OpenAI |
| **E2E** | Playwright | Auth → dashboard → coach → history |
| **AI eval** | Script + rubric | Safety refusals, citation presence (Phase 2+) |
| **Manual** | Checklist | a11y, tone, disclaimer visibility |

### 10.2 What to Test

**Always (when touching relevant code):**

- Auth gate on protected routes and APIs
- Zod validation rejects bad input
- Service ownership / authorization logic
- Error mapping (4xx/5xx)

**Before MVP launch:**

1. User A cannot read User B's conversations (RLS).
2. Chat happy path with mocked OpenAI.
3. OpenAI failure returns graceful UI error.
4. Disclaimer visible before first chat.

**Before enabling healthcare/research AI:**

5. Diagnosis/treatment prompts refused.
6. Research responses include citations when factual claims made.

### 10.3 Test File Location

Colocate or mirror source:

```
services/coaching/conversation-service.ts
services/coaching/conversation-service.test.ts
```

Or:

```
features/career/components/__tests__/coach-panel.test.tsx
```

### 10.4 CI Requirements (Target)

Every PR must pass:

```bash
npm run lint
npm run typecheck
npm run build
# npm run test        # when test runner added
```

E2E runs on `main` and/or nightly when Playwright credentials configured.

### 10.5 Test Data

- Separate Supabase project or local branch for integration tests.
- **Never** run destructive tests against production.
- Use factories/fixtures; no real user health content in fixtures.

---

## 11. Git Workflow

### 11.1 Branching Model

**Trunk-based development** with short-lived feature branches:

- `main` — always deployable; protected
- Feature branches — merge via PR after review + CI
- No long-lived `develop` branch unless team size warrants it later

### 11.2 Workflow Steps

1. Pull latest `main`.
2. Create branch (see naming below).
3. Make focused commits.
4. Run lint, typecheck, build locally.
5. Push and open PR using template below.
6. Address review feedback.
7. Squash or merge per repo settings (prefer **squash** for clean history on feature branches).
8. Delete branch after merge.

### 11.3 Protected Branch Rules (Target)

- Require PR review (≥ 1 approval)
- Require CI pass
- No direct push to `main` (except maintainers for hotfixes)
- No force push to `main`

---

## 12. Branch Naming

Format:

```
{type}/{short-description}
```

| Type | Use | Example |
|------|-----|---------|
| `feat/` | New feature | `feat/career-coach-streaming` |
| `fix/` | Bug fix | `fix/mobile-nav-focus-trap` |
| `docs/` | Documentation only | `docs/engineering-standards` |
| `refactor/` | Code change, no behavior change | `refactor/extract-chat-service` |
| `test/` | Tests only | `test/conversation-service` |
| `chore/` | Tooling, deps, CI | `chore/upgrade-next` |
| `a11y/` | Accessibility improvement | `a11y/dashboard-skip-link` |

**Rules:**

- Lowercase kebab-case after prefix
- Keep under ~50 characters
- Include pillar when relevant: `feat/healthcare-insurance-guides`

---

## 13. Commit Conventions

Use **[Conventional Commits](https://www.conventionalcommits.org/)**:

```
<type>(<optional scope>): <description>

[optional body]

[optional footer]
```

### 13.1 Types

| Type | Use |
|------|-----|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation |
| `style` | Formatting, no logic change |
| `refactor` | Restructure, no feature/fix |
| `test` | Tests |
| `chore` | Tooling, deps |
| `a11y` | Accessibility (allowed extension) |
| `perf` | Performance |

### 13.2 Scope (Optional)

Use pillar or area: `feat(career):`, `fix(api):`, `docs(build-with-ascent):`

### 13.3 Examples

```
feat(career): add conversation list to dashboard
fix(auth): redirect unauthenticated users from /dashboard
docs: add engineering standards
a11y(marketing): improve mobile nav focus trap
chore(deps): bump next to 15.5.21
```

### 13.4 Rules

- Imperative mood: “add” not “added”
- One logical change per commit when possible
- Reference issue/PR in footer: `Closes #42`
- No secrets in commit messages
- User-visible changes: note in PR body for `CHANGELOG.md` update

---

## 14. Pull Request Template

Copy to `.github/pull_request_template.md` when enabling GitHub templates.

```markdown
## Summary

<!-- What does this PR do and why? Link to issue if applicable. -->

Closes #

## Type of change

- [ ] feat — new feature
- [ ] fix — bug fix
- [ ] docs — documentation
- [ ] refactor — no behavior change
- [ ] test — tests only
- [ ] chore — tooling / deps
- [ ] a11y — accessibility

## Pillar / area

- [ ] Career Growth
- [ ] Healthcare Navigation
- [ ] Lifelong Learning / Build With Ascent
- [ ] Community
- [ ] Research engine
- [ ] Platform / infra
- [ ] Marketing

## Screenshots / recordings

<!-- UI changes only. Before/after if helpful. -->

## Testing

<!-- How did you verify this works? -->

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run build`
- [ ] `npm run test` (when applicable)
- [ ] Manual testing described below

**Manual steps:**

1.

## Accessibility (UI changes)

- [ ] Keyboard navigation verified
- [ ] Focus states visible
- [ ] Headings / landmarks correct
- [ ] axe (or equivalent) — no new critical issues
- [ ] N/A — no UI changes

## Security & privacy

- [ ] No secrets or `.env` values committed
- [ ] Auth checked on new/modified API routes
- [ ] User input validated (Zod)
- [ ] No PHI/PII logged
- [ ] N/A

## AI / healthcare safety (if applicable)

- [ ] Educational disclaimer preserved or added
- [ ] No diagnosis/treatment language introduced
- [ ] Citations required for new research/health factual claims
- [ ] N/A

## Documentation

- [ ] Updated docs if behavior or IA changed
- [ ] CHANGELOG.md updated for user-visible changes
- [ ] N/A

## Checklist

- [ ] PR is focused (one concern)
- [ ] Self-review completed
- [ ] Follows ENGINEERING_STANDARDS.md
```

---

## 15. Code Review Checklist

Reviewers use this for every PR. Authors self-review before requesting review.

### 15.1 General

- [ ] PR description explains **why**, not only what
- [ ] Diff is focused; unrelated refactors removed
- [ ] Naming follows conventions (files, exports, routes)
- [ ] `@/` imports used; no unnecessary `any`
- [ ] No commented-out code or debug `console.log` left behind

### 15.2 Architecture & Structure

- [ ] Business logic in `services/`, not in components or Route Handlers
- [ ] Supabase/OpenAI calls only in `lib/` adapters or `services/`
- [ ] Feature code lives under correct `features/{pillar}/`
- [ ] Shared UI promoted to `components/` only when used by 2+ features

### 15.3 Server / Client

- [ ] `'use client'` used minimally and only where needed
- [ ] No secrets or server-only imports in client bundles
- [ ] Data fetched on server; serializable props to client islands

### 15.4 API & Data

- [ ] Auth verified on every protected Route Handler / Server Action
- [ ] Input validated with Zod at boundary
- [ ] Errors use standard shape and safe messages
- [ ] RLS enforced; ownership checked in service layer
- [ ] No N+1 queries without justification

### 15.5 AI & Safety (when applicable)

- [ ] Prompts live in versioned files under `lib/openai/prompts/`
- [ ] Educational boundary preserved; refusals for clinical advice
- [ ] Model output treated as untrusted for XSS (sanitize Markdown)
- [ ] Streaming/disconnect handled gracefully

### 15.6 UI & Accessibility

- [ ] Matches [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) patterns
- [ ] Responsive on mobile (320px+)
- [ ] Keyboard and screen reader considerations addressed
- [ ] Loading, empty, and error states handled

### 15.7 Testing & Quality

- [ ] Lint, typecheck, build pass
- [ ] Tests added/updated for non-trivial logic
- [ ] No regression to auth or RLS isolation

### 15.8 Security & Privacy

- [ ] No secrets in code or commits
- [ ] Sensitive user content not logged
- [ ] Rate limiting considered for new public/AI endpoints

### 15.9 Documentation

- [ ] Public API or route changes reflected in docs if user-facing
- [ ] Complex logic has brief “why” comment where non-obvious
- [ ] CHANGELOG updated if members would notice the change

---

## 16. Local Development Commands

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint auto-fix |
| `npm run typecheck` | TypeScript `tsc --noEmit` |
| `npm run format` | Prettier write |
| `npm run format:check` | Prettier check |

---

## 17. Definition of Done

A task is **done** when:

1. Code merged to `main` via approved PR
2. `lint`, `typecheck`, and `build` pass
3. Auth, validation, and error handling enforced at boundaries
4. Accessibility considered for UI changes
5. Tests added for non-trivial logic (when test runner exists)
6. No secrets or inappropriate PHI in logs
7. User-visible changes noted in `CHANGELOG.md`
8. Docs updated if IA, API, or contributor workflow changed

---

## 18. Related Documents

| Document | Purpose |
|----------|---------|
| [`TECHNICAL_DESIGN.md`](TECHNICAL_DESIGN.md) | Patterns, security depth, state management |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | System design, RAG, database |
| [`INFORMATION_ARCHITECTURE.md`](INFORMATION_ARCHITECTURE.md) | Routes, nav, feature map |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Visual and UX standards |
| [`PRODUCT_STRATEGY.md`](PRODUCT_STRATEGY.md) | Product vision and pillars |

---

## Document History

| Date | Change |
|------|--------|
| 2026-07-27 | Reviewed; date updated |
| 2026-07-23 | Initial engineering standards |

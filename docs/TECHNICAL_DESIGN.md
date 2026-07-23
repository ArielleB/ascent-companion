# Technical Design

**Product:** Ascent Companion  
**Version:** 0.1  
**Status:** Draft  
**Last Updated:** 2026-07-22

Companion document to `ARCHITECTURE.md`. This specifies how we will write, structure, secure, and test the application once coding begins.

---

## 1. Coding Standards

### Language & Tooling

- **TypeScript strict mode** enabled (`strict: true`). Avoid `any`; prefer `unknown` + narrowing.
- Prefer **named exports** for shared modules; default exports acceptable for Next.js pages/layouts when conventional.
- Use **ESLint** + **Prettier** (or Biome, if chosen at scaffold) with CI enforcement.
- Prefer **async/await** over raw promise chains.
- Keep modules focused; extract when a file exceeds clear single responsibility.

### Naming

| Kind | Convention | Example |
|------|------------|---------|
| Files (components) | PascalCase | `ChatPanel.tsx` |
| Files (utils/services) | camelCase or kebab-case (pick one at scaffold; stay consistent) | `conversationService.ts` |
| React components | PascalCase | `ResourceCard` |
| Functions / variables | camelCase | `createConversation` |
| Types / interfaces | PascalCase | `MessageRole` |
| DB tables / columns | snake_case | `conversation_id` |
| Env vars | SCREAMING_SNAKE | `OPENAI_API_KEY` |

### TypeScript Guidelines

- Colocate props types with components; share domain types in `types/`.
- Validate external input (HTTP body, env, webhooks) with **Zod** (or equivalent) at the boundary.
- Generate or hand-maintain DB types from Supabase; do not duplicate conflicting shapes.

### React / Next.js Guidelines

- Default to **Server Components**.
- Add `'use client'` only when hooks, browser APIs, or interactivity require it.
- Prefer **Server Actions** or Route Handlers for mutations; do not embed secrets in client bundles.
- Keep data fetching close to the server tree; pass serializable props to clients.
- Follow App Router conventions for `loading.tsx`, `error.tsx`, and `not-found.tsx` on major segments.

### Git & PR Hygiene

- Small, focused PRs with clear intent.
- Conventional, readable commit messages (see repository history once established).
- No secrets in git; use `.env.example` for documentation only.
- Update `CHANGELOG.md` for user-visible or ops-visible changes.

### Documentation in Code

- Comment **why**, not what, for non-obvious logic (AI prompt constraints, RLS assumptions, health-disclaimer behavior).
- Public service functions should have brief JSDoc when contracts are non-obvious.

---

## 2. Design Patterns

### Layered Architecture

```
UI (components / pages)
  → Application boundary (Route Handlers / Server Actions)
    → Domain services (services/)
      → Adapters (lib/supabase, lib/openai)
```

### Patterns We Will Use

| Pattern | Usage |
|---------|-------|
| **Repository / data access modules** | Encapsulate Supabase queries; services do not scatter raw query builders |
| **Service layer** | Orchestrate auth checks, persistence, and AI calls |
| **DTO / schema validation** | Zod schemas at API edges |
| **Factory/helpers for clients** | `createBrowserClient`, `createServerClient`, `createOpenAIClient` |
| **Composition over inheritance** | React component composition; shadcn primitives |
| **Feature folders (light)** | Group chat/dashboard components without deep nesting |

### Patterns We Will Avoid (MVP)

- Global mutable singletons for request state
- Premature microservices
- Over-abstracted “enterprise” DI containers
- Client-side calls to OpenAI

### AI Prompting Pattern

- System instructions versioned in code (e.g., `lib/openai/prompts/careerCoach.ts`).
- Pass structured conversation history, not ad hoc string dumps from the client alone.
- Treat model output as untrusted text for XSS purposes when rendering (escape/sanitize as appropriate).

---

## 3. Error Handling

### Principles

1. **Fail closed** on auth and authorization errors.
2. **Never leak** stack traces, SQL, or API keys to the client.
3. **Distinguish** user errors (4xx), system errors (5xx), and upstream dependency failures (OpenAI/Supabase).
4. **Preserve user trust** with calm, actionable messages—especially around AI and health-adjacent topics.

### API Error Shape (Recommended)

```ts
type ApiError = {
  error: {
    code: string;       // e.g. "UNAUTHORIZED" | "VALIDATION_ERROR" | "AI_UNAVAILABLE"
    message: string;    // safe for UI display
    details?: unknown;  // only in development when useful
  };
};
```

### Mapping

| Condition | HTTP | Code |
|-----------|------|------|
| Missing/invalid session | 401 | `UNAUTHORIZED` |
| RLS / not owner | 403 | `FORBIDDEN` |
| Invalid body | 400 | `VALIDATION_ERROR` |
| Missing conversation | 404 | `NOT_FOUND` |
| OpenAI timeout/outage | 502/503 | `AI_UNAVAILABLE` |
| Unexpected | 500 | `INTERNAL_ERROR` |

### UI Behavior

- Route-level `error.tsx` for unexpected render failures.
- Inline errors for form and chat send failures with retry where safe.
- Toast or banner for non-blocking notifications; chat failures should not wipe draft input.

### Logging

- Structured logs with request id, user id hash (or opaque id), route, latency, error code.
- Do **not** log full chat transcripts in production by default.
- Capture server exceptions via a future provider (e.g., Sentry) when Beta readiness requires it.

---

## 4. State Management

### Guiding Rule

Prefer **server state** and URL state over global client stores.

| State type | Approach |
|------------|----------|
| Auth session | Supabase SSR session; middleware + server reads |
| Conversations / messages | Fetched on server; client updates after mutations / streams |
| Chat composer draft | Local React state |
| UI ephemeral (modals, sidebar) | Local state or lightweight context |
| Resource filters | Search params (`?category=`) where shareable |

### Client Data Patterns (MVP)

- Use React state / `useReducer` for chat transcript during an active session.
- Optionally adopt **TanStack Query** later if client caching complexity grows—not required for MVP.
- Avoid Redux/Zustand unless multiple distant clients need shared ephemeral state.

### Optimistic UI

- Optional for sending a user message (show immediately, reconcile on failure).
- Do not optimistically invent assistant content; wait for stream/chunks.

### Caching

- Static/marketing pages: Next.js caching defaults.
- Personalized dashboard: dynamic / no-store or short revalidate as appropriate.
- Curated resources: ISR or time-based revalidation once content is stable.

---

## 5. Security Considerations

### Authentication & Authorization

- All coaching, history, and profile endpoints require a verified Supabase user.
- Enforce **RLS** on every user-owned table; treat service role as break-glass for admin/migrations only.
- Middleware protects authenticated route groups; APIs still re-verify independently.

### Secrets & Config

- Store secrets in Vercel env / local `.env.local` (gitignored).
- Validate required env vars at startup.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` or `OPENAI_API_KEY` to the client.

### Input / Output Safety

- Validate lengths and shapes of chat messages (max characters, conversation ownership).
- Rate-limit chat endpoints (edge middleware, Upstash, or Supabase-backed counters—decide at implementation).
- Sanitize or carefully render Markdown from AI/resources to prevent XSS.
- Use CSRF protections appropriate to cookie-based auth (SameSite cookies; Next.js Server Action conventions).

### Privacy & Sensitive Content

- Users may disclose health information in chats. Minimize retention in logs; define retention policy before Beta.
- Provide clear product disclaimers: not medical or legal advice.
- Plan for export/delete (GDPR/CCPA-aligned) by Version 1.

### Dependency & Supply Chain

- Pin lockfile; review high-severity advisories before releases.
- Prefer official SDKs (`@supabase/ssr`, OpenAI official SDK).

### Threat Awareness (MVP Checklist)

- [ ] IDOR prevented via RLS + ownership checks
- [ ] Prompt injection: constrain tools (none in MVP), avoid executing model-suggested actions
- [ ] Abuse: rate limits on auth and chat
- [ ] Secure headers via Next.js config (CSP iteratively tightened)

---

## 6. Accessibility Requirements

Target: **WCAG 2.2 Level AA** for primary flows (auth, dashboard, chat, resource library).

### Mandatory Practices

- Semantic HTML landmarks (`main`, `nav`, headings hierarchy).
- Full keyboard support for chat: focus management on send, readable live regions for new assistant messages (`aria-live`).
- Visible focus states; do not remove outlines without replacements.
- Sufficient color contrast; do not rely on color alone for errors/status.
- Form labels and error text programmatically associated.
- Respect `prefers-reduced-motion` for non-essential animation.
- Images/icons: meaningful `alt` or `aria-hidden` for decorative icons.

### Chat-Specific A11y

- Message list navigable and announced without trapping focus.
- Disable send button appropriately; announce sending/failure states.
- Ensure streaming updates do not spam screen readers (debounce announcements if needed).

### Process

- Use accessible shadcn/Radix primitives as defaults.
- Include a11y checks in PR review for UI changes.
- Run axe or equivalent on critical pages before Beta.

---

## 7. Testing Strategy

### Test Pyramid

| Layer | Scope | Tools (planned) |
|-------|-------|-----------------|
| Unit | Services, validators, prompt builders, pure utils | Vitest or Jest |
| Component | Interactive UI (chat input, forms) | React Testing Library |
| Integration | Route Handlers with mocked Supabase/OpenAI | Vitest + fetch mocks |
| End-to-end | Auth → dashboard → send message → history | Playwright |
| Manual / exploratory | Tone, safety disclaimers, a11y keyboard paths | Checklist |

### What Must Be Tested Before MVP Launch

1. Auth gate on protected routes and APIs.
2. Conversation create/read isolation between users (RLS verified).
3. Chat happy path with mocked OpenAI response.
4. Graceful degradation when OpenAI fails.
5. Basic responsive layout smoke checks.

### AI Evaluation (Lightweight)

- Curated prompt suite (career + health boundary cases).
- Manual review rubric: empathy, no medical advice, actionable career guidance, uncertainty honesty.
- Automate smoke evals later; do not block MVP on full eval harness.

### CI Expectations

- Lint + typecheck + unit tests on every PR.
- E2E on main/preview when credentials/secrets for a test project are available.
- Block merge on failing checks.

### Test Data

- Use separate Supabase project or schemas for tests.
- Never run destructive tests against production.

---

## 8. Definition of Done (Engineering)

A feature is done when:

1. Types, lint, and relevant tests pass.
2. Authz and validation are enforced at the boundary.
3. Errors are handled with user-safe messaging.
4. Accessibility of interactive paths is considered and verified for primary flows.
5. Docs/changelog updated when behavior is user-visible.
6. No secrets or PII logged inappropriately.

---

## Document History

| Date | Author | Change |
|------|--------|--------|
| 2026-07-22 | Project init | Initial technical design |

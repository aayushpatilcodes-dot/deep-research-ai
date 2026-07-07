# Changelog

All notable changes to this project are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versioning follows
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- Phase 1: project planning documents (architecture, tech stack, database schema, API design,
  UI wireframes, folder structure, milestones).
- Phase 2: repository initialization — `.gitignore`, `.env.example`, Docker Compose (dev + prod
  override), per-service Dockerfiles, Nginx/Prometheus/Grafana configuration, Makefile, dependency
  manifests, community health files.
- Phase 3: FastAPI backend skeleton — typed `Settings` (config.py), structured logging (structlog),
  a DI container assembled at startup, request-logging middleware, RFC 7807 error handlers,
  slowapi rate limiting, versioned `/api/v1` router mount, `GET /health`, Prometheus metrics at
  `/api/v1/metrics`, and the Celery app instance (`app.workers.celery_app`, no tasks yet). Verified
  live: `uvicorn` boots, `/health` returns 200, `/api/docs` renders, ruff/mypy(strict)/pytest all
  clean.
- Phase 4: Database — SQLAlchemy models for all 15 tables in `docs/database-schema.md`
  (`backend/app/models/`), async engine/session factory wired into the DI container, Alembic
  configured for async (asyncpg) migrations with an autogenerate-friendly setup (naming
  convention, ruff post-write hooks, pgvector-aware migration template), and the first migration
  (`initial schema`, includes `CREATE EXTENSION vector` and an HNSW index on `embeddings.embedding`).
  Verified against a real, disposable Postgres 16 + pgvector instance (not just offline SQL
  review): `alembic upgrade head` / `downgrade base` / re-`upgrade head` all clean, and a full
  insert → query → cascade-delete pass through every model via the ORM. That live test caught and
  fixed a real bug — several parent-side relationships (`User.projects`, `.refresh_tokens`,
  `.api_keys`) were missing `cascade="all, delete-orphan"` + `passive_deletes=True`, so deleting a
  user raised a NOT NULL violation instead of cascading. `database/schema.sql` is a generated
  reference snapshot; `docs/folder-structure.md`'s originally-planned `database/migrations/`
  mirror was dropped as pure duplication (see `database/README.md`).
- Phase 5: Authentication — JWT access tokens + hashed, rotating refresh tokens
  (`app/core/security.py`), registration/login/refresh/logout (`app/services/auth_service.py`,
  `app/api/v1/auth.py`), Google/GitHub OAuth via authlib (`app/core/oauth.py`, registered on the
  DI container), the `get_current_user` protected-route dependency (`app/api/deps.py` — a
  dependency, not a blanket ASGI middleware, so public routes don't need an allowlist), and
  `GET /users/me` as the first protected endpoint. Verified against a real, disposable
  Postgres+pgvector instance by driving the entire flow live over HTTP (curl and a permanent
  `pytest` integration test): register → duplicate-email 409 → login (wrong password 401, correct
  200) → protected endpoint (401 without token + `WWW-Authenticate: Bearer`, 200 with) → refresh
  (rotates; reusing the old token is rejected) → logout → refresh-after-logout rejected. That live
  run caught and fixed two real bugs:
    1. `passlib`'s bcrypt self-test crashes against `bcrypt>=4.1`'s stricter >72-byte handling
       (passlib is effectively unmaintained) — switched to calling `bcrypt` directly.
    2. The global RFC 7807 exception handler (`app/middlewares/error_handlers.py`, Phase 3) dropped
       `HTTPException.headers`, silently discarding `WWW-Authenticate` on 401s.
- Phase 6: Frontend — Next.js App Router shell: landing page, `(auth)` login/register (real
  backend calls, chained register→login), `(dashboard)` shell (sidebar/topbar/`AuthGuard`) with a
  real dashboard home (`GET /users/me`) and honest placeholder pages for Workspace/Knowledge
  Base/Reports/Analytics pending their phases, a working Settings/Appearance page, dark-mode-first
  theming (Tailwind v4 CSS tokens, `next-themes`), a hand-written shadcn-style component set, a
  TanStack Query provider, and an `apiClient` with automatic refresh-token rotation on 401 (shared
  in-flight promise so concurrent 401s don't each trigger their own refresh). Verified beyond
  `npm run build`: a real headless-Chromium (Playwright) session against the actual dev server and
  a live backend+Postgres drove register → dashboard (real user data) → logout → blocked direct
  dashboard access → re-login, now a permanent `tests/e2e/auth-flow.spec.ts`; 8 `vitest` unit tests
  cover token storage and the refresh/retry logic; both light and dark themes checked visually.
  Two real, current-at-the-time tooling incompatibilities fixed along the way: `eslint@10` broke
  `eslint-plugin-react` (bundled in `eslint-config-next`, not yet updated for ESLint 10's rule-context
  API) — pinned `eslint@^9.39.4`, the newest version the toolchain actually supports; and
  TypeScript 6's deprecation of `baseUrl` — dropped it, since `paths` alone resolves relative to
  `tsconfig.json` in modern TypeScript.
- Phase 7: AI Agent Framework — `ai/llm/` (`LLMProvider` ABC + OpenAI/Anthropic/Ollama, each over the
  vendor's native SDK directly rather than LangChain's chat-model abstraction — see
  `docs/tech-stack.md`), `ai/embeddings/` (`EmbeddingProvider` ABC + BGE/OpenAI), `ai/agents/` (10
  agents implementing `BaseAgent`; Planner/Writer make real LLM calls and Retriever a real
  embedding call even at the Phase 7 stub stage, the rest are honest stub passthroughs), and
  `ai/graph/` (LangGraph `StateGraph` wiring all 10 nodes with the fact-check/review revision-loop
  conditional edges, factored into standalone, unit-testable `routing.py` predicates). Seeded the
  `agents` reference table (`backend/app/scripts/seed.py`, `make seed`). `app/core/container.py`'s
  `llm`/`embeddings` are lazy (`functools.cached_property`, not built at startup) specifically so
  the lean API image (no `sentence-transformers`/`torch`) never imports them unless something
  actually touches `container.embeddings` — proved this holds by booting the app with those
  imports hard-blocked.
  Had no OpenAI/Anthropic credentials available, so — with explicit sign-off — installed Ollama
  locally (`llama3.2:1b`) as a genuinely live, free LLM provider, and verified the BGE embedding
  provider live too (real `sentence-transformers` model, no credentials needed). Ran the actual
  exit criterion by hand: `build_research_graph()` with real (not fake) Ollama + BGE providers,
  executing start-to-finish through all 10 nodes — real plan and draft-report text back from
  Ollama, a real 384-dim embedding from BGE. 28 tests pass (unit tests with fakes for fast/offline
  coverage, plus the live Ollama/BGE tests), ruff/mypy(strict) clean.
  Two real bugs caught along the way:
    1. A circular import: `ai.agents.base` imports `ai.graph.state`, which — because Python always
       runs a package's `__init__.py` before reaching any of its submodules — pulled in
       `ai/graph/__init__.py`, which re-exported `build_research_graph` from `ai.graph.build`, which
       imports `ai.agents` (still mid-import). Fixed by keeping `ai/graph/__init__.py` limited to
       the dependency-free `state` module and requiring `build_research_graph` to be imported
       directly from `ai.graph.build`.
    2. `ResearchState.revision_count` has no graph-level default (it mirrors
       `research_sessions.revision_count`'s DB default, set by whoever constructs the initial
       state) — an early test omitted it and got a `KeyError`, which was actually the test being
       unrealistic rather than a product bug, but worth documenting explicitly in `state.py`.
  Also corrected a real gap in the Phase 1 architecture diagram: it never actually wired the
  Summarizer agent into the graph at all. It now sits between Retriever and Fact Checker.

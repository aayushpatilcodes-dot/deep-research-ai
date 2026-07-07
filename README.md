# DeepResearch AI

> Multi-agent AI research system: ask a question, watch a team of specialized agents plan,
> search, verify, write, and cite a report — backed by a fully local-capable, swappable AI stack.

[![CI](https://img.shields.io/badge/CI-not_yet_configured-lightgrey)]()
[![License](https://img.shields.io/badge/license-MIT-blue)]()
[![Status](https://img.shields.io/badge/status-Phase%201%20%2F%2015%20%E2%80%94%20planning-yellow)]()

> **Status:** Phase 1 (Planning) complete. No application code exists yet — this repository
> currently contains architecture, schema, API, and UI planning documents only. See
> [milestones.md](docs/milestones.md) for the full 15-phase build plan and what's next.

## What this is

DeepResearch AI takes a research question and runs it through a graph of ten cooperating agents —
Planner, Research, Retriever, Summarizer, Writer, Reviewer, Fact Checker, Citation, Memory, and
Evaluation — pulling from the web, Arxiv, Semantic Scholar, Crossref, Wikipedia, GitHub, and a
user's own uploaded documents, producing a cited, exportable report while showing its work live.

It's built to run two ways with no code changes: fully hosted (OpenAI/Anthropic + OpenAI
embeddings) or fully local (Ollama + BGE embeddings), because every LLM, embedding, storage, and
search-tool dependency sits behind a swappable interface — see
[tech-stack.md § Replaceability matrix](docs/tech-stack.md#replaceability-matrix).

## Why

Most "AI research assistant" demos are a single prompt to a single model. This project treats
research as what it actually is: a multi-step process with planning, verification, and revision —
modeled explicitly as a stateful, cyclic agent graph (LangGraph) rather than a linear chain, with
every agent's input/output persisted and inspectable, not just its final answer.

## Planning documents (Phase 1)

| Document | Contents |
|---|---|
| [architecture.md](docs/architecture.md) | Component diagram, agent pipeline graph, clean-architecture layering, DI/replaceability, sequence diagrams |
| [tech-stack.md](docs/tech-stack.md) | Every technology choice with justification, and the replaceability matrix |
| [database-schema.md](docs/database-schema.md) | Full ERD and per-table rationale (Postgres + pgvector) |
| [api-design.md](docs/api-design.md) | REST resource map, endpoint catalog, auth flow, conventions (pagination, rate limiting, idempotency) |
| [ui-wireframes.md](docs/ui-wireframes.md) | Structural wireframes for all 10 screens + navigation map |
| [folder-structure.md](docs/folder-structure.md) | Full target repository tree with rationale for the layout |
| [milestones.md](docs/milestones.md) | All 15 build phases with concrete exit criteria |

## Planned tech stack

**Frontend** — Next.js, React, TypeScript, TailwindCSS, shadcn/ui, Framer Motion, TanStack Query
**Backend** — FastAPI, Python, Celery, Redis
**AI** — LangGraph, LangChain, OpenAI, Anthropic, Ollama, HuggingFace (BGE embeddings)
**Data** — PostgreSQL + pgvector, MinIO
**Auth** — JWT + OAuth (Google/GitHub)
**Ops** — Docker, Docker Compose, Nginx, Prometheus, Grafana, GitHub Actions

Full justification for each choice: [tech-stack.md](docs/tech-stack.md).

## Agent pipeline

```
User Query → Planner → Research → Retriever → Fact Checker ⇄ (loop if unverified)
           → Writer ⇄ Reviewer (loop if revision needed) → Citation → Evaluation
           → Memory (knowledge base update) → Report Export
```

Diagram with full detail: [architecture.md § Agent pipeline](docs/architecture.md#3-agent-pipeline).

## Build plan

This project is being built in 15 explicit, sequential phases — planning, repo init, backend,
database, auth, frontend, agent framework, research pipeline, vector DB, knowledge base,
analytics, testing, deployment, documentation, and GitHub polishing. Each phase must compile/run
successfully and be approved before the next begins. Full table with exit criteria per phase:
[milestones.md](docs/milestones.md).

## Getting started

Not yet available — this is Phase 1. Installation instructions land in Phase 2/14
(`docs/installation.md`).

## License

MIT — see [LICENSE](LICENSE) (added in Phase 2).

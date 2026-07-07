# Contributing to DeepResearch AI

Thanks for your interest in contributing. This project is being built in explicit, sequential
phases (see [docs/milestones.md](docs/milestones.md)) — please check which phase is currently
active before proposing work that depends on a later phase's foundations.

## Development setup

Full instructions land in `docs/installation.md` (Phase 2/14). Until then, at a high level:

Prerequisites: Docker + Docker Compose, Node.js 20+, Python 3.12+, and
[uv](https://docs.astral.sh/uv/) (`pip install uv`) — the backend's LangGraph/LangChain
dependency tree resolves in seconds with `uv` versus minutes (observed hanging in one run) with
plain `pip`; see [tech-stack.md](docs/tech-stack.md) for the measurement.

Running the agent pipeline (`ai/`) locally needs at least one working LLM provider
(`AI_PROVIDER` in `.env`): either a real `OPENAI_API_KEY`/`ANTHROPIC_API_KEY`, or
[Ollama](https://ollama.com) running locally with a model pulled — `ollama pull llama3.2` matches
`.env.example`'s default `OLLAMA_MODEL`, or pull a smaller/faster one (e.g. `llama3.2:1b`, what
Phase 7's own live verification used) and override `OLLAMA_MODEL` to match. No API key needed
either way. The default `EMBEDDING_PROVIDER=bge` needs the backend's `local` extra
(`uv pip install -e "./backend[dev,local]"`) — pulls in `sentence-transformers`/`torch`, which is
why only the worker image installs it (see `docker/worker/Dockerfile` vs. the lean
`docker/backend/Dockerfile`).

```bash
git clone <repo-url>
cd deep-research-ai
cp .env.example .env        # fill in required values
make install                 # backend (+ai) and frontend dependencies, locally
make up                      # start the full stack via Docker Compose
```

Common tasks are exposed via the `Makefile` — run `make help` for the full list (`make test`,
`make lint`, `make migrate`, `make logs`, ...).

## Branching

- `main` is always deployable.
- Feature branches: `feature/<short-description>` (e.g. `feature/fact-checker-agent`).
- Fix branches: `fix/<short-description>`.
- One logical change per PR — split unrelated changes into separate PRs.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <summary>

feat(ai): add fact-checker revision loop
fix(backend): correct refresh token rotation
docs(readme): update architecture diagram
```

Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`, `perf`.

## Pull requests

- Reference the phase/milestone the change belongs to.
- Include tests for new backend/`ai` logic (`pytest`) and frontend logic (component tests).
- CI (lint + type-check + test, once Phase 12 lands) must pass before merge.
- Update `docs/` alongside any change that alters architecture, schema, or API surface — this
  repository treats stale docs as a bug, not a nitpick.

## Code style

- **Python**: type hints on every public function, `ruff` for lint/format, docstrings on modules
  and non-trivial functions (see the root project instructions in `CLAUDE.md`/agent guidance for
  the "why, not what" comment philosophy).
- **TypeScript**: strict mode, no implicit `any`, `eslint` + `prettier`.
- No commented-out code, no unused exports, no TODO comments without a linked issue.

## Reporting bugs / requesting features

Use the GitHub issue templates under `.github/ISSUE_TEMPLATE/` (added in Phase 15). Until then,
open a plain issue with: expected behavior, actual behavior, repro steps, and environment (local
Docker vs. cloud deploy).

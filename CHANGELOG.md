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

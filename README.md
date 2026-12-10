# AI Agent Night Worker

A supervised TypeScript worker that accepts jobs, creates bounded plans, and writes a report for review. It can use OpenAI for planning when configured; without credentials it uses a deterministic local planner.

## Current capabilities

- Persistent JSON job queue and job status files.
- Long-running worker that polls for pending jobs.
- CLI to enqueue and list jobs.
- OpenAI-backed structured planning with a local fallback.
- Per-job runtime and task-count limits.
- JSON reports saved under `data/reports/`.
- Approval is required before any external side effect.

## Quick start

Requires Node.js 22 or newer.

1. Install dependencies: `npm install`.
2. Copy `.env.example` to `.env`.
3. Optionally set `OPENAI_API_KEY` locally to enable OpenAI planning. Never commit the key.
4. Add a job: `npm run cli -- add "Review my project and propose improvements"`.
5. Start the worker: `npm run worker`.
6. List jobs: `npm run cli -- list`.

## Scripts

- `npm run dev` — start the application entry point.
- `npm run cli -- add "..."` — add a job to the queue.
- `npm run cli -- list` — show job statuses.
- `npm run worker` — poll and process queued jobs.
- `npm run typecheck` — TypeScript validation.
- `npm run build` — compile to `dist/`.

## Safety boundary

This release is a **supervised planning worker**, not yet an autonomous coding or browser agent. It does not execute arbitrary shell commands, modify GitHub repositories, browse authenticated websites, deploy services, make purchases, or change accounts. The plan/report marks the approval boundary explicitly. Those execution adapters, isolated sandboxes, approval UI, durable database, observability, and cloud scheduling are subsequent milestones.

Keep API keys, passwords, tokens, and customer data out of Git.

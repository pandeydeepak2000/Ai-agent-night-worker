# AI Agent Night Worker

A TypeScript starter for a guarded multi-agent worker that plans work, delegates development tasks, runs QA reviews, and processes a bounded in-memory queue.

## Agents
- **Orchestrator:** coordinates work and applies workflow limits.
- **Planner:** turns a request into bounded, reviewable tasks.
- **Developer:** prepares an implementation plan; this starter does not execute shell commands.
- **QA:** checks planned deliverables against acceptance criteria.

## Quick start
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Run `npm run dev` or `npm start`.

## Safety defaults
- Dry-run mode is enabled by default.
- No arbitrary shell, filesystem, browser, or deployment tools are exposed.
- Job count and task count are bounded.
- Human approval is required before external side effects.
- Never commit API keys, passwords, tokens, or customer data.

This is a starter scaffold, not a production autonomous deployment system. Add durable storage, authentication, observability, sandboxing, and an approval interface before production use.
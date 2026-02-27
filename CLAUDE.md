# CLAUDE.md

## Overview

MyRSVP is a standalone RSVP and event coordination app aligned with the `@mylife/rsvp` module.

## Stack

- TypeScript
- Expo Router (mobile)
- Next.js App Router (web)
- SQLite (expo-sqlite mobile, better-sqlite3 web)

## Key Paths

- Mobile entry: `apps/mobile/app/(rsvp)/index.tsx`
- Web entry: `apps/web/app/rsvp/page.tsx`
- Web actions: `apps/web/app/rsvp/actions.ts`
- Web DB adapter: `apps/web/lib/db.ts`

## File Ownership Zones (Parallel Agent Work)

| Zone | Owner | Files |
|------|-------|-------|
| Root configs | lead | `package.json`, `turbo.json`, `pnpm-workspace.yaml` |
| Mobile App | mobile-dev | `apps/mobile/**` |
| Web App | web-dev | `apps/web/**` |
| Tests | tester | `**/*.test.ts`, `**/*.test.tsx` |
| Docs | docs-dev | `CLAUDE.md`, `AGENTS.md` |

## Agent Teams Strategy

When 2+ plans target this project with overlapping scope, use an Agent Team instead of parallel subagents. Custom agent definitions from `/Users/trey/Desktop/Apps/.claude/agents/` and `/Users/trey/Desktop/Apps/MyLife/.claude/agents/`:
- `plan-executor` -- Execute plan phases with testing and verification
- `test-writer` -- Write tests without modifying source code
- `docs-agent` -- Update documentation
- `reviewer` -- Read-only code review (uses Sonnet)

Agents working in different File Ownership Zones can run in parallel without conflicts. Agents sharing a zone must coordinate via the team task list.

## Parity

This standalone app mirrors the MyLife hub RSVP module behavior and surface areas.

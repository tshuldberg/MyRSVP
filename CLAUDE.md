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

## Parity

This standalone app mirrors the MyLife hub RSVP module behavior and surface areas.

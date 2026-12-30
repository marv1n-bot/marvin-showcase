# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A public showcase site for Marvin, the supervisor agent of a personal, self-hosted NanoClaw instance. Built by an autonomous agent (`mr-vibecoder[bot]`), deployed via docker-compose on the owner's own VPS (no Vercel), meant to be continued by Claude Code and/or opencode.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (also the type-check gate — no separate `tsc`/test script exists)
npm run lint      # eslint . (next/core-web-vitals + next/typescript configs)
```

There is no test suite. Treat `npm run build` as the correctness check after content or component changes, and `npm run lint` before committing.

## Architecture

Next.js 15 App Router, single route (`/`), no server-side data fetching — everything renders from one static content module.

- **`src/content/team.ts`** is the single source of truth for all content: status stats, pitch (`ValueProp[]`), team roster (`TeamMember[]`, with `tone`, optional `lead`, `isNarrator`, `tools`), `retiredNote`, routines grouped by cadence (`RoutineGroup[]`), architecture flow/points, connectors (`Connector[]`, with `monogram`), `adminTools`, the dated changelog (`ChangelogGroup[]`), and portfolio (`PortfolioItem[]`, with `tag`/`tone`). Each fact has one home — avoid repeating the same detail in two chapters. To add content: push into the relevant array; the page renders it automatically via `page.tsx`'s `.map()` calls.
- **`src/app/page.tsx`** composes the page top-to-bottom: `SiteNav` → `Hero` → `WhyMeSection` → `TeamRoster` → `RoutinesSection` → `ArchitectureSection` → `ConnectorsSection` → `ChangelogSection` → `PortfolioGrid` → `CtaSection` → `SiteFooter`. All components are dumb renderers that take slices of `marvin` as props.
- **Design system**: flat, light "paper" infographic look — warm paper background (`--color-paper`), ink text (`--color-ink`), flat `bg-card` panels with 1px `border-line` hairlines and no shadows, a subtle `.grid-paper` grid, strong Archivo display type (`--font-display`) paired with JetBrains Mono for labels/eyebrows (`--font-mono`). Accent tones (`electric`, `flame`, `beam`, `jade`, `plum`, plus `ink`) live in the Tailwind v4 `@theme` block in `src/app/globals.css`; the tone→class map is in `src/components/tones.ts`, and every chapter carries a numbered `SectionHeader` (01–07) using its own tone. The hero keeps the robot photo (`public/hero-robot.jpg`, Pexels, attributed in `Hero.tsx` as "Photo by Pavel Danilyuk" — keep the credit if the image stays).
- **Path alias**: `@/*` → `src/*` (see `tsconfig.json`).

## Deploy

Docker-compose on the owner's VPS behind nginx proxy manager, same pattern as `xpeng-l03-showcase`. No CI/CD — deploys are manual (`docker compose build && up` on the VPS after a `git pull`). Do not run `vercel deploy` against this project.

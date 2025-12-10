<!-- .github/copilot-instructions.md: Guidance for AI coding agents working on this repo -->
# Copilot / AI Agent Instructions for this repository

This project is a Next.js (App Router) TypeScript application. The goal of this file is to give concise, actionable guidance to AI coding agents so they can be productive immediately.

- **Project roots**: the app code lives in `app/` (Next App Router). UI primitives and shared components are in `components/`. App-level providers and helpers are in `lib/`.
- **Key files**: `app/layout.tsx` (global layout), `lib/auth-context.tsx` and `lib/v0-context.tsx` (contexts), `components/theme-provider.tsx`, `components/ui/*` (design primitives), and `components/chat/*` (chat feature example).

Architecture & patterns
- This repo uses Next.js App Router semantics: server components by default. If a component needs client-side behavior, the file starts with `"use client"` at the top. Respect server/client boundaries when refactoring.
- UI primitives live in `components/ui/`. Reuse these primitives (e.g., `button.tsx`, `alert.tsx`, `avatar.tsx`) instead of introducing new variations.
- Icons are in `components/icons/` and are small React components — prefer them over external SVGs when possible.
- Global styling uses Tailwind; global styles in `styles/globals.css` and app-level config in `postcss.config.mjs` and `tailwind` dev dependencies.
- State: a mix of React Contexts (`lib/*`) and lightweight stores (e.g., `zustand`). Check `lib/*` and `components/chat/use-chat-state.ts` for examples.

Developer workflows (commands)
- Install dependencies (this repo includes `pnpm-lock.yaml` so use `pnpm`):
  - `pnpm install`
- Run dev server:
  - `pnpm dev`  (runs `next dev`)
- Build for production:
  - `pnpm build` (runs `next build`)
- Start production server:
  - `pnpm start` (runs `next start`)
- Linting:
  - `pnpm lint` (runs `eslint .`)

Project-specific conventions
- Prefer minimal, targeted edits. This codebase expects small, surgical changes rather than sweeping refactors.
- Follow existing component prop names and styling patterns. Look at `components/ui/*` for established patterns (class name merging, `cn`/`clsx` usage).
- Avoid changing public APIs of components unless the caller sites are updated in the same PR.
- When adding client-side interactivity in `app/` pages, add `"use client"` and keep server-derived props in parent server components.

Integration points & notable dependencies
- Next.js 15 + React 19 — expect server components and new Next APIs.
- TailwindCSS + PostCSS for styling.
- Radix UI primitives (`@radix-ui/*`) are used across `components/ui/*`.
- `zustand`, `zod`, `react-hook-form`, and `vaul` appear in `package.json` — check these when modifying state, validation, or auth code.
- Mock data files: `mock.json` and `job-portal-mock.json` exist for offline/testing data.

Files to inspect when making changes
- `app/layout.tsx` — top-level layout and providers
- `lib/auth-context.tsx` — auth flows and hooks
- `lib/v0-context.tsx` — versioned/context-specific utilities
- `components/theme-provider.tsx` — theme handling and `next-themes` usage
- `components/chat/*` — example of complex client/server interaction and state handling

Behavioral guidance for AI agents
- Keep edits minimal and focused to implement the requested feature/bugfix.
- Run the dev server locally after non-trivial changes and verify UI flows where possible.
- When you change a component signature, update every usage in the repo within the same change.
- Do not upgrade major framework versions (Next/React) inside a code change unless the task explicitly requires it.

What this file is not
- This is not a style guide. It documents only the discoverable, actionable patterns necessary to be productive.

If anything here is unclear or you want more examples (e.g., common component patterns or an example PR), tell me which area to expand and I'll update this file.

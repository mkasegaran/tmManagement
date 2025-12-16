# Copilot Instructions for TaskManager (Next.js)

## Project Overview
- **Framework:** Next.js (App Router, TypeScript)
- **Structure:** Modular, feature-based folders under `src/app/` (e.g., `boards`, `projects`, `skills`, `sprints`, `users`)
- **UI Components:** Centralized in `src/components/` and `src/app/components/`
- **Services:** API/data logic in `src/services/` (e.g., `boardService.ts`, `userService.ts`)
- **Types:** Shared TypeScript types in `src/types/`
- **Schemas:** Zod schemas in `src/schemas/`
- **i18n:** Language files in `src/i18n/` (English, Farsi)

## Key Conventions & Patterns
- **Pages:** Each feature has its own `layout.tsx`, `page.tsx`, and `api/route.ts` for routing and API endpoints.
- **Components:** Prefer colocating feature-specific components in `components/` subfolders within each feature.
- **UI Library:** Common UI primitives in `src/components/ui/` (e.g., `button.tsx`, `dialog.tsx`).
- **Hooks:** Custom hooks in `src/hooks/` (e.g., `useBoards.ts`, `useUsers.ts`).
- **Providers:** App-wide context in `src/providers/` (e.g., `ThemeProvider.tsx`, `LanguageProvider.tsx`).
- **Utilities:** Shared helpers in `src/utils/` (e.g., `date.ts`, `validation.ts`).

## Developer Workflows
- **Start Dev Server:** `pnpm dev` (preferred), or `npm run dev`
- **Build:** `pnpm build` or `npm run build`
- **Lint:** `pnpm lint` or `npm run lint` (uses ESLint config in `eslint.config.mjs`)
- **Type Check:** `tsc --noEmit`
- **Add Dependencies:** Use `pnpm add <package>`

## Integration & Data Flow
- **API Routes:** Use Next.js API routes in each feature's `api/route.ts` for backend logic.
- **Service Layer:** All data fetching/mutations go through `src/services/`.
- **State Management:** Prefer React context/providers for global state; use hooks for feature state.
- **i18n:** Use `src/i18n/` and `LanguageProvider` for translations.

## Examples
- To add a new feature (e.g., "tasks"), create a folder under `src/app/` with `layout.tsx`, `page.tsx`, `api/`, and `components/`.
- For a new UI primitive, add to `src/components/ui/` and export as needed.
- For new API logic, add a service in `src/services/` and call it from the relevant API route.

## References
- [src/app/boards/](../src/app/boards/) — Example of feature structure
- [src/components/ui/](../src/components/ui/) — UI primitives
- [src/services/](../src/services/) — Service layer
- [src/types/](../src/types/) — Shared types
- [src/i18n/](../src/i18n/) — Localization

---
**Keep instructions concise and up-to-date. Update this file if project structure or conventions change.**

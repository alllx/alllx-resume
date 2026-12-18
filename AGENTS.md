# Repository Guidelines

## Project Structure & Module Organization

Application code lives in `app/`. Route components are in `app/Routes/`, reusable page and UI components are grouped in directories such as `app/Home/`, `app/Experience/`, `app/Header/`, and `app/ContactForm/`. Shared route wiring and the document shell are in `app/routes.ts` and `app/root.tsx`; global styles are in `app/app.css`, and images belong in `app/images/`. Static files served as-is go in `public/`. Tests sit beside the component they cover as `*.test.tsx`.

## Build, Test, and Development Commands

- `npm install` installs the locked dependencies.
- `npm run dev` starts the local Vite/React Router server with hot reload.
- `npm run build` creates the production build (including the `/alllx-resume/` base path used for deployment).
- `npm run start` serves the built server output.
- `npm run test` runs Vitest interactively; `npm run test:run` runs once for CI or review.
- `npm run typecheck` generates React Router types and runs TypeScript checks.
- `npm run lint` runs Oxlint; `npm run lint:fix` applies its safe fixes.

## Coding Style & Naming Conventions

Use TypeScript and React function components. Follow the existing style: two-space indentation, single-quoted strings, semicolons, and trailing commas where appropriate. Use PascalCase for component files and exports (for example, `ContactForm.tsx`), camelCase for utilities and data (for example, `experienceData.ts`), and `.test.tsx` for component tests. Prefer the `~/` alias for imports from `app/`. Keep styling consistent with the existing Tailwind CSS utilities and shared CSS.

## Testing Guidelines

Vitest runs tests in `jsdom` and discovers `*.test.ts` and `*.test.tsx` files. Use React Testing Library to check rendered behavior and user interactions, following nearby tests. Add or update tests when changing a component’s visible behavior. Run `npm run test:run`, `npm run typecheck`, and `npm run lint` before submitting changes; no coverage threshold is configured.

## Commit & Pull Request Guidelines

Recent commits use short, imperative subjects such as `Add experience page`; use the same concise style and keep each commit focused. A pull request should explain the user-visible change, link any related issue, and include screenshots for visual changes. Note the checks you ran and call out any deployment or configuration impact.

## Configuration Notes

The Vite build uses `/alllx-resume/` as its deployment base path. Preserve that setting when changing asset or route URLs. Do not commit secrets or local environment files; keep dependency changes reflected in `package-lock.json`.

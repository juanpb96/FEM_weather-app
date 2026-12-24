# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Solution to the Frontend Mentor [weather app challenge](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49), built as a learning and portfolio project and deployed on Netlify. `docs/ROADMAP.md` holds the release plan, scope decisions and open questions: check it before proposing features or adding dependencies.

## Commands

Scripts are in `package.json`. What they do not tell you:

```bash
npx vitest run                                   # all tests, once (npm test stays in watch mode in a terminal)
npx vitest run src/__tests__/page.test.tsx       # one file
npx vitest run -t "Logo should be present"       # one test by name
```

The dev server serves the app at http://localhost:3000/FEM_weather-app, not at the root.

`npm run dev` needs a `.env.local` with `COUNTRY`, `CITY`, `LATITUDE` and `LONGITUDE`. They stand in for the geolocation headers that only exist on Netlify.

## Architecture

The weather for the visitor's location is resolved on the server, in this order:

1. `netlify/edge-functions/geolocation.ts` runs before the page on Netlify and writes the visitor's IP location into `geo-*` request headers.
2. `src/app/page.tsx`, an async Server Component, reads those headers and falls back to the `.env.local` variables.
3. `src/services/weather.ts` calls Open-Meteo (no API key) with the coordinates and the default parameters from `src/constants.ts`. The response is typed in `src/types.ts`.
4. The page passes plain values to the components as props. Components do not fetch data.

Things that are easy to break:

- **Base path:** the app is served under `/FEM_weather-app`. Next.js does not add it to `next/image` sources, metadata icons or CSS `url()`, so prefix those by hand, with `BASE_PATH` from `src/constants.ts` where possible. The value is also hardcoded in `next.config.ts`, the edge function's `config.path` and the Tailwind background image classes.
- **Duplicated header names:** `GEO_HEADERS` is defined in both `src/constants.ts` and `netlify/edge-functions/utils/constants.ts`. Keep them in sync.
- **Requested fields:** adding a weather value means updating both `WEATHER_API_DEFAULT_PARAMS` and `src/types.ts`, plus `src/__tests__/mockData.ts` for tests.

## Conventions

- Each component has its own folder in `src/components`, with an `index.ts` that re-exports it. Import with the `@/` alias.
- Design typography lives in `.text-preset-*` classes in `src/app/globals.css`. Tailwind 4 is configured there too, in `@theme`; there is no Tailwind config file.
- Tests render the async page with `render(await Page())`, mocking `next/headers` and `@/services/weather`.
- Every interactive element needs hover and focus states. This is a challenge requirement.

## Workflow

- Commits and PR titles follow `type(issue): Summary`, such as `feat(22): Today Overview card`. Branches follow `type/issue-short-name`, such as `feat/22-today-overview-card`. Leave the issue number out when there is none.
- PRs that touch the README use `Refs #30`, never `Closes #30`: that issue tracks the README across all releases.
- The `pr-reviewer` agent in `.claude/agents` reviews a PR or branch, only when the user asks for it.
- Code, commits, issues and docs are written in English.

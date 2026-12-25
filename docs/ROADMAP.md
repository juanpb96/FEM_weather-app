# Roadmap

Plan for taking the Weather App to its first official release, **v1.0.0**.
This document records what has been agreed so far. Each release lists its planned issues as a short draft. The real issues are created on GitHub only when that release is about to start, after being discussed and approved.

Legend for the issue tables: **Existing** = issue already on GitHub (rewritten when its release starts), **New** = issue still to be created.

## Goals

- **Learn and showcase**: broaden the stack towards Next.js and Vitest, and end up with a polished portfolio piece for potential employers.
- **Product**: an app users can trust to check the weather for their current location or any location they search for. It should feel pleasant on any device and use subtle interactions that improve the experience.
- **Process**: a development flow that guarantees what gets built is what was intended, and keeps broken or unreviewed work out of `main` (CI checks, protected branch, PR template, evidence for UI changes).
- **Scope**: cover every user story of the [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49).

## Versioning and releases

- Releases follow [SemVer](https://semver.org). Versions `0.x` mean "not stable yet"; `1.0.0` is the commitment that this is what was intended.
- Each release maps to a GitHub **milestone** with the same name and ends with a tag and a GitHub Release (notes generated from conventional commits).
- Every release is deployable and delivers something a user can see.
- Pull requests that touch the README use `Refs #<issue>` for the living README issue, never `Closes`.

## Releases

| Release | Goal | Status |
|---|---|---|
| **v0.2.0 · Foundations** | Development flow in place: PR template, CI quality gates, clean base code and a living README. | In progress |
| **v0.3.0 · Weather for my location** | Real data end to end for the IP-based location: current conditions, daily and hourly forecast, loading and error states. | Planned |
| **v0.4.0 · Any location** | Search, precise browser location, reverse geocoding and Privacy page. | Planned |
| **v0.5.0 · Preferences** | Units selector (metric/imperial and per-unit) with persisted preferences. | Planned |
| **v0.6.0 · Polish** | Subtle motion, accessibility audit, responsive audit and performance pass. | Planned |
| **v1.0.0** | OG metadata, final README (screenshots, links, author) and release checklist. | Planned |

Notes:
- Everything built before v0.2.0 (page structure, metadata, IP geolocation, Open-Meteo data, Today Overview card, Netlify deploy, merge-check workflow) is the starting baseline and is not tied to a milestone.
- The existing open issues were assigned to the release where they fit best: #10 to v0.2.0, #23 and #24 to v0.3.0, #16 and #17 to v0.4.0, #20 to v0.5.0. #4 (dependencies) and #12 (OG metadata) wait for v0.6.0 and v1.0.0 respectively, and will be rewritten when their release starts.

## Planned issues per release

### v0.2.0 · Foundations

| Category | Issue | Core idea |
|---|---|---|
| Existing | #10 PR template | A short description and the issue it closes, then Changes, with Evidence and "What I learned" only when they apply. The `pr-reviewer` agent checks the done criteria on request, instead of a manual checklist. |
| Existing | #28 Clean up home page and handle API failures | Remove debugging leftovers, check `response.ok`, minimal fallback instead of a 500, fix `Daily.time` typing. |
| Existing | #29 Harden CI quality gates | `merge-check` already runs test, lint and build. Make it deterministic and protect `main` (PR and status check required). |
| Existing | #30 Project README (living document) | Adapted Frontend Mentor template, filled progressively every release. Includes `.env.example` and run-locally instructions. |

### v0.3.0 · Weather for my location

| Category | Issue | Core idea |
|---|---|---|
| Existing | #23 Current condition cards | Add empty/error criteria and component tests. |
| Existing | #24 Daily forecast | Day formatting and tests (typing fix lands in v0.2.0). |
| New | Hourly forecast + day selector | 24 cards with real data, accessible day selector (Radix is installed here) and tests. |
| New | Loading and error states | Loading fallback, API error handling and a clear message when the API fails. |
| New | Bento layout | Assemble the cards into the responsive layout from the design (mobile, tablet, desktop). |
| New | Weather fetch caching | Define `revalidate`/caching so Open-Meteo is not queried on every visit. |

### v0.4.0 · Any location

| Category | Issue | Core idea |
|---|---|---|
| New | Search a location (geocoding) | Search bar using Open-Meteo geocoding and a results list (SWR is installed here). |
| New | Search empty and error states | "No results", network errors and combobox accessibility. |
| Existing | #17 Reverse geocoding | To be split: (a) city and country from lat/lon with Nominatim, (b) refreshing weather for the chosen location. |
| New | Refetch weather for a chosen location | Selected location (search or precise) updates the weather. Where it lives (URL, cookie, client state) is an open decision. |
| New | Precise location button | Enable the hidden button in `TodayOverview`, with denied-permission handling. |
| Existing | #16 Privacy page | Explain IP, geolocation and cookie usage. Link it from the home page. |

### v0.5.0 · Preferences

| Category | Issue | Core idea |
|---|---|---|
| New | Units selector | Dropdown (Radix) with the metric/imperial toggle and per-unit choices (temperature, wind speed, precipitation). |
| Existing | #20 API params from preferences | Temperature, wind and precipitation parameters according to the preference. |
| New | Persist preferences | Cookie or `localStorage`, evaluating the SSR flicker trade-off. |

### v0.6.0 · Polish

| Category | Issue | Core idea |
|---|---|---|
| Existing | #4 Dependencies | Reduced to installing Motion (Radix and SWR arrive earlier). |
| New | Subtle motion | Entry, hover and data-change transitions, respecting `prefers-reduced-motion`. |
| New | Accessibility audit | Keyboard, focus, screen reader, contrast and hover/focus states. |
| New | Responsive audit | Check mobile, tablet and desktop. |
| New | Performance pass | Lighthouse, images and fonts. |

### v1.0.0

| Category | Issue | Core idea |
|---|---|---|
| Existing | #12 OG metadata | OG tags with an image based on the finished app. |
| Existing | #30 Project README (living document) | Final pass: screenshots/GIF, live site and repository links, author. Assigned to this milestone once it exists. |
| New | Release v1.0.0 | Final checklist, release notes and tag. |

## Cross-cutting decisions

- **Living README**: a single issue tracks the README across releases. Each release fills in the sections it can (stack, learnings, AI collaboration); v1.0.0 only adds screenshots, links and author details.
- **Hover and focus states** are required for every interactive element (challenge requirement), so they are checked in every PR that touches the UI, not only in the polish release.
- **Dependencies** (Radix, SWR, Motion) are installed in the issue that first needs them, not up front.

## Open decisions

To be discussed when the relevant release starts:

- **Units timing**: build the weather UI in metric and add units in v0.5.0 (the cards will need to be touched twice), or move units before v0.3.0.
- **Units scope**: besides the metric/imperial toggle, the challenge allows switching temperature (°C/°F), wind speed (km/h, mph) and precipitation (mm, in) individually.
- **Where the chosen location lives**: URL, cookie or client state (affects server rendering and shareable links).
- **Where preferences are persisted**: cookie or `localStorage`, and the SSR flicker trade-off.
- **Reverse geocoding**: how to split issue #17 (reverse geocoding vs. refreshing weather data) and whether cookies are needed.
- **Release automation**: manual GitHub Releases with generated notes, or an automated tool such as release-please.

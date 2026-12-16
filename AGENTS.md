# Jargon Vote — Agent Notes

## Layout

| Concept | File(s) |
|---|---|
| Data schema | `db/schema.ts` |
| Migrations | `db/migrations/` |
| Seed (fake data) | `db/seed.ts` |
| Pure modules (validation, scoring) | `src/validation.ts`, `src/voting.ts` |
| Pages and loaders | `pages/*.tsx`, `pages/*.server.ts` |
| Identity and access | `src/identity.ts`, `src/guard.ts`, `middleware/01.viewer.ts` |
| Environment config | `env.ts` |

## Rules

- Each user can vote once per entry (tracked in the `votes` table).
- Vote type is either 'up' or 'down'; changing a vote requires removing the old one first (future feature).
- All vote counts are stored in the `jargon` table and updated atomically when a vote is recorded.
- Jargon phrases must be unique.
- The app trusts Cloudflare Access headers for user identity (`createdBy`, `userEmail` in votes).

## Checks

- `npm run test` - Runs unit tests for `validation.ts` and `voting.ts`.
- `npm run typecheck` - Checks TypeScript types.
- `npm run build` - Builds for production.
- `just check` - Runs all three checks.
- `void db migrate && void db seed` - Applies migrations and loads sample data locally.
- `npm run dev` - Starts the development server; test at `http://localhost:5173`.

## Void Platform

[Link to Void docs](../../../ddt-agent-skills-library/skills/void-app/) in the skill.

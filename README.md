# goi

A Japanese vocabulary API. It returns words with kana, kanji, romaji, and definitions, and it will support filtering by JLPT level and category.

Built to power [kaerutype.com](https://kaerutype.com), a Japanese typing game.

> **Status:** early development (v0.1.0 in progress)

## Planned features

- Words with kana, kanji, romaji, and definitions
- Kana grouped with its kanji (per-segment readings)
- Filter by JLPT level and category
- Random words, with a count, a seed, and an exclude list
- Interactive API docs (OpenAPI)

## Tech stack

- Node.js and TypeScript
- Fastify
- Vitest
- Prettier
- pnpm

Postgres and Drizzle will be added with the database setup.

## Getting started

Requires a current LTS version of Node.js and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

The server starts on port 3000 (set `PORT` to change it). Check that it's running:

```bash
curl http://localhost:3000/health
# {"status":"ok"}
```

## Scripts

| Script              | What it does                            |
| ------------------- | --------------------------------------- |
| `pnpm dev`          | Start the server with auto-reload       |
| `pnpm build`        | Compile TypeScript to `dist/`           |
| `pnpm start`        | Run the compiled server                 |
| `pnpm test`         | Run tests once                          |
| `pnpm test:watch`   | Run tests in watch mode                 |
| `pnpm typecheck`    | Type-check without emitting files       |
| `pnpm format`       | Format the code with Prettier           |
| `pnpm format:check` | Check formatting without changing files |
| `pnpm check`        | Run typecheck, format check, and tests  |

## Data and licensing

The vocabulary data sources have not been chosen yet. Once they are, their licenses and required attribution will be documented in DATA_LICENSES.md before any data is added to this repository.

The code license has not been chosen yet.

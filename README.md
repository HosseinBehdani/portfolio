# Portfolio

The same bilingual (FA/EN) portfolio, built three times: Angular, React, and Next.js.

Live: https://portfolio-one-teal-25.vercel.app

| App     | Path        | Folder         |
| ------- | ----------- | -------------- |
| Angular | `/angular/` | `apps/angular` |
| React   | `/react/`   | `apps/react`   |
| Next.js | `/next/`    | `apps/next`    |

Angular is the primary version: `/` redirects to it, and the other two set it as canonical.

## Structure

A pnpm monorepo. All apps share the packages in `shared/`: data, translations, types, utils, design system, and assets.

## Getting started

Requires Node.js 22 and pnpm 10.

```bash
pnpm install
pnpm sync:assets   # copy shared assets into each app
```

## Development

| Command      | App     | URL                            |
| ------------ | ------- | ------------------------------ |
| `pnpm ng`    | Angular | http://localhost:4200/angular/ |
| `pnpm react` | React   | http://localhost:5173/react/   |
| `pnpm next`  | Next.js | http://localhost:3000/next/    |

## Quality checks

```bash
pnpm typecheck
pnpm test
```

GitHub Actions runs both, plus a production build, on every push to `main` and on pull requests.

## Production

```bash
pnpm build:production   # build all three apps into dist/deploy
pnpm preview:local      # http://localhost:5000
```

Vercel uses the same build command (see `vercel.json`).

## Lighthouse (Angular)

Run `pnpm preview:local` in one terminal, then `pnpm lighthouse` in another. Reports are written to `apps/angular/` and are ignored by Git.

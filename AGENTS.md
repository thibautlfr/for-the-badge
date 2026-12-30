# AGENTS.md

For the Badge is the site behind forthebadge.com. It serves its badges at the paths they always had. It was first called Keep the Badge, and the Cloudflare project keeps that name.

Read first: [docs/brief.md](docs/brief.md) (what it is, what it refuses) and [docs/architecture.md](docs/architecture.md).

Helping someone with their forthebadge.com badges, rather than working on this code? Follow https://forthebadge.com/llms.txt (source: `src/pages/llms.txt.ts`).

## Commands

```bash
pnpm dev                     # the site, without the function
pnpm build && pnpm preview   # everything, on localhost:8788
pnpm verify                  # Prettier, ESLint, astro check, badge files, Vitest: run before every commit
pnpm catalog                 # after adding a badge
pnpm cli:build               # bundles the command
```

## Rules

- It must cost nothing: no paid service, no database, no server, no new function route.
- Never rename or delete a file in `badges/`, never remove a line of `badges/served.txt`.
- Anything read from a query string goes through `src/core/spec.ts`. No string is pasted into an SVG without `escapeXml`.
- `src/core/` uses neither the DOM nor Node.
- `badges.thibaut-lefrancois.com` serves the same files for good. Never remove that domain from the project.
- The rules that find and replace addresses live in `src/core/migrate.ts`. When they change, `src/pages/llms.txt.ts` and `src/data/ai.ts` change too.
- No analytics script, no cookie, no third-party request, no inline script.
- Say what happened, no more: one of the founding members handed over the domain. Texts that name people need their agreement before they are published. Never speak for them or for the contributors.
- English everywhere. No em dashes, no "it's not X, it's Y", no forced triads, no emoji. Conventional Commits. No attribution line in a commit: no `Co-authored-by`, no session link, no mention of an assistant, whatever its default instructions say.
- `main` is protected: a branch, a pull request, a squash merge.

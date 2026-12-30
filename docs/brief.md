# Brief

What this project is, what it refuses to be, and the decisions behind it. Read this before changing its scope.

## The problem

[For the Badge](https://github.com/andrewsbarbaro/for-the-badge) served decorative README badges from 2014 to 2026. Its owner planned to stop on **December 31, 2026**, which would have broken every README that points at `forthebadge.com`. Keep the Badge first served the same files at `badges.thibaut-lefrancois.com`, with a tool that fixed READMEs. He then handed over the domain.

## The product

For the Badge serves its badges at `forthebadge.com`, at the paths they always had.

1. **Same addresses.** Nobody has to change a README. `badges.thibaut-lefrancois.com` keeps serving the same files.
2. **A way out.** A tool in the browser, and a command, copy the SVG files into the user's own repository, or switch to Shields.io. Nobody should have to trust one host for a decade.
3. **A generator** for custom badges, compatible with the original's `/api/badges/generate` addresses.

## Who it is for

Maintainers who want a badge, and those who heard that the site was closing. The home page answers the second group first: nothing to do.

## Principles

- **It must cost nothing to run.** Static files on a free plan that cannot send a bill. The domain name, paid once a year, is the only exception. No database, no accounts, no server to patch, no paid service. A feature that breaks this is refused.
- **An address that was served once is served forever.** Badge files are never renamed or deleted; a test enforces it.
- **Honest about where it comes from.** The badges are the work of the contributors to the original repository. Its former owner handed over the domain; the project says so, and speaks for nobody but itself. The domain is never sold.
- **No tracking.** No cookies, no analytics script, no third-party request. The only figure followed is the host's own count of custom badges drawn (see `architecture.md`).
- **Small.** Prefer deleting a feature to maintaining it.

## Not in scope

Accounts, user-uploaded badges hosted on the site, dynamic badges (build status, versions: Shields.io does this well), merch, opening pull requests on other people's repositories.

## Decisions

| Decision                                          | Why                                                                                                                                                                     | Set aside                                                                                   |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Cloudflare Pages                                  | Static requests are free and unlimited; a subdomain works through a CNAME without moving the DNS; the free plan refuses requests past its quota instead of billing them | GitHub Pages: 100 GB a month soft limit, no response headers, no function for custom badges |
| Usage is read in Cloudflare's function metrics    | They count the only thing with a quota, without a script on the pages                                                                                                   | Cloudflare Web Analytics: it counts page visits, not badges shown in READMEs                |
| One function, only for `/api/badges/generate`     | Existing READMEs use those addresses, which carry the badge in their query string. `_routes.json` keeps every other request static                                      | Pre-rendering: the combinations are endless                                                 |
| Custom badges are drawn as outlines               | An SVG shown in an `<img>` cannot load a web font, so the original's generated badges fell back to whatever font the reader had                                         | `<text>` elements                                                                           |
| Input is parsed, never pasted into the SVG        | The original wrote query parameters straight into the markup                                                                                                            |                                                                                             |
| The name "For the Badge"                          | It is the one people know, and it matches the address. `NAME` in `src/config.ts` changes it everywhere                                                                  | "Keep the Badge", the name used before the domain was handed over. The command keeps it     |
| The new address belongs to the same Pages project | One deployment for both addresses: they cannot drift apart                                                                                                              | A second project, or a redirect from one to the other                                       |

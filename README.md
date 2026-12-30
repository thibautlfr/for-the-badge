# For the Badge

![for the badge](https://forthebadge.com/api/badges/generate?primaryLabel=for+the&primaryBGColor=e36d25&secondaryLabel=badge&secondaryBGColor=c9541d)
![built with love](https://forthebadge.com/images/badges/built-with-love.svg)

The site behind [forthebadge.com](https://forthebadge.com): 145 README badges, and a generator to make your own.

**[All the badges](https://forthebadge.com/#badges)** · [Make your own](https://forthebadge.com/generator/) · [Copy them into a project](https://forthebadge.com/#fix)

## Your badges keep working

`forthebadge.com` was due to close on December 31, 2026. Andrew Fernandes Sbarbaro, one of its founding members, handed over the domain instead, and this project now answers at the same addresses. **A README that uses these badges needs no change.** If you had moved yours to `badges.thibaut-lefrancois.com`, leave it: both addresses serve the same files, and both stay.

| Address                                           | Answer                                                           |
| ------------------------------------------------- | ---------------------------------------------------------------- |
| `/images/badges/<name>.svg`, `/badges/<name>.svg` | the badge                                                        |
| `/images/badges/<name>.png` (broken for years)    | the `.svg`                                                       |
| `/images/featured/<name>.svg` (was broken)        | the badge                                                        |
| `/api/badges/generate?…` (custom badges)          | the badge, without text decoration, font style and font variants |

## Copy the badges into a project

To depend on no site at all, keep the images in your repository. The [tool on the site](https://forthebadge.com/#fix) does it from a pasted README or the name of a public repository. An AI assistant can do it too:

```text
Copy the forthebadge.com badges of this repository into it, following https://forthebadge.com/llms.txt. Change nothing else, and show me the diff before you commit.
```

## Limits

Free and open source, and meant to stay that way.

- **The 145 badges**: plain files, no limit.
- **Custom badges**: drawn on request, 100,000 a day for everyone together, which is what the free hosting plan allows. Past that they stop showing until midnight UTC, and nobody gets a bill.
- **No guarantee of service**: one person keeps this online. To depend on nobody, keep the SVG files in your own repository; the tool prepares them.

## How it works

A static site on Cloudflare's free plan, which cannot send a bill. The domain name is the only expense. One small function draws custom badges; everything else is a file. See [`docs/architecture.md`](docs/architecture.md) and [`docs/brief.md`](docs/brief.md).

```bash
pnpm install
pnpm dev      # the site, without the custom badge function
pnpm build && pnpm preview   # everything, as in production
pnpm verify   # what CI runs
```

## Contribute

A bug, a badge that does not show, a new badge: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits and licence

The badges are the work of the contributors to the [original repository](https://github.com/andrewsbarbaro/for-the-badge), under the MIT licence ([`badges/LICENSE`](badges/LICENSE)). The code here is MIT too. Letters of custom badges come from Roboto and Montserrat (SIL Open Font License), icons from [Simple Icons](https://simpleicons.org) (CC0).

Made by [Thibaut Lefrançois](https://thibaut-lefrancois.com).

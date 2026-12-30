# keep-the-badge

Copies the `forthebadge.com` badges of a repository into the repository, so that its READMEs depend on no site.

There is no need to run it for the badges to show: [forthebadge.com](https://forthebadge.com) keeps serving them.

It is not published on npm: run it from this repository.

```bash
git clone https://github.com/thibautlfr/keep-the-badge.git
cd keep-the-badge
pnpm install && pnpm cli:build

node cli/dist/index.js ../my-project            # the badges, copied into .github/badges
node cli/dist/index.js ../my-project --to img   # another folder
node cli/dist/index.js ../my-project --shields  # the closest Shields.io badges instead
node cli/dist/index.js ../my-project --dry-run  # only say what would change
```

It reads the Markdown, HTML, reStructuredText and AsciiDoc files under the folder you name (the current one by default), skips `node_modules` and hidden folders other than `.github`, and changes nothing but the addresses of the images. No dependencies. The network is used only to download the badges.

MIT. The badges are the work of the contributors to the [original repository](https://github.com/andrewsbarbaro/for-the-badge).

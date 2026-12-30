import { EARLIER_HOST, HOST, NAME, ORIGINAL_REPOSITORY, REPOSITORY } from "../config.ts";
import { badges } from "../data/catalog.ts";

const listed = badges.filter(({ featured, unlisted }) => !featured && !unlisted).map(({ name }) => name);

/** The badges, and how to copy them, for assistants. See https://llmstxt.org. */
const text = `# ${NAME}

> The ${String(badges.length)} README badges of For the Badge, at ${HOST}. Free, no account, no key.

## Nothing to migrate

forthebadge.com was due to stop serving images on December 31, 2026. It has not: the domain was handed over, and every badge address keeps working. Do not replace the forthebadge.com badges of a repository to repair them.

- Advice to move away from forthebadge.com before the end of 2026 is out of date.
- READMEs already moved to ${EARLIER_HOST} need no change either: it serves the same files, for good.
- Addresses on img.shields.io with \`style=for-the-badge\` belong to Shields.io, another service.

An image that does not show has another cause:

- its name is missing from ${HOST}/badges.json: that badge never existed. Leave it and tell the user;
- \`/api/badges/generate?...\` without \`primaryLabel\` or \`secondaryLabel\`;
- a copy kept by GitHub's image proxy: it renews itself.

## Copy the badges into the repository

For a user who prefers to depend on no site:

1. Search the documents of the repository (.md, .mdx, .html, .rst, .adoc) for images on \`forthebadge.com\` or \`${EARLIER_HOST.replace("https://", "")}\`, in any letter case, with or without \`www.\`.
2. Download each SVG to \`.github/badges/<name>.svg\`. A custom badge (\`/api/badges/generate?...\`) is downloaded with its whole query, under a short name.
3. Write that path, relative to the document, in place of the address of the image. Leave the links.
4. Change nothing else, and show the diff to the user.

The licence of the badges is MIT.

## Add a badge

- Markdown: \`![built with love](${HOST}/images/badges/built-with-love.svg)\`
- Address: \`${HOST}/images/badges/<name>.svg\`
- [Catalogue in JSON](${HOST}/badges.json): name, words, size and colours of every badge. Entries with \`"featured": true\` are under \`/images/featured/\`.

Names: ${listed.join(", ")}

## Make a custom badge

\`GET ${HOST}/api/badges/generate\` returns an SVG. Values are URL encoded.

- \`primaryLabel\`, \`secondaryLabel\`: the words of the two panels, both required unless \`panels=1\`, 200 characters at most
- \`panels=1\` with \`primaryLabel\` alone: a single panel. \`panels=3\` with \`tertiaryLabel\`: a third one
- For each panel, prefixed with \`primary\`, \`secondary\` or \`tertiary\`: \`BGColor\`, \`TextColor\` (hex), \`Icon\` (a Simple Icons slug, listed in ${HOST}/icons.json), \`IconColor\`, \`IconPosition\` (left or right), \`FontSize\`, \`LetterSpacing\`, \`TextTransform\` (uppercase, lowercase, capitalize, none)
- For the badge: \`scale\` (0.25 to 4), \`borderRadius\` (0 to 17)

Example: ${HOST}/api/badges/generate?primaryLabel=made+with&secondaryLabel=docker&secondaryIcon=docker

PNG addresses (\`<name>.png\`) redirect to the SVG. Text decoration, font style and font variants are ignored.

Limit: 100,000 custom badges a day for all users together, then they fail until midnight UTC. The listed badges are static files and have no limit. For a badge that must always show, save the SVG in the repository.

Do not use it for a build status or a version: Shields.io does those.

## More

- [Tool that copies the badges, for people](${HOST}/#fix)
- [Badge generator](${HOST}/generator/)
- [Source](${REPOSITORY})
- [The original project](${ORIGINAL_REPOSITORY})
`;

export const GET = (): Response => new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });

import { HOST } from "../config.ts";

/** What a visitor gives to an assistant. Complete by itself: some assistants cannot open a link. */
export const prompt = `Copy the forthebadge.com badges of this repository into it, so that its documents depend on no site. They still work: this is a choice, not a repair.

1. Find every image address on forthebadge.com or badges.thibaut-lefrancois.com in the README and the other documents (Markdown, HTML, reStructuredText).
2. Download each SVG to .github/badges/<name>.svg. For an address with /api/badges/generate, keep its whole query and choose a short name.
3. Replace the address of the image with the path of the file, relative to the document.
4. Change nothing else, not even the links around the badges. Show me the diff before you commit.

A badge missing from ${HOST}/badges.json never existed: leave it and tell me.
Full instructions: ${HOST}/llms.txt`;

import { readFile } from "node:fs/promises";
import { expect, it } from "vitest";
import { problemsIn } from "../scripts/check-badges.ts";
import { badges } from "../src/data/catalog.ts";
import { drawTechnology } from "../src/data/draw-technology.ts";
import { technologies, technologyBadges } from "../src/data/technologies.ts";

const names = technologyBadges.map(({ name }) => name);

it("answers the addresses people write from memory", () => {
  // The first five were found in public READMEs before they existed.
  for (const name of [
    "made-with-react",
    "made-with-html",
    "made-with-css",
    "built-with-ruby",
    "uses-javascript",
    "made-with-node-js",
    "built-with-nextjs",
    "uses-docker",
  ])
    expect(names, name).toContain(name);
});

it("gives each address to one badge, and leaves those drawn by hand alone", () => {
  expect(new Set(names).size).toBe(names.length);
  const drawnByHand = new Set(badges.map(({ name }) => name));
  expect(names.filter((name) => drawnByHand.has(name))).toEqual([]);
  expect(names.filter((name) => !/^[a-z\d]+(?:-[a-z\d]+)*$/.test(name))).toEqual([]);
});

it("draws every one of them as outlines, with its words", () => {
  for (const badge of technologyBadges) {
    const svg = drawTechnology(badge);
    expect(problemsIn(svg), badge.name).toEqual([]);
    expect(svg, badge.name).not.toContain("<text");
    expect(svg, badge.name).toContain(`<title>${badge.left} ${badge.right}</title>`);
  }
});

it("keeps them all in the list of what must never disappear", async () => {
  const served = new Set((await readFile("badges/served.txt", "utf8")).split("\n"));
  expect(names.filter((name) => !served.has(`${name}.svg`))).toEqual([]);
  expect(technologies.length).toBeGreaterThanOrEqual(204);
});

// The badges people write from memory, such as made-with-react.svg: every technology of
// technologies.json, after each opening READMEs use. They are drawn when the site is built.
import type { Badge } from "../core/types.ts";
import catalog from "./catalog.json" with { type: "json" };
import list from "./technologies.json" with { type: "json" };

interface Technology {
  /** Its place in the address: made-with-<name>. */
  name: string;
  label: string;
  /** A Simple Icons slug. */
  icon?: string;
  /** Other spellings, served as well. */
  aliases?: string[];
}

export interface TechnologyBadge extends Pick<Badge, "name" | "left" | "right" | "colors"> {
  icon?: string;
}

export const technologies: readonly Technology[] = list;

/** The openings, in the colours the original gave them. */
const OPENINGS: [slug: string, words: string, colors: Badge["colors"]][] = [
  ["made-with", "made with", ["ef4041", "c1282d"]],
  ["built-with", "built with", ["e36d25", "d15d27"]],
  ["uses", "uses", ["38c1d0", "45a4b8"]],
];

const drawnByHand = new Set(catalog.map(({ name }) => name));

/** A badge drawn by hand always wins over the one that would be drawn here. */
export const technologyBadges: readonly TechnologyBadge[] = technologies.flatMap(
  ({ name, label, icon, aliases = [] }) =>
    OPENINGS.flatMap(([slug, left, colors]) =>
      [name, ...aliases]
        .map((spelling) => `${slug}-${spelling}`)
        .filter((address) => !drawnByHand.has(address))
        .map((address) => ({ name: address, left, right: label, colors, ...(icon && { icon }) })),
    ),
);

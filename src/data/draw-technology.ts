import { renderBadge, type Glyphs, type Icons } from "../core/render.ts";
import { parseSpec } from "../core/spec.ts";
import glyphs from "./glyphs.json";
import { icons, retiredIcons } from "./icons.ts";
import type { TechnologyBadge } from "./technologies.ts";

const outlines: Icons = Object.fromEntries([...icons, ...retiredIcons].map(({ slug, path }) => [slug, path]));

/** The same drawing as the custom badge with these words. */
export function drawTechnology({ name, left, right, colors, icon }: TechnologyBadge): string {
  if (icon && !Object.hasOwn(outlines, icon)) throw new Error(`${name}: there is no icon called ${icon}`);
  const spec = parseSpec(
    new URLSearchParams({
      primaryLabel: left,
      primaryBGColor: colors[0],
      secondaryLabel: right,
      secondaryBGColor: colors[1],
      ...(icon && { secondaryIcon: icon, secondaryIconPosition: "right" }),
    }),
  );
  if (typeof spec === "string") throw new Error(`${name}: ${spec}`);
  return renderBadge(spec, glyphs as unknown as Glyphs, outlines);
}

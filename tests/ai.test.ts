import { expect, it } from "vitest";
import { EARLIER_HOST, HOST } from "../src/config.ts";
import { prompt } from "../src/data/ai.ts";
import { GET } from "../src/pages/llms.txt.ts";

it("tells assistants that nothing has to move", async () => {
  const text = await GET().text();
  expect(text).toContain("## Nothing to migrate");
  expect(text).toContain(EARLIER_HOST);
  expect(text).toContain("made-with-python");
  expect(text).not.toContain("built-by-crips");
  expect(prompt).toContain(`${HOST}/llms.txt`);
});

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import articles from "./articles.json" with { type: "json" };
import programs from "./programs.json" with { type: "json" };
import search from "./search-index.json" with { type: "json" };

test("catalog and search entries resolve to local pages and images", () => {
  const routes = readFileSync(new URL("./routes.ts", import.meta.url), "utf8");
  const entries = [
    ...articles,
    ...search,
    ...Object.entries(programs).map(([href, item]) => ({ href, image: item.image.src })),
  ];

  for (const { href, image } of entries) {
    assert.match(href, /^\/(?:[\w-]+\/)*$/);
    const page = href.slice(1, -1);
    assert.ok(routes.includes(`  ${JSON.stringify(page)}: {`) || routes.includes(`  ${page}: {`), href);
    if (image) {
      assert.ok(image.startsWith("/media/"), image);
      assert.ok(existsSync(new URL("../../public" + image, import.meta.url)), image);
    }
  }
});

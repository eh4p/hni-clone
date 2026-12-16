import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import archives from "./archives.json" with { type: "json" };
import members from "./members.json" with { type: "json" };
import services from "./service/pages.json" with { type: "json" };
import signature from "./signature/pages.json" with { type: "json" };
import training from "./training/pages.json" with { type: "json" };
import articles from "./articles.json" with { type: "json" };
import programs from "./programs.json" with { type: "json" };
import search from "./search-index.json" with { type: "json" };

const routes = readFileSync(new URL("./routes.ts", import.meta.url), "utf8");

test("catalog and search entries resolve to local pages and images", () => {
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

test("responsive images include the original and use local files", () => {
  const sizes: Record<string, string> = JSON.parse(
    readFileSync(new URL("./image-sizes.json", import.meta.url), "utf8"),
  );
  assert.ok(sizes["/media/2026/09/17867.jpg"].includes(" 400w"));
  for (const [original, srcSet] of Object.entries(sizes)) {
    const variants = srcSet.split(", ").map((entry) => entry.replace(/ \d+w$/, ""));
    assert.ok(variants.includes(original), original);
    for (const image of variants) {
      assert.ok(image.startsWith("/media/"), image);
      assert.ok(existsSync(new URL("../../public" + image, import.meta.url)), image);
    }
  }
});

test("shared page loaders cover exactly the registered routes", () => {
  const pages = { ...training.pages, ...signature, ...services };
  for (const [loader, data] of [
    ["loadProgram", pages],
    ["loadArchive", archives],
  ] as const) {
    const paths = routes.split(/^  (?=["\w])/m).flatMap((entry) => {
      if (!entry.includes(`load: ${loader},`)) return [];
      return [entry.split(": {")[0].replaceAll('"', "")];
    });
    assert.deepEqual(paths.sort(), Object.keys(data).sort());
  }
});

test("related programs, archive cards and pagination have matching content", () => {
  const pages: Record<string, { article: string; related?: { links: string[] }[] }> = {
    ...training.pages,
    ...signature,
    ...services,
  };
  const catalog: Record<string, { title: string; summary?: { title: string } }> = programs;
  for (const page of Object.values(pages)) {
    for (const group of page.related ?? []) {
      for (const href of group.links) assert.ok(catalog[href]?.summary, href);
    }
  }

  const listings: Record<string, { type: string; links?: string[]; total?: number }> = archives;
  for (const [path, listing] of Object.entries(listings)) {
    if (listing.type === "posts") continue;
    assert.ok(listing.links?.length, path);
    for (const href of listing.links ?? []) {
      const member = listing.type === "members";
      assert.ok(Object.hasOwn(member ? members : programs, member ? href.replace(/^\/ar\//, "/") : href), href);
    }
    const [base] = path.split("/page/");
    for (let i = 1; i <= (listing.total ?? 1); i++) {
      const key = i === 1 ? base : `${base}/page/${i}`;
      assert.ok(Object.hasOwn(listings, key), key);
    }
  }
});

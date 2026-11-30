import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { parse } from "yaml";
import {
  categories,
  filterSnippets,
  insertionText,
  snippetMarkdown,
  snippets,
} from "../src/snippets";

test("all upstream triggers are ported exactly once", () => {
  const upstream = parse(readFileSync("upstream/package.yml", "utf8"));
  const triggers = snippets.map((snippet) => snippet.trigger);
  assert.equal(snippets.length, 197);
  assert.equal(new Set(triggers).size, triggers.length);
  assert.deepEqual(
    triggers,
    upstream.matches.map((match: { trigger: string }) => match.trigger),
  );
  assert.equal(categories.length, 17);
  for (const snippet of snippets) {
    assert.ok(snippet.title && snippet.template && snippet.category);
    assert.match(snippet.trigger, /^;[^;]+;$/);
  }
});

test("source expansions are preserved except documented corrections", () => {
  const upstream = parse(readFileSync("upstream/package.yml", "utf8"));
  const corrected = new Set([
    ";regex;",
    ";berm;",
    ";rberm;",
    ";rot;",
    ";ranb;",
  ]);
  for (const match of upstream.matches) {
    const snippet = snippets.find((item) => item.trigger === match.trigger)!;
    if (!corrected.has(match.trigger))
      assert.equal(snippet.template, match.replace);
  }
  assert.equal(
    filterSnippets(";berm;")[0].template,
    "TABLESAMPLE BERNOULLI ($|$)",
  );
  assert.equal(
    filterSnippets(";regex;")[0].template,
    "REGEXP_REPLACE($|$, , , )",
  );
  assert.equal(filterSnippets(";rot;")[0].template, "REVOKE $|$\n\tON\n\tFROM");
  assert.equal(filterSnippets(";ranb;")[0].template, "RANGE BETWEEN $|$ AND");
});

test("search supports mnemonics, SQL, category, multiple terms and no results", () => {
  assert.equal(filterSnippets(" ;sf; ")[0].trigger, ";sf;");
  assert.ok(
    filterSnippets("left JOIN").some((snippet) => snippet.trigger === ";lj;"),
  );
  assert.ok(
    filterSnippets("window rank").some(
      (snippet) => snippet.trigger === ";rank;",
    ),
  );
  assert.ok(filterSnippets("", "Aggregates").length > 0);
  assert.ok(
    filterSnippets("", "Aggregates").every(
      (snippet) => snippet.category === "Aggregates",
    ),
  );
  assert.deepEqual(filterSnippets(";sf;", "Aggregates"), []);
  assert.deepEqual(filterSnippets("nonexistent-keyword"), []);
  assert.equal(filterSnippets("").length, snippets.length);
});

test("insertion strips markers without changing whitespace or SQL dollar quotes", () => {
  assert.equal(insertionText("SELECT\n\t$|$\nFROM "), "SELECT\n\t\nFROM ");
  assert.equal(insertionText("DO $$\n$|$\n$$"), "DO $$\n\n$$");
  assert.equal(insertionText("COMMIT;"), "COMMIT;");
  for (const snippet of snippets)
    assert.ok(!insertionText(snippet.template).includes("$|$"));
});

test("preview explains cursor limitations and engine-specific warnings", () => {
  const preview = snippetMarkdown(filterSnippets(";sf;")[0]);
  assert.ok(preview.includes("▏"));
  assert.ok(!preview.includes("$|$"));
  assert.ok(preview.includes("manually"));
  assert.ok(
    snippetMarkdown(filterSnippets(";ai;")[0]).includes("identity columns"),
  );
  assert.ok(
    snippetMarkdown(filterSnippets(";cpg;")[0]).includes("not portable"),
  );
});

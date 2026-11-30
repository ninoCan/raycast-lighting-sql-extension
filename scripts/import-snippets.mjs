// Import the pinned MPL-2.0 source; do not fetch mutable upstream content here.
import { readFileSync, writeFileSync } from "node:fs";
import { parse } from "yaml";

const starts = {
  ";d;": "Shorthands",
  ";coal;": "Functions",
  ";extr;": "Date & Time",
  ";case;": "Conditionals",
  ";with;": "Query Clauses",
  ";sample;": "Sampling",
  ";gb;": "Aggregates",
  ";win;": "Window Functions",
  ";rowb;": "Window Frames",
  ";ij;": "Joins & Sets",
  ";cd;": "Schema (DDL)",
  ";ai;": "Constraints",
  ";go;": "Permissions (DCL)",
  ";ii;": "Data Changes (DML)",
  ";cpa;": "PL/pgSQL",
  ";bt;": "Transactions (TCL)",
  ";cpg;": "Property Graphs",
};
// Deliberate, reviewable corrections. Original text remains in upstream/package.yml.
const fixes = {
  ";regex;": ["REGEX_REPLACE", "REGEXP_REPLACE"],
  ";berm;": ["BERMOULLI", "BERNOULLI"],
  ";rberm;": ["BERMOULLI", "BERNOULLI"],
  ";rot;": ["\n\tTO", "\n\tFROM"],
  ";ranb;": ["range", "RANGE"],
};
const notes = {
  ";ai;":
    "Legacy AUTO INCREMENT wording; adapt to your engine (PostgreSQL uses identity columns).",
  ";co;": "Legacy template: PostgreSQL requires COMMENT ON object IS 'text'.",
  ";rt;": "Legacy template: PostgreSQL uses ALTER object ... RENAME TO ... .",
  ";expl;": "EXPLAIN PLAN FOR is engine-specific; PostgreSQL uses EXPLAIN.",
  ";cpa;":
    "Legacy template: adapt procedure name, parameters, body and language to your engine.",
  ";raisee;":
    "Legacy template: PostgreSQL uses RAISE EXCEPTION, not RAISE ERROR.",
  ";cg;": "Legacy CURRENT GROUP wording; not a PostgreSQL window-frame bound.",
  ";wo;": "Temporal constraint support depends on database and version.",
};
const source = parse(
  readFileSync(new URL("../upstream/package.yml", import.meta.url), "utf8"),
);
let category;
const snippets = source.matches.map(({ trigger, replace }) => {
  category = starts[trigger] ?? category;
  if (!category) throw new Error(`Missing category for ${trigger}`);
  const fix = fixes[trigger];
  const template = fix ? replace.replace(...fix) : replace;
  const title = template.replaceAll("$|$", "").replace(/\s+/g, " ").trim();
  return {
    trigger,
    title,
    category,
    template,
    ...(notes[trigger] ? { note: notes[trigger] } : {}),
  };
});
writeFileSync(
  new URL("../src/data/snippets.json", import.meta.url),
  JSON.stringify(snippets, null, 2) + "\n",
);
console.log(`Imported ${snippets.length} snippets`);

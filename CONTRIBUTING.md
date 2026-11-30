# Contributing

Welcome! SQL beginners, documentation writers, and experienced Raycast developers are all invited. Fixing an explanation or reporting a confusing mnemonic is as valuable as adding code.

## Propose a change

Open an issue or pull request with:

- The problem or task you want to make easier.
- For a snippet: trigger, expansion, category, database/version, and a short completed example.
- Whether it fixes an existing fragment or adds a new concept; flag any trigger/behavior changes.
- Any portability or safety caveats, especially for destructive statements.

Prefer composable fragments over large query templates. Avoid renaming established triggers without discussing migration. Keep explanations accurate: for example, COALESCE returns the first non-NULL argument; it is not string concatenation.

## Set up

Use macOS, Raycast, and Node 22.22.2+ (24 recommended):

```sh
npm ci
npm run dev
```

`src/browse-sql.tsx` is the Raycast interface. `src/snippets.ts` holds framework-independent search, preview, and insertion logic. Tests run without Raycast.

## Change the catalog reproducibly

`src/data/snippets.json` is generated. Do not edit it by hand.

1. For metadata, notes, or corrections, edit `scripts/import-snippets.mjs`.
2. For new snippets, add a trigger/expansion to `upstream/package.yml` (an MPL-covered working copy) and document the local addition in `NOTICE.md`. Keep trigger names unique. Add a category boundary in the importer only if necessary.
3. Run `npm run import:snippets`.
4. Update tests, counts in documentation, and provenance/change notes as needed.
5. Verify the generated diff contains only your intended changes.

The baseline is upstream commit `ffc09241bafbf4fb0b207d0b72cdd3762d41f338`; new local additions should be clearly distinguished from that baseline. For an upstream refresh, review every changed trigger and expansion before replacing the snapshot, update provenance, and retain documented corrections where still needed. Do not automatically ingest an unpinned URL in builds.

## Validate

```sh
npm run check
npm run import:snippets
git diff --exit-code -- src/data/snippets.json
```

The regeneration check should be clean **after staging or committing your intended catalog changes**. Unit tests cover source trigger parity, documented corrections, category/search behavior, marker stripping, and preview warnings. Add regression tests for new behavior. Build/lint cannot verify focus restoration or Accessibility permissions; complete the [manual checklist](docs/testing.md) and report what you tested.

## Keep reviews small

Use focused commits: catalog changes, search/UI behavior, then documentation where feasible. Explain why a correction is needed and link to engine documentation. Include a Raycast screenshot for visible UI changes. Avoid unrelated formatting or dependency upgrades.

## Licensing and conduct

New implementation code is MIT; modifications to the upstream-derived catalog/YAML remain MPL-2.0. Preserve notices and source availability. Read [NOTICE.md](NOTICE.md), including the Store licensing caveat, before distributing. Do not copy snippets from sources whose licenses are incompatible.

Be patient, respectful, and specific in reviews. Ask questions when assumptions are unclear. Thank you for making SQL easier to explore!

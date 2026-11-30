# Source and licensing notices

The 197 snippets in `src/data/snippets.json` are derived from
[`ninoCan/espanso-lighting-sql`](https://github.com/ninoCan/espanso-lighting-sql),
commit `ffc09241bafbf4fb0b207d0b72cdd3762d41f338`, `package/package.yml`.
The original configuration is preserved in `upstream/package.yml`.
Both files remain covered by the Mozilla Public License 2.0, available at
[`LICENSES/MPL-2.0.txt`](LICENSES/MPL-2.0.txt).

The extension implementation, importer and documentation are MIT licensed
(see `LICENSE`). The manifest's MIT field describes that implementation,
not a relicensing of the upstream catalog. When distributing the extension,
include these notices and make the MPL-covered source and modifications
available to recipients under MPL-2.0. Review Raycast Store licensing
requirements before submitting; the manifest currently accepts only MIT.

## Changes from the pinned source

- Added categories, titles derived from expansion text, and compatibility notes.
- Retained every YAML trigger, including triggers absent from the upstream README.
- Corrected `REGEX_REPLACE` to `REGEXP_REPLACE` (`;regex;`).
- Corrected `BERMOULLI` to `BERNOULLI` (`;berm;`, `;rberm;`).
- Corrected `REVOKE ... TO` to `REVOKE ... FROM` (`;rot;`).
- Uppercased `RANGE` (`;ranb;`).
- Removed Espanso cursor markers only at insertion time; originals remain in the catalog.

Other legacy or dialect-specific templates are retained, not certified as valid
PostgreSQL. Known problematic forms carry inline notes. The upstream README
is explanatory, not the import source: it contains conflicting trigger names
and expansions.

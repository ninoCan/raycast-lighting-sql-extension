# Lighting SQL for Raycast

Compose SQL from small, memorable building blocks—without memorizing the whole snippet library.
A Raycast port of [espanso-lighting-sql](https://github.com/ninoCan/espanso-lighting-sql), with **197 snippets in 17 categories**.

## Start locally

Requires macOS, [Raycast](https://www.raycast.com/), and Node.js **22.22.2+** (Node 24 recommended).

```sh
git clone https://github.com/ninoCan/raycast-lighting-sql-extension.git
cd raycast-lighting-sql-extension
npm ci
npm run dev
```

Open Raycast and run **Browse SQL Snippets**. The development command installs the local extension into Raycast; leave it running while editing. This repository is a local-development extension, not a published Store listing. If needed, use Raycast's **Import Extension** command and select this directory.

## Browse, learn, compose

1. Focus the editor where you want to write SQL, then open the Raycast command.
2. Search by SQL (`left join`), original mnemonic (`;lj;` or `lj`), or category (`window rank`). Search is case-insensitive; multiple terms narrow results.
3. Narrow the catalog with the category dropdown. Its selection is remembered, so switch back to **All Snippets** if something seems missing.
4. Read the SQL preview and compatibility notes.
5. Press **Return** to paste into the previously focused app, or **⌘C** to copy. **⌘K** opens all actions.
6. Fill the missing identifiers, expressions, and aliases in your editor. Repeat for another clause.

**Unlike Espanso**, this extension does not watch typed triggers or expand them globally. Mnemonics are searchable labels. The preview's `▏` indicates the original cursor position; neither that symbol nor Espanso's `$|$` is pasted. The cursor ends at the pasted text's end, so move it manually. Copying is the fallback if pasting is blocked by app permissions; Raycast may need macOS Accessibility access.

### Example

Use `;sf;` for the SELECT/FROM scaffold, `;w;` for WHERE, and `;ob;` for ORDER BY. Edit and place each fragment on the appropriate line to produce:

```sql
SELECT
    u.id,
    u.name
FROM users AS u
WHERE u.status = 'active'
ORDER BY u.name;
```

This is composition, not an automatic query builder. No database connection is used, and the extension never executes SQL. Pasting changes the focused application's text; copy first if you are unsure where focus will return.

## What's inside?

Shorthands · Functions · Date & Time · Conditionals · Query Clauses · Sampling · Aggregates · Window Functions · Window Frames · Joins & Sets · Schema (DDL) · Constraints · Permissions (DCL) · Data Changes (DML) · PL/pgSQL · Transactions (TCL) · Property Graphs.

The library is PostgreSQL-oriented with SQL-standard and engine-specific fragments. It is **not a SQL validator** and is not universally ANSI SQL:2023 or PostgreSQL compatible. Graph templates and some legacy statements require adaptation. Warnings flag known issues, not every possible incompatibility. Review destructive DDL/DML before running it in any editor.

- [SQL grammar and mnemonic philosophy](docs/sql-grammar.md)
- [Contributing and validation](CONTRIBUTING.md)
- [Manual Raycast test checklist](docs/testing.md)
- [Source provenance, corrections, and licensing](NOTICE.md)

## Development

```sh
npm run check           # TypeScript, unit tests, Raycast lint, production build
npm run import:snippets # Rebuild catalog from the pinned YAML (no network)
```

Edit the importer for metadata/corrections, not the generated catalog directly. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Extension code: **MIT**. Upstream-derived catalog and YAML: **MPL-2.0**. See [LICENSE](LICENSE), [MPL text](LICENSES/MPL-2.0.txt), and [NOTICE.md](NOTICE.md). Raycast's manifest currently requires MIT; review Store licensing requirements before publishing this mixed-license distribution. No relicensing of the upstream snippets is implied.

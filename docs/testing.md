# Manual Raycast acceptance checklist

Run `npm ci && npm run dev` on macOS with Raycast installed. Automated validation (`npm run check`) does not drive the Raycast UI. The checks below must be performed by a human before release; they are not claimed as already verified.

- [ ] **Launch:** Browse SQL Snippets opens with all 197 snippets, grouped into 17 categories on a fresh install.
- [ ] **Search:** `;sf;` finds the SELECT/FROM template; `left join` and `window rank` find appropriate fragments regardless of case. Whitespace-only search restores results.
- [ ] **Filter:** choose Aggregates and check only aggregates appear; clear search, then choose All Snippets. Reopen and verify dropdown persistence agrees with visible results.
- [ ] **Empty state:** search `nonexistent-keyword`; check the recovery hint, then clear the search.
- [ ] **Preview:** arrow through single-line and multiline snippets; verify SQL indentation, mnemonic, category, and cursor explanation. Check warnings on `;ai;`, `;expl;`, and graph snippets.
- [ ] **Paste:** focus a scratch editor (not a database console), launch Raycast, choose `;sf;`, press Return. Verify focus returns and literal SELECT/FROM text is pasted, with no `$|$` or `▏`. Cursor movement remains manual.
- [ ] **Whitespace:** paste `;ij;` and `;and;`; verify tabs, leading newlines, and trailing spaces survive. Paste `;do;` and verify SQL dollar quotes (`$$`) survive.
- [ ] **Copy:** use ⌘C, then manually paste into a scratch editor. Verify marker-free SQL matches the primary action's output.
- [ ] **Permissions:** where paste is unavailable, confirm copy works. Follow Raycast/macOS Accessibility prompts; do not grant permissions to unrelated apps.
- [ ] **Actions:** ⌘K shows paste, copy, grammar guide, and original-package links. Check links after publishing the repository branch containing the docs.
- [ ] **Safety:** confirm the extension never connects to a database or executes statements; insertion only modifies text in the target application.

Record macOS, Raycast, Node versions, editor, and any failures in the PR/release notes.

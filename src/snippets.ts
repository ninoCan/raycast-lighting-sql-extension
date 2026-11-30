import catalog from "./data/snippets.json";

export interface Snippet {
  trigger: string;
  title: string;
  category: string;
  template: string;
  note?: string;
}

export const snippets: readonly Snippet[] = catalog;
export const categories = [
  ...new Set(snippets.map((snippet) => snippet.category)),
];

// Espanso cursor positions are not supported by Clipboard.paste. Never insert
// an editor-specific placeholder (or the marker itself) into the target app.
export function insertionText(template: string): string {
  return template.replaceAll("$|$", "");
}

export function filterSnippets(query: string, category = "all"): Snippet[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return snippets.filter((snippet) => {
    if (category !== "all" && snippet.category !== category) return false;
    const haystack = [
      snippet.trigger,
      snippet.title,
      snippet.category,
      snippet.template,
      snippet.note ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

export function snippetMarkdown(snippet: Snippet): string {
  return [
    `# ${snippet.title}`,
    `**Mnemonic:** \`${snippet.trigger}\` · **Category:** ${snippet.category}`,
    "```sql\n" + snippet.template.replaceAll("$|$", "▏") + "\n```",
    "`▏` marks the original Espanso cursor position. It is omitted when copying or pasting; move the cursor manually to fill the template.",
    snippet.note ? `> ⚠️ ${snippet.note}` : "",
    snippet.category === "Property Graphs"
      ? "> Graph SQL is engine-specific. These templates are not portable PostgreSQL SQL."
      : "Templates are editable fragments, not executable queries. Check syntax against your database and version.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

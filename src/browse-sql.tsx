import { Action, ActionPanel, Icon, List } from "@raycast/api";
import { useState } from "react";
import {
  categories,
  filterSnippets,
  insertionText,
  snippetMarkdown,
  snippets,
} from "./snippets";

export default function Command() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const results = filterSnippets(query, category);

  return (
    <List
      isShowingDetail
      filtering={false}
      onSearchTextChange={setQuery}
      searchBarPlaceholder="Search SQL, mnemonic (;sf;), or category…"
      searchBarAccessory={
        <List.Dropdown
          tooltip="Filter by category"
          storeValue
          onChange={setCategory}
        >
          <List.Dropdown.Item
            title={`All Snippets (${snippets.length})`}
            value="all"
          />
          {categories.map((name) => (
            <List.Dropdown.Item
              key={name}
              title={`${name} (${snippets.filter((snippet) => snippet.category === name).length})`}
              value={name}
            />
          ))}
        </List.Dropdown>
      }
    >
      <List.EmptyView
        icon={Icon.MagnifyingGlass}
        title="No matching SQL snippets"
        description="Try a keyword such as JOIN, a mnemonic such as ;sf;, or choose All Snippets."
      />
      {categories.map((name) => {
        const items = results.filter((snippet) => snippet.category === name);
        if (!items.length) return null;
        return (
          <List.Section
            key={name}
            title={name}
            subtitle={`${items.length} snippets`}
          >
            {items.map((snippet) => (
              <List.Item
                key={snippet.trigger}
                icon={snippet.note ? Icon.Warning : Icon.Code}
                title={snippet.title}
                accessories={[
                  {
                    text: snippet.trigger,
                    tooltip: "Original Espanso mnemonic",
                  },
                ]}
                detail={
                  <List.Item.Detail markdown={snippetMarkdown(snippet)} />
                }
                actions={
                  <ActionPanel>
                    <ActionPanel.Section title="Insert editable SQL (never executed)">
                      <Action.Paste
                        title="Paste SQL Snippet"
                        content={insertionText(snippet.template)}
                      />
                      <Action.CopyToClipboard
                        title="Copy SQL Snippet"
                        content={insertionText(snippet.template)}
                        shortcut={{ modifiers: ["cmd"], key: "c" }}
                      />
                    </ActionPanel.Section>
                    <ActionPanel.Section title="Learn">
                      <Action.OpenInBrowser
                        title="Read SQL Grammar Guide"
                        url="https://github.com/ninoCan/raycast-lighting-sql-extension/blob/main/docs/sql-grammar.md"
                      />
                      <Action.OpenInBrowser
                        title="View Original Espanso Package"
                        url="https://github.com/ninoCan/espanso-lighting-sql"
                      />
                    </ActionPanel.Section>
                  </ActionPanel>
                }
              />
            ))}
          </List.Section>
        );
      })}
    </List>
  );
}

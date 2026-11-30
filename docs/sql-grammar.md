# The grammar behind Lighting SQL

## A vocabulary, not a query generator

SQL is a declarative language: describe the rows you want rather than a loop that retrieves them. Lighting SQL is a small vocabulary for writing that language. Each snippet represents a reusable clause, expression, or statement skeleton—not a complete application-specific query.

A large template often makes you delete irrelevant joins, filters, and fields. Small fragments instead let you build just the structure you need. Raycast adds discoverability: browse by category first, search by SQL second, and learn the short mnemonic naturally through repeated use.

These snippets are writing aids, **not a formal grammar, parser, formatter, or correctness guarantee**.

## Mnemonics follow SQL words

Original triggers use lowercase letters enclosed by semicolons:

| Mnemonic               | Meaning                      | Pattern               |
| ---------------------- | ---------------------------- | --------------------- |
| `;s;`, `;f;`, `;w;`    | SELECT, FROM, WHERE          | Keyword initial       |
| `;sf;`                 | SELECT + FROM                | Common clause pair    |
| `;ij;`, `;lj;`, `;fj;` | INNER, LEFT, FULL OUTER JOIN | Join type + j         |
| `;gb;`, `;ob;`, `;pb;` | GROUP, ORDER, PARTITION BY   | Keyword initials      |
| `;oba;`, `;obd;`       | ORDER BY ASC/DESC            | Direction suffix      |
| `;count;`, `;countas;` | COUNT, COUNT with alias      | Explicit alias suffix |
| `;ct;`, `;dt;`         | CREATE TABLE, DROP TABLE     | Statement initials    |

The system has historical exceptions: it is a mnemonic vocabulary, not an algorithm for inventing every trigger. Search the SQL words when guessing fails. In Raycast, the semicolons are optional search characters, not an expansion mechanism. The pinned source YAML defines the actual catalog; examples in the upstream README sometimes differ.

## Compose in written SQL order

A typical query is written in this order:

```sql
WITH active_users AS (
    SELECT id, team_id
    FROM users
    WHERE status = 'active'
)
SELECT
    team_id,
    COUNT(*) AS user_count
FROM active_users
GROUP BY team_id
HAVING COUNT(*) > 5
ORDER BY user_count DESC;
```

Build it from `;with;`, `;s;` or `;sf;`, `;w;`, `;countas;`, `;gb;`, `;h;`, and `;obd;`, moving the cursor and filling each fragment in your editor. Add whitespace and statement terminators where appropriate; the extension does not concatenate or reformat a query for you.

Conceptually, SQL processes FROM/JOIN and WHERE before grouping, HAVING, projection, and final ordering (with further rules for windows and DISTINCT). Written order is not execution order:

- **WHERE** filters input rows; **HAVING** filters groups.
- **GROUP BY** collapses rows into groups; window functions preserve individual rows.
- **ON** relates joined tables; a WHERE predicate on a nullable outer-join side can remove unmatched rows.
- **UNION** removes duplicate rows; **UNION ALL** keeps them.

Understanding those distinctions matters more than typing faster.

## Formatting is scaffolding

Keywords are generally uppercase, while your identifiers remain yours to choose. Multiline snippets separate clauses and indent continuations with tabs inherited from Espanso. Short snippets intentionally leave arguments, aliases, and identifiers blank.

For example, `;lj;` previews an unfinished join:

```sql
LEFT JOIN ▏ AS
    ON
```

Fill it into something meaningful for your schema:

```sql
LEFT JOIN teams AS t
    ON t.id = u.team_id
```

The preview symbol `▏` shows the old Espanso cursor position. Raycast's plain-text paste does **not** put the cursor there, select arguments, or provide tab stops. The marker is omitted on paste/copy. Move the cursor manually; even snippets without a marker can have missing arguments.

## Portability is a conscious choice

The vocabulary aims toward standard SQL while drawing heavily on PostgreSQL. That is a direction, not a compatibility promise. Array containment, PL/pgSQL, date functions, temporal constraints, and property graphs have different support across engines and versions. Some legacy fragments are retained with warnings; graph examples are not portable PostgreSQL templates.

Consult your database documentation, fill all blanks, and test safely. These snippets do not escape values or prevent SQL injection: use parameter binding in application code. DDL, DELETE, UPDATE, TRUNCATE, and permission changes deserve particular care. The extension never connects to or executes against a database.

## Evolve the vocabulary deliberately

Prefer one useful concept per snippet. A clear mnemonic, consistent formatting, and an honest dialect note are more valuable than a long opaque template. Keep existing triggers stable when possible; document corrections instead of silently changing meaning. Everyone is welcome to propose improvements—see [CONTRIBUTING.md](../CONTRIBUTING.md).

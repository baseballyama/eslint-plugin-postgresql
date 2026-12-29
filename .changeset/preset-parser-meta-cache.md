---
"eslint-plugin-postgresql": patch
---

The `recommended`, `stylistic`, and `all` presets now give the bundled PostgreSQL parser a `meta` block with a name and version. `eslint --cache` can serialize the parser again instead of exiting with "The requested operation requires ESLint to serialize configuration data".

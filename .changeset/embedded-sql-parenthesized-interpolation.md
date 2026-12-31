---
"eslint-plugin-postgresql": patch
---

`no-syntax-error` no longer reports an `sql` template where a `${...}` holds a parenthesized subquery, such as `` sql`SELECT u.id FROM (${union}) AS u` ``, or a whole list item, such as the CTE in `` sql`WITH ${cte}, b AS (...) SELECT * FROM b` ``. An unmatched `)` or a stray `,` after a `${...}` is still reported.

---
"eslint-plugin-postgresql": patch
---

`prefer-keyword-case` no longer changes only part of a multi-word type name. Its fix turned `timestamp without time zone` into `timestamp without TIME zone`, `double precision` into `double PRECISION`, and `interval day to second` into `interval day TO second`. Every word of a built-in type name is now left alone, as the first word already was.

-- Every word of a built-in type name is left alone, not only the first.
CREATE TABLE t (
  a timestamp without time zone NOT NULL,
  b timestamp(3) with time zone,
  c time without time zone,
  d double precision PRIMARY KEY,
  e interval day to second(3),
  f int array
);

SELECT a::timestamp without time zone, CAST(b AS double precision[]) FROM t;
SELECT timestamp with time zone '2020-01-01', interval '1-2' year to month;

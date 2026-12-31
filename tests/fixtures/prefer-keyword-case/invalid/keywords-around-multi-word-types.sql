-- The type name is left alone, but the keywords around it are not.
create table t (
  a timestamp without time zone,
  b double precision,
  c interval day to second
);

select a::timestamp(3) with time zone from t;

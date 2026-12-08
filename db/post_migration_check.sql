-- Run in Supabase SQL Editor (or via psql) after importing existing rows
-- from Render PostgreSQL to synchronize the SERIAL sequence and verify state.

-- 1. Synchronize enquiries_id_seq so the next INSERT gets MAX(id) + 1
SELECT setval(
  pg_get_serial_sequence('enquiries', 'id'),
  COALESCE((SELECT MAX(id) FROM enquiries), 1),
  (SELECT COUNT(*) > 0 FROM enquiries)
) AS synced_sequence_value;

-- 2. Verify row count and ID range
SELECT
  COUNT(*) AS total_enquiries,
  MIN(id) AS min_id,
  MAX(id) AS max_id
FROM enquiries;

-- 3. Verify indexes exist
SELECT indexname, indexdef
FROM pg_indexes
WHERE schemaname = 'public' AND tablename = 'enquiries'
ORDER BY indexname;

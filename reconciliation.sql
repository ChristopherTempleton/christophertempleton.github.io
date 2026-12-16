-- SQLite demonstration: reconcile expected document IDs with a vendor delivery.
-- All data is fictional. No tables are created or changed.
WITH
expected(id) AS (VALUES ('D01'), ('D02'), ('D03'), ('D04')),
delivered(id) AS (VALUES ('D01'), ('D02'), ('D02'), ('D05')),
all_ids AS (SELECT id FROM expected UNION SELECT id FROM delivered),
counts AS (
  SELECT a.id,
    EXISTS(SELECT 1 FROM expected AS e WHERE e.id = a.id) AS wanted,
    (SELECT COUNT(*) FROM delivered AS d WHERE d.id = a.id) AS copies
  FROM all_ids AS a
)
SELECT id, copies,
  CASE WHEN wanted = 0 THEN 'Unexpected'
       WHEN copies = 0 THEN 'Missing'
       WHEN copies > 1 THEN 'Duplicate'
       ELSE 'Matched' END AS result
FROM counts ORDER BY id;

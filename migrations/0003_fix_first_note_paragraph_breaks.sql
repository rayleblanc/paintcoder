-- Normalize literal backslash-n sequences accidentally stored in the first published bilingual note.
-- This is narrowly scoped to the seeded article; future posts may intentionally contain escaped text.
UPDATE posts
SET
  body_en = replace(body_en, char(92) || 'n', char(10)),
  body_es = replace(body_es, char(92) || 'n', char(10)),
  updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug = 'the-first-note'
  AND (
    instr(body_en, char(92) || 'n') > 0
    OR instr(body_es, char(92) || 'n') > 0
  );

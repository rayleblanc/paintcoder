-- Add owner replies to public comments. Existing comments remain unchanged.
ALTER TABLE comments ADD COLUMN reply_text TEXT;
ALTER TABLE comments ADD COLUMN replied_at TEXT;

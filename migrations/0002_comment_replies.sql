-- Store owner replies separately so the existing comments table remains backward compatible.
CREATE TABLE IF NOT EXISTS comment_replies (
  id TEXT PRIMARY KEY,
  comment_id TEXT NOT NULL UNIQUE REFERENCES comments(id) ON DELETE CASCADE,
  message TEXT NOT NULL CHECK(length(message) <= 1500),
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_comment_replies_comment ON comment_replies(comment_id);

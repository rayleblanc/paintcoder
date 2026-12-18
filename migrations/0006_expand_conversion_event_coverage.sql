-- Expand conversion tracking to cover every supported event and editorial route.
-- Rebuild the table because SQLite cannot alter existing CHECK constraints in place.
-- Existing events are copied unchanged before the old table is replaced.
CREATE TABLE pc_conversion_events_new (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL CHECK(event_type IN ('help_cta','contact_click','payment_options_click','wallet_copy','contact_form_success','share_click')),
  page_path TEXT NOT NULL,
  source_host TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);

INSERT INTO pc_conversion_events_new (id,event_type,page_path,source_host,country_code,created_at)
SELECT id,event_type,page_path,source_host,country_code,created_at
FROM pc_conversion_events;

DROP TABLE pc_conversion_events;
ALTER TABLE pc_conversion_events_new RENAME TO pc_conversion_events;

CREATE INDEX IF NOT EXISTS idx_pc_conversion_events_date ON pc_conversion_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pc_conversion_events_type_date ON pc_conversion_events(event_type,created_at DESC);

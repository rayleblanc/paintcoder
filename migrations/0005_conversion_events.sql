-- First-party, privacy-conscious conversion events. No raw IP, email, cookie or full referrer URL is stored.
CREATE TABLE IF NOT EXISTS pc_conversion_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL CHECK(event_type IN ('help_cta','contact_click','payment_options_click','wallet_copy','contact_form_success')),
  page_path TEXT NOT NULL CHECK(page_path IN ('/','/es/','/ways-to-help','/es/como-ayudar','/wall','/es/novedades','/log','/es/transparencia')),
  source_host TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_pc_conversion_events_date ON pc_conversion_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pc_conversion_events_type_date ON pc_conversion_events(event_type,created_at DESC);

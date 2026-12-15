-- Companion C6/C10: append-only owner evidence and verified outcome records.
CREATE TABLE IF NOT EXISTS pc_owner_evidence (
  id TEXT PRIMARY KEY,
  fact_key TEXT NOT NULL,
  value_text TEXT NOT NULL CHECK(length(value_text) BETWEEN 1 AND 1200),
  evidence_status TEXT NOT NULL CHECK(evidence_status IN ('owner_confirmed','verified','owner_estimate','unknown')),
  source_type TEXT NOT NULL CHECK(source_type IN ('owner_statement','official_source','connected_service','owner_review','unknown')),
  source_ref TEXT NOT NULL DEFAULT '' CHECK(length(source_ref) <= 240),
  consent_scope TEXT NOT NULL CHECK(consent_scope IN ('companion_public','internal_only')),
  observed_at TEXT NOT NULL,
  valid_until TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_pc_owner_evidence_fact_created
  ON pc_owner_evidence(fact_key, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pc_owner_evidence_scope_created
  ON pc_owner_evidence(consent_scope, created_at DESC);
CREATE TRIGGER IF NOT EXISTS trg_pc_owner_evidence_no_update
BEFORE UPDATE ON pc_owner_evidence BEGIN
  SELECT RAISE(ABORT, 'owner evidence is append-only');
END;
CREATE TRIGGER IF NOT EXISTS trg_pc_owner_evidence_no_delete
BEFORE DELETE ON pc_owner_evidence BEGIN
  SELECT RAISE(ABORT, 'owner evidence is append-only');
END;

CREATE TABLE IF NOT EXISTS pc_outcome_events (
  id TEXT PRIMARY KEY,
  outcome_type TEXT NOT NULL CHECK(outcome_type IN ('support_received','goods_received','delivery_confirmed','expense_confirmed','opportunity_received','opportunity_qualified','opportunity_completed','project_milestone')),
  evidence_status TEXT NOT NULL CHECK(evidence_status IN ('verified','owner_reported','unknown')),
  summary TEXT NOT NULL CHECK(length(summary) BETWEEN 3 AND 280),
  evidence_ref TEXT NOT NULL DEFAULT '' CHECK(length(evidence_ref) <= 240),
  occurred_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_pc_outcome_events_type_status_date
  ON pc_outcome_events(outcome_type,evidence_status,occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_pc_outcome_events_created
  ON pc_outcome_events(created_at DESC);
CREATE TRIGGER IF NOT EXISTS trg_pc_outcome_events_no_update
BEFORE UPDATE ON pc_outcome_events BEGIN
  SELECT RAISE(ABORT, 'outcome events are append-only');
END;
CREATE TRIGGER IF NOT EXISTS trg_pc_outcome_events_no_delete
BEFORE DELETE ON pc_outcome_events BEGIN
  SELECT RAISE(ABORT, 'outcome events are append-only');
END;

INSERT OR IGNORE INTO pc_owner_evidence
(id,fact_key,value_text,evidence_status,source_type,source_ref,consent_scope,observed_at,valid_until,created_at)
VALUES
('pc-evidence-device-20261215','computer_ownership','No laptop or desktop computer is currently owned. A laptop used briefly was borrowed for about one week and has been returned.','owner_confirmed','owner_statement','Owner-confirmed correction, 2026-12-15','companion_public','2026-12-15T19:00:00.000Z',NULL,'2026-12-15T19:00:00.000Z'),
('pc-evidence-primary-device-20261215','primary_device','Android phone is the current primary work device.','owner_confirmed','owner_statement','Owner-confirmed correction, 2026-12-15','companion_public','2026-12-15T19:00:00.000Z',NULL,'2026-12-15T19:00:00.000Z'),
('pc-evidence-electricity-20261215','electricity_window','Approximately three hours of electricity on a typical day; conditions vary.','owner_estimate','owner_statement','Owner-stated operating conditions, 2026-12-15','companion_public','2026-12-15T19:00:00.000Z',NULL,'2026-12-15T19:00:00.000Z'),
('pc-evidence-internet-20261215','internet_access','Internet can be around 200 kb/s when available; mobile data is limited. This is an estimate, not a guaranteed speed.','owner_estimate','owner_statement','Owner-stated operating conditions, 2026-12-15','companion_public','2026-12-15T19:00:00.000Z',NULL,'2026-12-15T19:00:00.000Z'),
('pc-evidence-computer-needs-20261215','computer_needs','A suitable complete laptop or desktop is the primary work-equipment need. Compatible RAM, SSD/HDD, monitor and peripherals may help after matching them to a workable system. Backup power (EcoFlow or alternative), compatible solar charging and connectivity are complementary because grid electricity is limited.','owner_confirmed','owner_statement','Owner-confirmed correction, 2026-12-15','companion_public','2026-12-15T19:00:00.000Z',NULL,'2026-12-15T19:00:00.000Z'),
('pc-evidence-power-station-status-20261215','backup_power_status','Ownership of an EcoFlow or other power station has not been confirmed. Do not say one is already owned.','unknown','owner_review','Explicitly unconfirmed; verify with owner before claiming ownership.','internal_only','2026-12-15T19:00:00.000Z',NULL,'2026-12-15T19:00:00.000Z'),
('pc-evidence-replies-20261215','reply_availability','Power cuts, intermittent internet and limited mobile data can prevent continuous message monitoring. Rainer will reply when conditions allow; do not promise an immediate response.','owner_confirmed','owner_statement','Owner-approved public response guidance, 2026-12-15','companion_public','2026-12-15T19:00:00.000Z',NULL,'2026-12-15T19:00:00.000Z');

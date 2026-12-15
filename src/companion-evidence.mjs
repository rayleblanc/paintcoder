export const OWNER_FACT_KEYS = Object.freeze([
  'computer_ownership',
  'primary_device',
  'electricity_window',
  'internet_access',
  'computer_needs',
  'backup_power_status',
  'reply_availability',
  'location'
]);
export const EVIDENCE_STATUSES = Object.freeze(['owner_confirmed','verified','owner_estimate','unknown']);
export const EVIDENCE_SOURCES = Object.freeze(['owner_statement','official_source','connected_service','owner_review','unknown']);
export const EVIDENCE_SCOPES = Object.freeze(['companion_public','internal_only']);
export const OUTCOME_TYPES = Object.freeze(['support_received','goods_received','delivery_confirmed','expense_confirmed','opportunity_received','opportunity_qualified','opportunity_completed','project_milestone']);
export const OUTCOME_STATUSES = Object.freeze(['verified','owner_reported','unknown']);

export function validateEvidenceInput(input) {
  const value = input && typeof input === 'object' ? input : {};
  const factKey = String(value.fact_key || '').trim();
  const text = String(value.value_text || '').trim();
  const evidenceStatus = String(value.evidence_status || '');
  const sourceType = String(value.source_type || '');
  const sourceRef = String(value.source_ref || '').trim();
  const consentScope = String(value.consent_scope || 'internal_only');
  if (!OWNER_FACT_KEYS.includes(factKey)) return {ok:false,error:'Choose a supported fact key.'};
  if (!text || text.length > 1200) return {ok:false,error:'Fact text must contain 1–1,200 characters.'};
  if (!EVIDENCE_STATUSES.includes(evidenceStatus)) return {ok:false,error:'Choose a valid evidence status.'};
  if (!EVIDENCE_SOURCES.includes(sourceType)) return {ok:false,error:'Choose a valid source type.'};
  if (sourceRef.length > 240) return {ok:false,error:'Source reference is too long.'};
  if (!EVIDENCE_SCOPES.includes(consentScope)) return {ok:false,error:'Choose a valid consent scope.'};
  if (consentScope === 'companion_public' && evidenceStatus === 'unknown') return {ok:false,error:'Unknown facts must remain internal until verified.'};
  return {ok:true,value:{fact_key:factKey,value_text:text,evidence_status:evidenceStatus,source_type:sourceType,source_ref:sourceRef,consent_scope:consentScope}};
}

export function validateOutcomeInput(input) {
  const value = input && typeof input === 'object' ? input : {};
  const outcomeType = String(value.outcome_type || '');
  const evidenceStatus = String(value.evidence_status || 'unknown');
  const summary = String(value.summary || '').trim();
  const evidenceRef = String(value.evidence_ref || '').trim();
  const occurredAt = String(value.occurred_at || '').trim();
  if (!OUTCOME_TYPES.includes(outcomeType)) return {ok:false,error:'Choose a valid outcome type.'};
  if (!OUTCOME_STATUSES.includes(evidenceStatus)) return {ok:false,error:'Choose a valid evidence status.'};
  if (summary.length < 3 || summary.length > 280) return {ok:false,error:'Outcome summary must contain 3–280 characters.'};
  if (/\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b/.test(summary) || /\+?\d[\d ()-]{7,}\d/.test(summary)) return {ok:false,error:'Do not store visitor contact details in outcome summaries.'};
  if (evidenceRef.length > 240) return {ok:false,error:'Evidence reference is too long.'};
  if (occurredAt && !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})?)?$/.test(occurredAt)) return {ok:false,error:'Use an ISO date or timestamp.'};
  return {ok:true,value:{outcome_type:outcomeType,evidence_status:evidenceStatus,summary,evidence_ref:evidenceRef,occurred_at:occurredAt||new Date().toISOString()}};
}

export function publicEvidenceRows(rows) {
  return (Array.isArray(rows) ? rows : [])
    .filter(row => row && row.consent_scope === 'companion_public' && row.evidence_status !== 'unknown')
    .map(row => ({ fact_key: row.fact_key, value_text: row.value_text, evidence_status: row.evidence_status, source_type: row.source_type, observed_at: row.observed_at }));
}

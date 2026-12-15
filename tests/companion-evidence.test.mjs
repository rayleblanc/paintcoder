import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OWNER_FACT_KEYS,
  validateEvidenceInput,
  validateOutcomeInput,
  publicEvidenceRows
} from '../src/companion-evidence.mjs';

test('owner evidence accepts only approved keys, scoped facts and supported provenance', () => {
  const valid = validateEvidenceInput({
    fact_key: 'computer_ownership',
    value_text: 'No laptop or desktop computer is currently owned.',
    evidence_status: 'owner_confirmed',
    source_type: 'owner_statement',
    source_ref: 'Owner-confirmed correction, 2026-12-15',
    consent_scope: 'companion_public'
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.value.fact_key, 'computer_ownership');
  assert.ok(OWNER_FACT_KEYS.includes(valid.value.fact_key));
});

test('owner evidence rejects unknown public facts and unknown keys', () => {
  const unknownPublic = validateEvidenceInput({
    fact_key: 'backup_power_status',
    value_text: 'Maybe owns a power station.',
    evidence_status: 'unknown',
    source_type: 'owner_review',
    consent_scope: 'companion_public'
  });
  assert.equal(unknownPublic.ok, false);
  const unknownKey = validateEvidenceInput({
    fact_key: 'visitor_email_list',
    value_text: 'Unapproved personal data',
    evidence_status: 'owner_confirmed',
    source_type: 'owner_statement',
    consent_scope: 'internal_only'
  });
  assert.equal(unknownKey.ok, false);
});

test('owner evidence rejects oversized facts and invalid scope', () => {
  const oversized = validateEvidenceInput({
    fact_key: 'computer_needs',
    value_text: 'x'.repeat(1201),
    evidence_status: 'owner_confirmed',
    source_type: 'owner_statement',
    consent_scope: 'companion_public'
  });
  assert.equal(oversized.ok, false);
  const invalidScope = validateEvidenceInput({
    fact_key: 'computer_needs',
    value_text: 'A suitable computer is needed.',
    evidence_status: 'owner_confirmed',
    source_type: 'owner_statement',
    consent_scope: 'everyone'
  });
  assert.equal(invalidScope.ok, false);
});

test('only explicitly public non-unknown evidence reaches the Companion', () => {
  const rows = publicEvidenceRows([
    {fact_key:'computer_ownership',value_text:'No computer owned',evidence_status:'owner_confirmed',consent_scope:'companion_public'},
    {fact_key:'backup_power_status',value_text:'Unknown',evidence_status:'unknown',consent_scope:'internal_only'},
    {fact_key:'power_station',value_text:'Unknown',evidence_status:'unknown',consent_scope:'companion_public'},
    {fact_key:'reply_availability',value_text:'Replies when possible',evidence_status:'owner_confirmed',consent_scope:'internal_only'}
  ]);
  assert.deepEqual(rows.map(row=>row.fact_key), ['computer_ownership']);
});

test('outcome events require an allowed type and evidence quality', () => {
  const valid = validateOutcomeInput({
    outcome_type:'goods_received',
    evidence_status:'verified',
    summary:'A compatible router was received and checked.',
    evidence_ref:'Private receipt retained by owner',
    occurred_at:'2026-12-15'
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.value.occurred_at, '2026-12-15');
  const invalidType = validateOutcomeInput({
    outcome_type:'donor_success_score',
    evidence_status:'verified',
    summary:'Made up success metric'
  });
  assert.equal(invalidType.ok, false);
});

test('outcome events reject personal contact data and excessive text', () => {
  const email = validateOutcomeInput({
    outcome_type:'opportunity_received',
    evidence_status:'owner_reported',
    summary:'Contacted donor at person@example.com'
  });
  assert.equal(email.ok, false);
  const phone = validateOutcomeInput({
    outcome_type:'support_received',
    evidence_status:'verified',
    summary:'Call me at +1 202 555 0189'
  });
  assert.equal(phone.ok, false);
  const oversized = validateOutcomeInput({
    outcome_type:'project_milestone',
    evidence_status:'owner_reported',
    summary:'x'.repeat(281)
  });
  assert.equal(oversized.ok, false);
});

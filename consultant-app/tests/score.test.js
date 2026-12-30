import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreLead } from '../src/lib/score.js';

test('sale matches the n8n test sheet scores', () => {
  assert.equal(scoreLead({ budget_lakh: 75, timeline: '1-3 months' }), 'Hot');
  assert.equal(scoreLead({ budget_lakh: 90, timeline: '6+ months' }), 'Warm');
  assert.equal(scoreLead({ budget_lakh: 40, timeline: 'Just exploring' }), 'Cold');
  assert.equal(scoreLead({ budget_lakh: '', timeline: '' }), 'Pending');
  assert.equal(scoreLead({ budget_lakh: 60, timeline: 'within 1 month' }), 'Hot');
  assert.equal(scoreLead({ budget_lakh: 59, timeline: '1-3 months' }), 'Warm');
});

test('rent scoring', () => {
  const now = new Date(2026, 11, 24, 15).getTime();
  assert.equal(scoreLead({ deal: 'rent', rent_k: 25, move_in: '2027-01-02' }, undefined, now), 'Hot');
  assert.equal(scoreLead({ deal: 'rent', rent_k: 25, move_in: '2027-02-15' }, undefined, now), 'Warm');
  assert.equal(scoreLead({ deal: 'rent', rent_k: 8, move_in: '2026-12-28' }, undefined, now), 'Warm');
  assert.equal(scoreLead({ deal: 'rent', rent_k: 8, move_in: '2027-03-01' }, undefined, now), 'Cold');
  assert.equal(scoreLead({ deal: 'rent', rent_k: null, move_in: '2027-01-02' }, undefined, now), 'Pending');
});

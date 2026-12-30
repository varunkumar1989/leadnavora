import test from 'node:test';
import assert from 'node:assert/strict';
import { parseWalkIn } from '../src/lib/walkin.js';

const NOW = new Date(2026, 11, 24, 15, 0);

test('rent walk-in', () => {
  const r = parseWalkIn('Ankit Verma, 98765 43210, 2BHK rent, 25 thousand, Sector 50, move in 5 jan, family', NOW);
  assert.equal(r.name, 'Ankit Verma');
  assert.equal(r.phone, '+919876543210');
  assert.equal(r.deal, 'rent');
  assert.equal(r.bhk, '2BHK');
  assert.equal(r.rent_k, 25);
  assert.equal(r.location, 'Sector 50');
  assert.equal(r.move_in, '2027-01-05');
  assert.equal(r.tenant_type, 'Family');
});

test('sale walk-in', () => {
  const r = parseWalkIn('Neha Gupta 9811122233 3 bhk buy 1.2 crore in Whitefield within 1 month', NOW);
  assert.equal(r.name, 'Neha Gupta');
  assert.equal(r.phone, '+919811122233');
  assert.equal(r.deal, 'sale');
  assert.equal(r.budget_lakh, 120);
  assert.equal(r.location, 'Whitefield');
  assert.equal(r.timeline, 'Within 1 month');
});

test('rent as a plain number', () => {
  const r = parseWalkIn('Rohit 9000012345 kiraya 18000 sector 62', NOW);
  assert.equal(r.deal, 'rent');
  assert.equal(r.rent_k, 18);
  assert.equal(r.location, 'Sector 62');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { normalisePhone, validate, buildPayload, TIMELINES, LOCATIONS } from '../src/lead.js';
import { scoreLead } from './score.js';

test('phone numbers', () => {
  assert.equal(normalisePhone('98765 43210'), '+919876543210');
  assert.equal(normalisePhone('+91 98765-43210'), '+919876543210');
  assert.equal(normalisePhone('12345'), null);
});

test('validation and consent', () => {
  const ok = { name: 'Test User', phone: '9876543210', budgetLakh: '90', location: LOCATIONS[0], timeline: '1-3 months', consent: true };
  assert.deepEqual(validate(ok), {});
  assert.ok(validate({ ...ok, consent: false }).consent);
});

test('every timeline choice scores the same way n8n does', () => {
  const base = { name: 'T', phone: '9876543210', budgetLakh: '90', location: LOCATIONS[0] };
  const scores = TIMELINES.map((t) => scoreLead({ budget_lakh: buildPayload({ ...base, timeline: t }, { SOURCE: 's', PROPERTY: 'p' }).budgetLakh, timeline: t }));
  assert.deepEqual(scores, ['Hot', 'Hot', 'Warm', 'Warm', 'Warm']);
});

test('a demo booking needs only name, phone and consent', () => {
  const demo = { name: 'Asha', phone: '9876543210', consent: true };
  assert.deepEqual(validate(demo, { demo: true }), {});
  assert.ok(validate(demo).budgetLakh);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { makeDemoData } from '../src/lib/demo.js';
import { logCall, setCallBack, bookVisit, optOut, addLead } from '../src/lib/actions.js';
import { parseWhen } from '../src/lib/when.js';
import { brokerStats } from '../src/lib/metrics.js';

const NOW = new Date(2026, 11, 24, 15, 0).getTime();
const fresh = () => makeDemoData(NOW);

test('demo data is made-up and each broker has its own leads', () => {
  const db = fresh();
  for (const l of db.leads) {
    assert.match(l.name, /\(test\)$/);
    assert.match(l.phone, /^\+91900000\d{4}$/);
    assert.ok(db.brokers.some((b) => b.id === l.broker_id));
  }
  assert.ok(db.leads.some((l) => l.deal === 'rent'));
  assert.ok(db.reminders.some((r) => !r.done_at && Date.parse(r.due_at) < NOW), 'has an overdue reminder');
  assert.ok(db.outbox.every((m) => ['simulated', 'scheduled'].includes(m.status)));
});

test('not connected: WhatsApp at once, retry in 2 h (sale) or 1 h (rent), final after 3 tries', () => {
  const db = fresh();
  const lead = db.leads.find((l) => l.deal === 'sale' && !l.no_whatsapp && l.status === 'new');
  const before = db.outbox.length;
  const res = logCall(db, lead, 'not_connected', NOW);
  assert.equal(db.outbox.length, before + 1);
  assert.equal(res.message.channel, 'whatsapp');
  assert.equal(res.message.template, 'missed_call');
  assert.equal(res.message.status, 'simulated');
  assert.equal(Date.parse(res.reminder.due_at), NOW + 2 * 3600e3);
  logCall(db, lead, 'busy', NOW + 2 * 3600e3);
  const open = db.reminders.filter((r) => r.lead_id === lead.id && !r.done_at);
  assert.equal(open.length, 1, 'old retry closed, one open');
  const last = logCall(db, lead, 'not_connected', NOW + 4 * 3600e3);
  assert.equal(last.message.template, 'missed_call_final');
  assert.equal(lead.status, 'nurture');
  assert.equal(db.reminders.filter((r) => r.lead_id === lead.id && !r.done_at).length, 0);

  const rent = db.leads.find((l) => l.deal === 'rent' && l.status === 'new');
  const rr = logCall(db, rent, 'not_connected', NOW);
  assert.equal(Date.parse(rr.reminder.due_at), NOW + 3600e3);
});

test('no WhatsApp on the number: SMS backup', () => {
  const db = fresh();
  const lead = db.leads[0];
  lead.no_whatsapp = true;
  const res = logCall(db, lead, 'not_connected', NOW);
  assert.equal(res.message.channel, 'sms');
});

test('late-night missed call waits for 9 AM', () => {
  const db = fresh();
  const lead = db.leads[0];
  const late = new Date(2026, 11, 24, 22, 30).getTime();
  const res = logCall(db, lead, 'not_connected', late);
  assert.equal(new Date(res.message.send_at).getHours(), 9);
  assert.equal(res.message.status, 'scheduled');
  assert.equal(new Date(res.reminder.due_at).getHours(), 9);
});

test('call-back at the time the customer asked', () => {
  const db = fresh();
  const lead = db.leads[0];
  logCall(db, lead, 'connected', NOW);
  const p = parseWhen('call me Monday 7 pm', new Date(NOW));
  const r = setCallBack(db, lead, p.at, 'call me Monday 7 pm', NOW);
  assert.equal(new Date(r.due_at).getDay(), 1);
  assert.equal(new Date(r.due_at).getHours(), 19);
  assert.ok(db.outbox.some((m) => m.lead_id === lead.id && m.template === 'callback_confirm'));
});

test('visit on any day queues confirmation and reminders', () => {
  const db = fresh();
  const lead = db.leads[0];
  const at = parseWhen('tuesday 4 pm', new Date(NOW)).at;
  bookVisit(db, lead, at, 'Sector 79 2BHK', NOW);
  const msgs = db.outbox.filter((m) => m.lead_id === lead.id && m.template.startsWith('visit'));
  assert.equal(msgs.length, 3);
  assert.equal(lead.status, 'visit_booked');
});

test('STOP cancels scheduled messages and blocks new ones', () => {
  const db = fresh();
  const lead = db.leads[0];
  bookVisit(db, lead, NOW + 3 * 864e5, 'Test flat', NOW);
  optOut(db, lead, NOW);
  assert.ok(db.outbox.filter((m) => m.lead_id === lead.id && m.status === 'scheduled').length === 0);
  const res = logCall(db, lead, 'not_connected', NOW);
  assert.equal(res.message, null);
});

test('walk-in lead only gets a message with consent', () => {
  const db = fresh();
  const a = addLead(db, 'sharma', { name: 'Test A', phone: '+919000009999', deal: 'rent', rent_k: 20, move_in: '2026-12-30', consent: true }, NOW);
  assert.equal(a.score, 'Hot');
  assert.ok(db.outbox.some((m) => m.lead_id === a.id));
  const b = addLead(db, 'sharma', { name: 'Test B', phone: '+919000009998', consent: false }, NOW);
  assert.ok(!db.outbox.some((m) => m.lead_id === b.id));
});

test('broker stats are per broker', () => {
  const db = fresh();
  const s = brokerStats(db, 'sharma', NOW);
  const u = brokerStats(db, 'urbannest', NOW);
  assert.equal(s.leads + u.leads + brokerStats(db, 'keystone', NOW).leads, db.leads.length);
  assert.ok(s.missedFollowed === null || (s.missedFollowed >= 0 && s.missedFollowed <= 1));
});

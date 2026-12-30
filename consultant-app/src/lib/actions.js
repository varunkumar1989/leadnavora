// Everything a broker can do, as plain functions on the data.
// Messages are only written to an outbox marked "simulated" or "scheduled";
// nothing here sends a WhatsApp, an SMS or makes a call.
import { scoreLead } from './score.js';
import { TEMPLATES } from './templates.js';
import { nextSendTime, label } from './when.js';

const HOUR = 3600e3;
let counter = 0;
const nid = (p) => `${p}-${Date.now().toString(36)}${(counter++).toString(36)}`;
const iso = (d) => new Date(d).toISOString();

export const brokerOf = (db, lead) => db.brokers.find((b) => b.id === lead.broker_id);
export const agentOf = (db, lead) => {
  const t = db.team.find((m) => m.id === lead.owner_id) || db.team.find((m) => m.broker_id === lead.broker_id);
  return t ? t.name.replace(' (owner)', '') : 'your broker';
};

export function addEvent(db, lead, kind, text, now = Date.now(), extra = {}) {
  db.events.push({ id: nid('E'), lead_id: lead.id, broker_id: lead.broker_id, at: iso(now), kind, text, ...extra });
}

export function queueMessage(db, lead, template, args = [], now = Date.now(), sendAt = now) {
  if (lead.opted_out) return null;
  const useSms = lead.no_whatsapp && template === 'missed_call';
  const key = useSms ? 'sms_missed_call' : template;
  const text = TEMPLATES[key](lead, brokerOf(db, lead).name, agentOf(db, lead), ...args);
  const when = nextSendTime(new Date(sendAt));
  const m = { id: nid('M'), lead_id: lead.id, broker_id: lead.broker_id, channel: useSms ? 'sms' : 'whatsapp', template: key, text, send_at: iso(when), status: when.getTime() <= now + 60e3 ? 'simulated' : 'scheduled' };
  db.outbox.push(m);
  return m;
}

export function addReminder(db, lead, dueAt, kind, note, now = Date.now()) {
  const r = { id: nid('R'), lead_id: lead.id, broker_id: lead.broker_id, due_at: iso(dueAt), kind, note, created_at: iso(now), done_at: null };
  db.reminders.push(r);
  return r;
}

export function closeOpen(db, lead, kinds, now = Date.now()) {
  for (const r of db.reminders) if (r.lead_id === lead.id && !r.done_at && kinds.includes(r.kind)) r.done_at = iso(now);
}

export const OUTCOMES = {
  connected: 'Connected',
  not_connected: 'Not connected',
  busy: 'Busy / cut the call',
  wrong_number: 'Wrong number',
};

// The broker taps what happened after a call.
export function logCall(db, lead, outcome, now = Date.now()) {
  addEvent(db, lead, 'call', `Called: ${OUTCOMES[outcome].toLowerCase()}`, now, { outcome });
  if (outcome === 'connected') {
    lead.call_tries = 0;
    lead.last_contact_at = iso(now);
    if (['new', 'trying'].includes(lead.status)) lead.status = 'contacted';
    closeOpen(db, lead, ['retry', 'call_back'], now);
    return { next: 'choose' };
  }
  if (outcome === 'wrong_number') {
    lead.status = 'invalid';
    closeOpen(db, lead, ['retry', 'call_back', 'visit'], now);
    return { next: 'none' };
  }
  // Not connected or busy: message straight away, retry later
  lead.call_tries = (lead.call_tries || 0) + 1;
  closeOpen(db, lead, ['retry'], now);
  if (lead.call_tries >= 3) {
    const m = queueMessage(db, lead, 'missed_call_final', [], now);
    lead.status = 'nurture';
    addEvent(db, lead, 'message', `Third call did not connect. Last-try ${m ? m.channel === 'sms' ? 'SMS' : 'WhatsApp' : 'message skipped (opted out)'}; lead moved to Nurture`, now);
    return { next: 'none', message: m };
  }
  const m = queueMessage(db, lead, 'missed_call', [], now);
  if (lead.status === 'new') lead.status = 'trying';
  const gap = lead.deal === 'rent' ? HOUR : 2 * HOUR;
  const due = nextSendTime(new Date(now + gap));
  const r = addReminder(db, lead, due, 'retry', `Try again: call ${lead.call_tries} of 3 did not connect`, now);
  addEvent(db, lead, 'message', `${m ? (m.channel === 'sms' ? 'SMS (no WhatsApp on this number)' : 'WhatsApp') + ' sent: who called and why' : 'No message: opted out'}; retry set for ${label(due)} (simulated)`, now);
  return { next: 'none', message: m, reminder: r };
}

export function setCallBack(db, lead, at, saidText, now = Date.now()) {
  closeOpen(db, lead, ['retry', 'call_back'], now);
  const r = addReminder(db, lead, at, 'call_back', saidText ? `Customer said "${saidText}"` : 'Call back', now);
  const m = queueMessage(db, lead, 'callback_confirm', [label(new Date(at))], now);
  addEvent(db, lead, 'reminder', `Call-back set for ${label(new Date(at))}; confirmation ${m ? 'WhatsApp' : 'skipped'} (simulated)`, now);
  return r;
}

export function bookVisit(db, lead, at, place, now = Date.now()) {
  const when = label(new Date(at));
  const v = { id: nid('V'), lead_id: lead.id, broker_id: lead.broker_id, at: iso(at), property: place, outcome: 'booked' };
  db.visits.push(v);
  lead.status = 'visit_booked';
  lead.last_contact_at = iso(now);
  closeOpen(db, lead, ['retry', 'call_back'], now);
  queueMessage(db, lead, 'visit_confirm', [when, place], now);
  const dayBefore = new Date(at); dayBefore.setDate(dayBefore.getDate() - 1); dayBefore.setHours(19, 0, 0, 0);
  if (dayBefore.getTime() > now) queueMessage(db, lead, 'visit_reminder', [when, place], now, dayBefore);
  const twoBefore = new Date(at).getTime() - 2 * HOUR;
  if (twoBefore > now) queueMessage(db, lead, 'visit_reminder', [when, place], now, twoBefore);
  addReminder(db, lead, Math.max(twoBefore, now), 'visit', `Site visit at ${place}`, now);
  addEvent(db, lead, 'visit', `Site visit booked for ${when}; confirmation and reminders queued (simulated)`, now);
  return v;
}

export function markVisit(db, visit, outcome, now = Date.now()) {
  visit.outcome = outcome;
  const lead = db.leads.find((l) => l.id === visit.lead_id);
  if (outcome === 'visited') lead.status = 'visited';
  if (outcome === 'no_show') lead.status = 'contacted';
  closeOpen(db, lead, ['visit'], now);
  addEvent(db, lead, 'visit', `Visit marked ${outcome.replace('_', '-')}`, now);
}

export function notInterested(db, lead, reason, now = Date.now()) {
  lead.status = 'lost';
  closeOpen(db, lead, ['retry', 'call_back', 'visit'], now);
  addEvent(db, lead, 'status', `Not interested${reason ? `: ${reason}` : ''}`, now);
}

export function addNote(db, lead, text, now = Date.now()) {
  addEvent(db, lead, 'note', text, now);
}

export function completeReminder(db, rem, now = Date.now()) {
  rem.done_at = iso(now);
}

export function moveReminder(db, rem, at) {
  rem.due_at = iso(at);
  rem.notified = false;
}

export function optOut(db, lead, now = Date.now()) {
  lead.opted_out = true;
  lead.status = 'lost';
  closeOpen(db, lead, ['retry', 'call_back', 'visit'], now);
  for (const m of db.outbox) if (m.lead_id === lead.id && m.status === 'scheduled') m.status = 'cancelled';
  addEvent(db, lead, 'status', 'Asked to stop messages (STOP). All scheduled messages cancelled.', now);
}

export function addLead(db, brokerId, fields, now = Date.now()) {
  const lead = {
    id: nid('L'), broker_id: brokerId, deal: fields.deal || 'sale', received_at: iso(now),
    source: fields.source || 'Walk-in', name: fields.name || 'New lead', phone: fields.phone || '',
    bhk: fields.bhk || '', property: fields.property || '', location: fields.location || '',
    budget_lakh: fields.budget_lakh ?? null, timeline: fields.timeline || '',
    rent_k: fields.rent_k ?? null, move_in: fields.move_in || '', tenant_type: fields.tenant_type || '',
    first_reply_at: iso(now + 60e3), owner_id: db.team.find((m) => m.broker_id === brokerId)?.id || null,
    status: 'new', last_contact_at: null, call_tries: 0, consent_source: fields.consent ? 'Told the broker in person (walk-in)' : '', opted_out: false, no_whatsapp: false,
  };
  lead.score = scoreLead(lead, undefined, now);
  db.leads.unshift(lead);
  addEvent(db, lead, 'received', `Lead added by the broker (${lead.source})`, now);
  if (fields.consent) {
    queueMessage(db, lead, 'greeting', [], now);
    addEvent(db, lead, 'message', 'Greeting and questions sent on WhatsApp (simulated)', now);
  }
  return lead;
}

export function rescore(db, lead, now = Date.now()) {
  lead.score = scoreLead(lead, undefined, now);
}

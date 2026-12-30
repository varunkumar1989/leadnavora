// Made-up brokers and leads for the demo. Every name and phone number is fictional.
import { scoreLead } from './score.js';
import { TEMPLATES } from './templates.js';
import { nextSendTime } from './when.js';
import { toDateStr } from './walkin.js';

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export const BROKERS = [
  { id: 'sharma', name: 'Sharma Realty (demo)', city: 'Gurugram', focus: 'Sale', plan: 'Pilot', pilot_start_days_ago: 9, last_login_hours: 2 },
  { id: 'urbannest', name: 'UrbanNest Rentals (demo)', city: 'Noida', focus: 'Rent', plan: 'Pilot', pilot_start_days_ago: 6, last_login_hours: 20 },
  { id: 'keystone', name: 'Keystone Homes (demo)', city: 'Gurugram', focus: 'Sale and rent', plan: 'Pilot', pilot_start_days_ago: 12, last_login_hours: 98 },
];

export const TEAM = [
  { id: 'sharma-1', broker_id: 'sharma', name: 'Rahul (owner)' },
  { id: 'sharma-2', broker_id: 'sharma', name: 'Priya' },
  { id: 'urbannest-1', broker_id: 'urbannest', name: 'Imran (owner)' },
  { id: 'urbannest-2', broker_id: 'urbannest', name: 'Sana' },
  { id: 'keystone-1', broker_id: 'keystone', name: 'Vikas (owner)' },
];

const FIRST = ['Aarav', 'Neha', 'Rohit', 'Sneha', 'Karan', 'Pooja', 'Vikram', 'Ananya', 'Rahul', 'Divya', 'Sameer', 'Kavya', 'Manish', 'Ritu', 'Aditya', 'Meera', 'Nikhil', 'Isha', 'Suresh', 'Tanvi', 'Gaurav', 'Shreya', 'Amit', 'Nisha', 'Deepak', 'Riya', 'Harsh', 'Lata', 'Mohit', 'Simran', 'Yash', 'Payal', 'Ankit', 'Jyoti', 'Varsha', 'Tarun'];
const LAST = ['Sharma', 'Iyer', 'Reddy', 'Gupta', 'Nair', 'Patel', 'Rao', 'Menon', 'Singh', 'Joshi', 'Khan', 'Verma'];
const SALE_SOURCES = ['Facebook Lead Ad', 'Click-to-WhatsApp ad', '99acres email', 'MagicBricks email', 'Website form'];
const RENT_SOURCES = ['NoBroker email', 'Housing.com email', 'MagicBricks email', 'Click-to-WhatsApp ad', 'Walk-in'];
const PROJECTS = { sharma: ['LeadNavora AI Residences, Tower A', 'LeadNavora AI Residences, Sky Villa', 'Sector 79 resale 3BHK'], keystone: ['LeadNavora AI Residences, Tower B', 'Sohna Road resale 2BHK'] };
const LOCS = { sharma: ['Sector 79', 'Sector 65', 'Golf Course Ext Road', 'Dwarka Expressway'], urbannest: ['Sector 50', 'Sector 62', 'Sector 75', 'Sector 137'], keystone: ['Sohna Road', 'Sector 49', 'South City 2'] };
const BUDGETS = [45, 55, 60, 75, 85, 95, 120, 150];
const TIMES = ['Within 1 month', '1-3 months', '3-6 months', '6+ months', 'Just exploring'];
const RENTS = [9, 14, 18, 22, 25, 32, 40];
const TENANTS = ['Family', 'Working professionals', 'Bachelors'];

const iso = (ms) => new Date(ms).toISOString();
const pick = (r, a) => a[Math.floor(r() * a.length)];
const HOUR = 3600e3;
const DAY = 24 * HOUR;

export function makeDemoData(now = Date.now()) {
  const r = rng(20261225);
  const db = { brokers: BROKERS.map((b) => ({ ...b, last_login_at: iso(now - b.last_login_hours * HOUR), pilot_start: iso(now - b.pilot_start_days_ago * DAY) })), team: TEAM, leads: [], events: [], reminders: [], visits: [], outbox: [] };
  let n = 0;
  const ev = (lead, atMs, kind, text, extra = {}) => db.events.push({ id: `E-${db.events.length + 1}`, lead_id: lead.id, broker_id: lead.broker_id, at: iso(Math.min(atMs, now - 60e3)), kind, text, ...extra });
  const msg = (lead, atMs, template, text, channel = 'whatsapp') => db.outbox.push({ id: `M-${db.outbox.length + 1}`, lead_id: lead.id, broker_id: lead.broker_id, channel, template, text, send_at: iso(nextSendTime(new Date(atMs)).getTime()), status: atMs < now ? 'simulated' : 'scheduled' });
  const rem = (lead, dueMs, kind, note, done) => db.reminders.push({ id: `R-${db.reminders.length + 1}`, lead_id: lead.id, broker_id: lead.broker_id, due_at: iso(dueMs), kind, note, created_at: iso(Math.min(dueMs - 2 * HOUR, now - 60e3)), done_at: done ? iso(Math.min(dueMs + 10 * 60e3, now - 60e3)) : null });

  const plan = [['sharma', 'sale', 14], ['urbannest', 'rent', 12], ['keystone', 'sale', 5], ['keystone', 'rent', 4]];
  for (const [bid, deal, count] of plan) {
    const broker = db.brokers.find((b) => b.id === bid);
    const agent = TEAM.find((t) => t.broker_id === bid).name.replace(' (owner)', '');
    for (let i = 0; i < count; i++) {
      n += 1;
      const fresh = i < 2;
      const receivedMs = fresh ? now - (20 + i * 70) * 60e3 : now - Math.floor(r() * 11 * DAY) - 2 * HOUR;
      const answered = fresh ? i === 0 : r() < 0.75;
      const lead = {
        id: `L-${String(n).padStart(3, '0')}`, broker_id: bid, deal,
        received_at: iso(receivedMs),
        source: pick(r, deal === 'rent' ? RENT_SOURCES : SALE_SOURCES),
        name: `${FIRST[(n - 1) % FIRST.length]} ${pick(r, LAST)} (test)`,
        phone: `+91900000${String(2000 + n).slice(-4)}`,
        bhk: pick(r, ['2BHK', '3BHK', deal === 'rent' ? '1BHK' : '4BHK']),
        property: deal === 'sale' ? pick(r, PROJECTS[bid] || PROJECTS.sharma) : '',
        location: answered ? pick(r, LOCS[bid]) : '',
        budget_lakh: deal === 'sale' && answered ? (fresh ? 90 : pick(r, BUDGETS)) : null,
        timeline: deal === 'sale' && answered ? (fresh ? '1-3 months' : pick(r, TIMES)) : '',
        rent_k: deal === 'rent' && answered ? (fresh ? 28 : pick(r, RENTS)) : null,
        move_in: deal === 'rent' && answered ? toDateStr(new Date(now + (fresh ? 6 : Math.floor(r() * 50) - 3) * DAY)) : '',
        tenant_type: deal === 'rent' && answered ? pick(r, TENANTS) : '',
        first_reply_at: iso(receivedMs + (1 + Math.floor(r() * 3)) * 60e3),
        owner_id: null, status: 'new', last_contact_at: null, call_tries: 0,
        consent_source: 'Enquiry form or first WhatsApp message (demo)', opted_out: false, no_whatsapp: n % 11 === 0,
      };
      lead.score = scoreLead(lead, undefined, now);
      db.leads.push(lead);
      ev(lead, receivedMs, 'received', `Lead arrived from ${lead.source}`);
      msg(lead, Date.parse(lead.first_reply_at), 'greeting', TEMPLATES.greeting(lead, broker.name, agent));
      ev(lead, Date.parse(lead.first_reply_at), 'message', 'Greeting and questions sent on WhatsApp (simulated)');
      if (answered) ev(lead, Date.parse(lead.first_reply_at) + 20 * 60e3, 'answered', deal === 'rent' ? `Rent ₹${lead.rent_k}k, ${lead.location}, move-in ${lead.move_in}` : `Budget ${lead.budget_lakh} lakh, ${lead.location}, ${lead.timeline}`);
      if (fresh) continue;

      const ageDays = (now - receivedMs) / DAY;
      lead.owner_id = TEAM.find((t) => t.broker_id === bid).id;
      const callMs = receivedMs + (1 + r() * 3) * HOUR;
      const roll = r();
      if (roll < 0.3) {
        // Missed first call, auto message went out, retry pending or done
        lead.call_tries = 1;
        ev(lead, callMs, 'call', 'Called: not connected', { outcome: 'not_connected' });
        msg(lead, callMs + 60e3, lead.no_whatsapp ? 'sms_missed_call' : 'missed_call', (lead.no_whatsapp ? TEMPLATES.sms_missed_call : TEMPLATES.missed_call)(lead, broker.name, agent), lead.no_whatsapp ? 'sms' : 'whatsapp');
        lead.status = 'trying';
        const due = Math.round((ageDays < 1.2 ? now - 40 * 60e3 : now + (2 + Math.floor(r() * 20)) * HOUR) / (15 * 60e3)) * 15 * 60e3;
        rem(lead, due, 'retry', 'Try the call again (last call did not connect)', false);
      } else if (roll < 0.8) {
        ev(lead, callMs, 'call', 'Called: connected', { outcome: 'connected' });
        lead.status = 'contacted';
        lead.last_contact_at = iso(callMs);
        const choice = r();
        if (choice < 0.45) {
          // Customer asked for a call-back at their own time
          const phrases = ['tomorrow 6 PM', 'Monday evening', 'after 7 tonight', 'Saturday 11 AM', 'Wednesday after lunch', 'in 2 hours'];
          const raw = [now - 25 * 60e3, now + 3 * HOUR, now + 26 * HOUR, now + 2 * DAY + 2 * HOUR, now - 2 * DAY, now + 5 * HOUR][Math.floor(r() * 6)] + Math.floor(r() * 8) * 15 * 60e3;
          const dueMs = Math.round(raw / (15 * 60e3)) * 15 * 60e3;
          const isDone = dueMs < now - DAY;
          rem(lead, dueMs, 'call_back', `Customer said "${pick(r, phrases)}"`, isDone);
          msg(lead, callMs + 60e3, 'callback_confirm', TEMPLATES.callback_confirm(lead, broker.name, agent, new Date(dueMs).toLocaleString('en-IN', { weekday: 'short', hour: 'numeric', minute: '2-digit' })));
          ev(lead, callMs + 60e3, 'reminder', 'Call-back reminder set at the customer\'s time');
        } else {
          const visitAt = new Date(receivedMs + (1 + Math.floor(r() * 7)) * DAY);
          visitAt.setHours(deal === 'rent' ? 18 : 11 + Math.floor(r() * 5), 0, 0, 0);
          const past = visitAt.getTime() < now;
          const outcome = past ? (r() < 0.75 ? 'visited' : 'no_show') : 'booked';
          const place = deal === 'rent' ? `${lead.bhk} flat, ${lead.location || 'Sector 50'}` : lead.property;
          db.visits.push({ id: `V-${db.visits.length + 1}`, lead_id: lead.id, broker_id: bid, at: visitAt.toISOString(), property: place, outcome });
          lead.status = outcome === 'visited' ? 'visited' : outcome === 'no_show' ? 'contacted' : 'visit_booked';
          const when = visitAt.toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
          msg(lead, callMs + 60e3, 'visit_confirm', TEMPLATES.visit_confirm(lead, broker.name, agent, when, place));
          msg(lead, visitAt.getTime() - 2 * HOUR, 'visit_reminder', TEMPLATES.visit_reminder(lead, broker.name, agent, when, place));
          rem(lead, visitAt.getTime() - 2 * HOUR, 'visit', `Site visit at ${place}`, past);
          ev(lead, callMs + 60e3, 'visit', `Site visit booked for ${when}`);
        }
      } else if (roll < 0.9) {
        ev(lead, callMs, 'call', 'Called: not interested', { outcome: 'connected' });
        lead.status = 'lost';
      }
    }
  }
  // One visit today for Sharma Realty, so Today always shows one
  const s = db.leads.find((l) => l.broker_id === 'sharma' && l.status === 'visit_booked');
  if (s) {
    const v = db.visits.find((x) => x.lead_id === s.id);
    const at = new Date(now); at.setHours(Math.max(new Date(now).getHours() + 2, 17), 30, 0, 0);
    v.at = at.toISOString();
  }
  if (s) {
    const v = db.visits.find((x) => x.lead_id === s.id);
    const rv = db.reminders.find((x) => x.lead_id === s.id && x.kind === 'visit');
    if (rv) { rv.due_at = iso(Date.parse(v.at) - 2 * HOUR); rv.done_at = null; }
  }
  // Each consultant has one overdue call-back, so Today always shows the red card
  for (const b of db.brokers) {
    const open = db.reminders.filter((x) => x.broker_id === b.id && x.kind === 'call_back' && !x.done_at);
    if (open.length && !open.some((x) => Date.parse(x.due_at) < now)) open[0].due_at = iso(Math.floor((now - 35 * 60e3) / (15 * 60e3)) * 15 * 60e3);
  }
  // Future call-backs fall between 10 AM and 8 PM, as a customer would ask
  for (const x of db.reminders) {
    const t = Date.parse(x.due_at);
    if (x.kind !== 'call_back' || x.done_at || t < now) continue;
    const d = new Date(t);
    if (d.getHours() >= 20) { d.setDate(d.getDate() + 1); d.setHours(11, 0, 0, 0); }
    else if (d.getHours() < 10) d.setHours(11, 0, 0, 0);
    x.due_at = iso(d.getTime());
  }
  // What the customer said matches the reminder time
  const phrase = (ms) => {
    const d = new Date(ms); const n = new Date(now);
    const t = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }).replace(':00', '');
    const days = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date(n).setHours(0, 0, 0, 0)) / DAY);
    if (days === 0) return `call me today at ${t}`;
    if (days === 1) return `call me tomorrow ${t}`;
    if (days > 1) return `call me ${d.toLocaleDateString('en-IN', { weekday: 'long' })} ${t}`;
    return `call me at ${t}`;
  };
  for (const x of db.reminders) if (x.kind === 'call_back') x.note = `Customer said "${phrase(Date.parse(x.due_at))}"`;
  db.leads.sort((a, b) => Date.parse(b.received_at) - Date.parse(a.received_at));
  return db;
}

import React from 'react';
import { sameDay, when } from '../lib/format.js';
import { Link } from '../components/ui.jsx';

// The WhatsApp message the consultant gets at 9 AM (and 8 PM). Shown, never sent.
export function buildSummary(db, broker, now = Date.now()) {
  const open = db.reminders.filter((r) => !r.done_at);
  const overdue = open.filter((r) => Date.parse(r.due_at) < now);
  const today = open.filter((r) => Date.parse(r.due_at) >= now && sameDay(r.due_at, now)).sort((a, b) => Date.parse(a.due_at) - Date.parse(b.due_at));
  const hot = db.leads.filter((l) => l.score === 'Hot' && l.status === 'new');
  const visits = db.visits.filter((v) => sameDay(v.at, now) && v.outcome === 'booked');
  const quiet = db.leads.filter((l) => !['lost', 'invalid', 'visited'].includes(l.status) && l.last_contact_at && now - Date.parse(l.last_contact_at) > 3 * 864e5);
  const name = (id) => db.leads.find((l) => l.id === id)?.name.replace(' (test)', '') || '';
  const t = (iso) => new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  const lines = [
    `Good morning ${(db.team[0]?.name || broker.name).replace(' (owner)', '').replace(' (demo)', '')}, here is your LeadNavora AI day for ${broker.name.replace(' (demo)', '')}:`,
    '',
    `🔴 Overdue call-backs: ${overdue.length}${overdue.length ? ` (${overdue.slice(0, 3).map((r) => name(r.lead_id)).join(', ')})` : ''}`,
    `📞 Calls due today: ${today.length}${today.length ? `\n${today.slice(0, 4).map((r) => `   • ${t(r.due_at)} ${name(r.lead_id)}`).join('\n')}` : ''}`,
    `🔥 New Hot leads: ${hot.length}${hot.length ? ` (${hot.slice(0, 3).map((l) => l.name.replace(' (test)', '')).join(', ')})` : ''}`,
    `🏠 Site visits today: ${visits.length}${visits.length ? `\n${visits.map((v) => `   • ${t(v.at)} ${name(v.lead_id)}, ${v.property}`).join('\n')}` : ''}`,
    `⏳ No touch for 3+ days: ${quiet.length}`,
    '',
    'Open your Today list: (app link)',
  ];
  return lines.join('\n');
}

export default function Summary({ db, broker }) {
  return (
    <>
      <Link to="" className="back">Today</Link>
      <h1 className="h2">The 9 AM summary</h1>
      <p className="lede small">Every morning at 9 the consultant gets this on WhatsApp, built from their own list. A shorter one comes at 8 PM with what is still open.</p>
      <div className="phone">
        <div className="phone-top">LeadNavora AI · Business account</div>
        <div className="bubble-wrap in"><div className="bubble pre">{buildSummary(db, broker)}</div><div className="bubble-foot">9:00 AM · Test mode: shown here, not sent</div></div>
      </div>
      <p className="fine">Generated {when(new Date().toISOString())} from the demo data.</p>
    </>
  );
}

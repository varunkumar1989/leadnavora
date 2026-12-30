import React from 'react';
import { LeadRow, ContactButtons, Empty, Link } from '../components/ui.jsx';
import { sameDay, when, until, REMINDER_KIND } from '../lib/format.js';
import { go } from '../lib/nav.js';

export default function Today({ db, broker }) {
  const first = (db.team[0]?.name || broker?.name || '').replace(' (owner)', '').replace(' (demo)', '');
  const now = Date.now();
  const open = db.reminders.filter((r) => !r.done_at).sort((a, b) => Date.parse(a.due_at) - Date.parse(b.due_at));
  const overdue = open.filter((r) => Date.parse(r.due_at) < now);
  const dueToday = open.filter((r) => Date.parse(r.due_at) >= now && sameDay(r.due_at, now));
  const callNow = db.leads.filter((l) => l.score === 'Hot' && l.status === 'new' && !l.opted_out);
  const visitsToday = db.visits.filter((v) => sameDay(v.at, now) && v.outcome === 'booked');
  const lead = (id) => db.leads.find((l) => l.id === id);
  const remRow = (r) => {
    const l = lead(r.lead_id);
    return l && <LeadRow key={r.id} lead={l} sub={`${REMINDER_KIND[r.kind]} · ${when(r.due_at)} (${until(r.due_at, now)}) · ${r.note}`} extra={<ContactButtons lead={l} onCall={() => go('lead', l.id)} />} />;
  };
  const hour = new Date(now).getHours();

  return (
    <>
      <section className="hero">
        <p className="eyebrow">{broker?.name.replace(' (demo)', '')} · {new Date(now).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <h1 className="h1">Good {hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'}, <em>{first}</em></h1>
        <p className="lede">{overdue.length + dueToday.length} call{overdue.length + dueToday.length === 1 ? '' : 's'} to make today, {callNow.length} new Hot lead{callNow.length === 1 ? '' : 's'}, {visitsToday.length} visit{visitsToday.length === 1 ? '' : 's'}.</p>
        <Link to="summary" className="btn ghost sm">See the 9 AM WhatsApp summary</Link>
      </section>
      <div className="cards">
        <a className={`card ${overdue.length ? 'card-late' : ''}`} href="#overdue"><b>{overdue.length}</b><span>Overdue</span></a>
        <a className="card" href="#due"><b>{dueToday.length}</b><span>Due later today</span></a>
        <a className="card card-hot" href="#hot"><b>{callNow.length}</b><span>New Hot leads</span></a>
        <a className="card" href="#visits-today"><b>{visitsToday.length}</b><span>Visits today</span></a>
      </div>
      <h2 id="overdue">Overdue</h2>
      {overdue.length ? overdue.map(remRow) : <Empty>Nothing overdue.</Empty>}
      <h2 id="due">Due later today</h2>
      {dueToday.length ? dueToday.map(remRow) : <Empty>No more call-backs today.</Empty>}
      <h2 id="hot">New Hot leads to call</h2>
      {callNow.length ? callNow.map((l) => <LeadRow key={l.id} lead={l} extra={<ContactButtons lead={l} onCall={() => go('lead', l.id)} />} />) : <Empty>No new Hot lead is waiting.</Empty>}
      <h2 id="visits-today">Visits today</h2>
      {visitsToday.length ? visitsToday.map((v) => (
        <Link key={v.id} to="lead" arg={v.lead_id} className="row">
          <div className="row-main"><div className="row-title">{when(v.at)} · {lead(v.lead_id)?.name}</div><div className="row-sub">{v.property}</div></div>
        </Link>
      )) : <Empty>No site visits today.</Empty>}
    </>
  );
}

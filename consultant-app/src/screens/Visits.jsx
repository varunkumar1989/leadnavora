import React from 'react';
import { Empty, Link } from '../components/ui.jsx';
import { dayLabel, when, OUTCOME } from '../lib/format.js';
import { markVisit } from '../lib/actions.js';

export default function Visits({ db, act }) {
  const now = Date.now();
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const upcoming = db.visits.filter((v) => Date.parse(v.at) >= start.getTime()).sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  const past = db.visits.filter((v) => Date.parse(v.at) < start.getTime()).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const lead = (id) => db.leads.find((l) => l.id === id);
  const days = [...new Set(upcoming.map((v) => dayLabel(v.at)))];
  const row = (v) => (
    <div key={v.id} className="row">
      <Link to="lead" arg={v.lead_id} className="row-main">
        <div className="row-title">{when(v.at)} · {lead(v.lead_id)?.name}</div>
        <div className="row-sub">{v.property} · {OUTCOME[v.outcome]}</div>
      </Link>
      {v.outcome === 'booked' && Date.parse(v.at) <= now + 864e5 && (
        <div className="mini">
          <button className="btn gold xs" onClick={() => act((d) => markVisit(d, d.visits.find((x) => x.id === v.id), 'visited'))}>Visited</button>
          <button className="btn ghost xs" onClick={() => act((d) => markVisit(d, d.visits.find((x) => x.id === v.id), 'no_show'))}>No-show</button>
        </div>
      )}
    </div>
  );
  return (
    <>
      <h1 className="h2">Site visits</h1>
      <h2>Coming up</h2>
      {days.length ? days.map((d) => <section key={d}><h3>{d}</h3>{upcoming.filter((v) => dayLabel(v.at) === d).map(row)}</section>) : <Empty>No visits booked yet.</Empty>}
      <h2>Past visits</h2>
      {past.length ? past.map(row) : <Empty>No past visits.</Empty>}
    </>
  );
}

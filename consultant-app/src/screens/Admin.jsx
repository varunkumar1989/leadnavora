import React from 'react';
import { brokerStats, healthFlags, pilotDay } from '../lib/metrics.js';
import { pct, ago } from '../lib/format.js';

export default function Admin({ full, switchTo }) {
  const rows = full.brokers.map((b) => ({ b, s: brokerStats(full, b.id) }));
  const total = rows.reduce((a, { s }) => ({ leads: a.leads + s.leads, msgs: a.msgs + s.messages, visits: a.visits + s.visitsBooked }), { leads: 0, msgs: 0, visits: 0 });
  return (
    <>
      <p className="eyebrow">Varun · admin view</p>
      <h1 className="h2">All consultants in the pilot</h1>
      <p className="lede small">Each consultant sees only their own leads. You see their numbers, so you can call anyone who is slipping.</p>
      <div className="cards">
        <div className="card"><b>{rows.length}</b><span>Consultants</span></div>
        <div className="card"><b>{total.leads}</b><span>Leads</span></div>
        <div className="card"><b>{total.visits}</b><span>Visits booked</span></div>
        <div className="card"><b>{total.msgs}</b><span>Messages (test)</span></div>
      </div>
      {rows.map(({ b, s }) => {
        const flags = healthFlags(b, s);
        return (
          <section key={b.id} className={`panel ${flags.length ? 'flagged' : ''}`}>
            <div className="admin-head">
              <div><h3>{b.name}</h3><p className="fine">{b.city} · {b.focus} · pilot day {pilotDay(b)} of 30 · last login {ago(b.last_login_at)}</p></div>
              <button className="btn ghost xs" onClick={() => switchTo(b.id)}>Open as consultant</button>
            </div>
            <div className="stats compact">
              <div className="stat"><span>Leads</span><b>{s.leads}</b></div>
              <div className="stat"><span>First reply</span><b>{s.medianReplyMin == null ? 'n/a' : `${s.medianReplyMin.toFixed(0)}m`}</b></div>
              <div className="stat"><span>Missed calls followed</span><b>{pct(s.missedFollowed)}</b></div>
              <div className="stat"><span>Overdue</span><b>{s.overdue}</b></div>
              <div className="stat"><span>Visits / 100</span><b>{s.visitsPer100 == null ? 'n/a' : s.visitsPer100.toFixed(0)}</b></div>
              <div className="stat"><span>Days active</span><b>{s.activeDays}/7</b></div>
            </div>
            {flags.length > 0 && <p className="warn">{flags.join(' · ')}</p>}
          </section>
        );
      })}
    </>
  );
}

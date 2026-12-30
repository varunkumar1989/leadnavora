import React from 'react';
import { brokerStats, pilotDay } from '../lib/metrics.js';
import { pct } from '../lib/format.js';

export default function Results({ full, broker }) {
  const s = brokerStats(full, broker.id);
  const items = [
    ['Median first reply', s.medianReplyMin == null ? 'n/a' : `${s.medianReplyMin.toFixed(0)} min`, 'Target under 5 minutes'],
    ['Missed calls followed up', pct(s.missedFollowed), `${s.missed} missed calls`],
    ['Reminders done on time', pct(s.remindersOnTime), `${s.overdue} overdue now`],
    ['Visits per 100 leads', s.visitsPer100 == null ? 'n/a' : s.visitsPer100.toFixed(0), `${s.visitsBooked} booked, ${s.visitsDone} done`],
    ['Calls connected', pct(s.connectRate), `${s.calls} calls logged`],
    ['Days active this week', `${s.activeDays} of 7`, 'Target 5 or more'],
  ];
  return (
    <>
      <p className="eyebrow">Free pilot · day {pilotDay(broker)} of 30</p>
      <h1 className="h2">Your results</h1>
      <p className="lede small">{s.leads} leads ({s.rent} rentals), {s.hot} Hot. These are the numbers we review together every Saturday.</p>
      <div className="stats">
        {items.map(([k, v, n]) => <div key={k} className="stat"><span>{k}</span><b>{v}</b><small>{n}</small></div>)}
      </div>
    </>
  );
}

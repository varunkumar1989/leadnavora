import React, { useState } from 'react';
import { LeadRow, Empty } from '../components/ui.jsx';
import Mic from '../components/Mic.jsx';
import { STATUS } from '../lib/format.js';

const SCORES = ['All', 'Hot', 'Warm', 'Cold', 'Pending'];

// "hot rent leads in sector 50" -> deal Rent, score Hot, text "sector 50"
function fromSpeech(t) {
  const s = t.toLowerCase();
  const score = SCORES.find((x) => x !== 'All' && s.includes(x.toLowerCase()));
  const deal = /\brent|kiraya|rental/.test(s) ? 'rent' : /\bsale|buy/.test(s) ? 'sale' : null;
  const text = s.replace(/\b(hot|warm|cold|pending|rent|rental|kiraya|sale|buy|leads?|show|me|in|the|all)\b/g, ' ').replace(/\s+/g, ' ').trim();
  return { score, deal, text };
}

export default function Leads({ db, user, full }) {
  const [score, setScore] = useState('All');
  const [deal, setDeal] = useState('all');
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');
  const brokerName = (id) => full.brokers.find((b) => b.id === id)?.name;
  const rows = db.leads.filter((l) =>
    (score === 'All' || l.score === score) && (deal === 'all' || l.deal === deal) && (status === 'All' || l.status === status) &&
    (!q || `${l.name} ${l.location} ${l.property} ${l.phone} ${l.bhk}`.toLowerCase().includes(q.toLowerCase())));

  return (
    <>
      <div className="search">
        <input value={q} placeholder="Search name, area, phone" onChange={(e) => setQ(e.target.value)} />
        <Mic title="Search by voice" onText={(t) => { const p = fromSpeech(t); if (p.score) setScore(p.score); if (p.deal) setDeal(p.deal); setQ(p.text); }} />
      </div>
      <div className="chips">
        {[['all', 'Sale + Rent'], ['sale', 'Sale'], ['rent', 'Rent']].map(([k, v]) => (
          <button key={k} className={`chip ${deal === k ? 'on' : ''}`} onClick={() => setDeal(k)}>{v}</button>
        ))}
      </div>
      <div className="chips">
        {SCORES.map((s) => (
          <button key={s} className={`chip ${score === s ? 'on' : ''}`} onClick={() => setScore(s)}>
            {s} {s === 'All' ? db.leads.length : db.leads.filter((l) => l.score === s).length}
          </button>
        ))}
      </div>
      <div className="filters">
        <label>Stage <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>All</option>{Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select></label>
      </div>
      {rows.length ? rows.map((l) => <LeadRow key={l.id} lead={l} extra={user === 'admin' ? <div className="row-sub gold-t">{brokerName(l.broker_id)}</div> : null} />) : <Empty>No leads match.</Empty>}
    </>
  );
}

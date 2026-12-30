import React, { useState } from 'react';
import Mic from '../components/Mic.jsx';
import { parseWalkIn } from '../lib/walkin.js';
import { addLead } from '../lib/actions.js';
import { TIMELINES, TENANT_TYPES } from '../lib/score.js';
import { go } from '../lib/nav.js';

const EMPTY = { deal: 'sale', name: '', phone: '', bhk: '', location: '', budget_lakh: '', timeline: '', rent_k: '', move_in: '', tenant_type: '', source: 'Walk-in', consent: false };

export default function AddLead({ act, user }) {
  const [f, setF] = useState(EMPTY);
  const [heard, setHeard] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  function fromVoice(t) {
    setHeard(t);
    const p = parseWalkIn(t);
    setF((cur) => ({ ...cur, ...Object.fromEntries(Object.entries(p).map(([k, v]) => [k, String(v)])) }));
  }
  function save(e) {
    e.preventDefault();
    const num = (v) => (v === '' ? null : Number(v));
    const lead = act((d) => addLead(d, user, { ...f, budget_lakh: num(f.budget_lakh), rent_k: num(f.rent_k) }));
    go('lead', lead.id);
  }
  return (
    <form onSubmit={save}>
      <h1 className="h2">Add a lead</h1>
      <section className="panel gold-edge">
        <h3>Speak the lead's details</h3>
        <p className="fine">Say it the way you'd write it, for example: "Ankit Verma, 98765 43210, 2BHK rent, 25 thousand, Sector 50, move in 5 Jan, family".</p>
        <div className="search">
          <input value={heard} placeholder="Or type it here in one line" onChange={(e) => setHeard(e.target.value)} onBlur={(e) => e.target.value && fromVoice(e.target.value)} />
          <Mic title="Speak the lead" onText={fromVoice} />
        </div>
        <button type="button" className="btn ghost xs" onClick={() => heard && fromVoice(heard)}>Fill the form from this</button>
      </section>
      <div className="chips">
        {[['sale', 'Buying'], ['rent', 'Renting']].map(([k, v]) => <button type="button" key={k} className={`chip ${f.deal === k ? 'on' : ''}`} onClick={() => setF({ ...f, deal: k })}>{v}</button>)}
      </div>
      <div className="form-grid">
        <label>Name <input value={f.name} onChange={set('name')} required /></label>
        <label>Phone <input value={f.phone} onChange={set('phone')} inputMode="tel" required /></label>
        <label>Home <input value={f.bhk} onChange={set('bhk')} placeholder="2BHK" /></label>
        <label>Area <input value={f.location} onChange={set('location')} /></label>
        {f.deal === 'sale' ? (
          <>
            <label>Budget (lakh) <input value={f.budget_lakh} onChange={set('budget_lakh')} inputMode="decimal" /></label>
            <label>Buying <select value={f.timeline} onChange={set('timeline')}><option value="">Not said</option>{TIMELINES.map((t) => <option key={t}>{t}</option>)}</select></label>
          </>
        ) : (
          <>
            <label>Rent (thousand per month) <input value={f.rent_k} onChange={set('rent_k')} inputMode="decimal" /></label>
            <label>Move-in date <input type="date" value={f.move_in} onChange={set('move_in')} /></label>
            <label>Tenant <select value={f.tenant_type} onChange={set('tenant_type')}><option value="">Not said</option>{TENANT_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
          </>
        )}
        <label>Source <select value={f.source} onChange={set('source')}>{['Walk-in', 'Phone call', 'Referral', 'Site board'].map((s) => <option key={s}>{s}</option>)}</select></label>
      </div>
      <label className="check"><input type="checkbox" checked={f.consent} onChange={set('consent')} /> The customer agreed to get WhatsApp messages about this enquiry</label>
      <button className="btn gold full">Save lead</button>
    </form>
  );
}

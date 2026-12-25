import { useLang } from '../i18n.jsx';
import { useEffect, useState } from 'react';
import { LOCATIONS, TIMELINES, validate, buildPayload } from '../lead.js';
import * as cfg from '../config.js';

const INTENTS = ['Book a private visit', 'Request a callback', 'Get the price sheet', 'Book a LeadNavora AI demo'];
const empty = { name: '', phone: '', budgetLakh: '', location: '', timeline: '', consent: false, website: '' };

export default function Enquire() {
  const { t } = useLang();
  const [f, setF] = useState(empty);
  const [intent, setIntent] = useState(INTENTS[0]);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle');
  useEffect(() => {
    // "Book a demo" buttons from the broker sections pick the demo intent and jump to the form
    const go = () => { setIntent(INTENTS[3]); document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' }); };
    window.addEventListener('ln-demo', go); return () => window.removeEventListener('ln-demo', go);
  }, []);
  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
    if (errors[k]) setErrors((x) => { const n = { ...x }; delete n[k]; return n; }); // the message goes away once the field is fixed
    if (state !== 'idle' && state !== 'sending') setState('idle');
  };

  async function submit(e) {
    e.preventDefault();
    if (f.website) return; // bots fill the hidden field
    const errs = validate(f); setErrors(errs);
    if (Object.keys(errs).length) return;
    setState('sending');
    try {
      const body = new URLSearchParams({ ...buildPayload(f, cfg), intent });
      const r = await fetch(cfg.WEBHOOK_URL, { method: 'POST', body });
      if (!r.ok) throw new Error(String(r.status));
      setState('done'); setF(empty);
    } catch { setState('error'); }
  }
  const err = (k) => errors[k] && <span className="err" role="alert">{errors[k]}</span>;
  return (
    <section className="section enquire" id="enquire">
      <div className="wrap two">
        <div>
          <p className="kicker reveal">{t.enqK}</p>
          <h2 className="title reveal">{t.enqA}<br /><em>{t.enqB}</em></h2>
          <p className="sub reveal">{t.enqP}</p>
          <ul className="score-key reveal">
            <li><span className="chip hot">Hot</span>60 lakh or more and buying within 3 months</li>
            <li><span className="chip warm">Warm</span>one of the two</li>
            <li><span className="chip cold">Cold</span>neither</li>
            <li><span className="chip pending">Pending</span>budget or timeline missing</li>
          </ul>
        </div>
        <form className="form reveal" onSubmit={submit} noValidate>
          <div className="intents" role="radiogroup" aria-label="What would you like?">
            {INTENTS.map((x) => (<button type="button" role="radio" aria-checked={intent === x} key={x} className={intent === x ? 'on' : ''} onClick={() => setIntent(x)}>{x}</button>))}
          </div>
          <label>{t.fName}<input value={f.name} onChange={set('name')} autoComplete="name" />{err('name')}</label>
          <label>{t.fPhone}<input value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="10-digit number" />{err('phone')}</label>
          <label>{t.fBudget}<input value={f.budgetLakh} onChange={set('budgetLakh')} inputMode="numeric" placeholder="e.g. 120" />{err('budgetLakh')}</label>
          <label>{t.fLoc}<select value={f.location} onChange={set('location')}><option value="">Choose a location</option>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select>{err('location')}</label>
          <label>{t.fTime}<select value={f.timeline} onChange={set('timeline')}><option value="">Choose your timeline</option>{TIMELINES.map((t) => <option key={t}>{t}</option>)}</select>{err('timeline')}</label>
          <input className="hp" tabIndex={-1} autoComplete="off" name="website" value={f.website} onChange={set('website')} aria-hidden="true" />
          <label className="check"><input type="checkbox" checked={f.consent} onChange={set('consent')} /><span>I agree to be contacted by phone or WhatsApp about my enquiry. Reply STOP anytime.</span></label>
          {err('consent')}
          <button className="btn gold full" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : intent}</button>
          <p className="status" role="status">
            {state === 'done' && 'Thank you. Your enquiry reached the LeadNavora AI demo workflow and was scored in seconds.'}
            {state === 'error' && <>Sorry, this did not go through. Please try again, or <a href={`https://wa.me/${cfg.WHATSAPP}?text=${encodeURIComponent('Hi, I tried the LeadNavora AI enquiry form.')}`} target="_blank" rel="noreferrer">message us on WhatsApp</a>.</>}
          </p>
        </form>
      </div>
    </section>
  );
}

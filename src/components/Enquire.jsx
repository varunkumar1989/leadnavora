import { useEffect, useState } from 'react';
import { LOCATIONS, TIMELINES, validate, buildPayload } from '../lead.js';
import * as cfg from '../config.js';

const INTENTS = ['Book a private visit', 'Request a callback', 'Get the price sheet', 'Book a LeadNavora demo'];
const empty = { name: '', phone: '', budgetLakh: '', location: '', timeline: '', consent: false, website: '' };

export default function Enquire() {
  const [f, setF] = useState(empty);
  const [intent, setIntent] = useState(INTENTS[0]);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle');
  useEffect(() => {
    // "Book a demo" buttons from the broker sections pick the demo intent and jump to the form
    const go = () => { setIntent(INTENTS[3]); document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' }); };
    window.addEventListener('ln-demo', go); return () => window.removeEventListener('ln-demo', go);
  }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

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
          <p className="kicker reveal">Try the workflow</p>
          <h2 className="title reveal">One enquiry.<br /><em>Scored in a second.</em></h2>
          <p className="sub reveal">Send a test enquiry with your own details. LeadNavora AI reads your budget and timeline and scores the lead in about a second.</p>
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
          <label>Your name<input value={f.name} onChange={set('name')} autoComplete="name" />{err('name')}</label>
          <label>Mobile number<input value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="10-digit number" />{err('phone')}</label>
          <label>Budget in lakh<input value={f.budgetLakh} onChange={set('budgetLakh')} inputMode="numeric" placeholder="e.g. 120" />{err('budgetLakh')}</label>
          <label>Preferred location<select value={f.location} onChange={set('location')}><option value="">Choose a location</option>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select>{err('location')}</label>
          <label>When do you plan to buy?<select value={f.timeline} onChange={set('timeline')}><option value="">Choose your timeline</option>{TIMELINES.map((t) => <option key={t}>{t}</option>)}</select>{err('timeline')}</label>
          <input className="hp" tabIndex={-1} autoComplete="off" name="website" value={f.website} onChange={set('website')} aria-hidden="true" />
          <label className="check"><input type="checkbox" checked={f.consent} onChange={set('consent')} /><span>I agree to be contacted by phone or WhatsApp about this demo project. My details are used only for this test, are not shared or sold, and are deleted within 90 days. I can reply STOP at any time to stop messages.</span></label>
          {err('consent')}
          <p className="fine">Demo enquiry form. Use your own details only. Nothing is for sale.</p>
          <button className="btn gold full" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : intent}</button>
          <p className="status" role="status">
            {state === 'done' && 'Thank you. Your enquiry reached the LeadNavora AI demo workflow and was scored in seconds.'}
            {state === 'error' && 'Sorry, this did not go through. Please try again in a minute.'}
          </p>
        </form>
      </div>
    </section>
  );
}

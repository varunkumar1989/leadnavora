import { useEffect, useMemo, useState } from 'react';
import { ROOMS, PLANS, AMENITIES, NEARBY, FAQ, U } from '../data.js';

export function HowItWorks() {
  const steps = [
    ['01', 'You enquire', 'Name, budget, area and when you plan to buy. That is all.'],
    ['02', 'Scored in a second', 'LeadNavora AI marks the lead Hot, Warm, Cold or Pending.'],
    ['03', 'Instant reply', 'A WhatsApp reply in under a minute. Switched off in this demo.'],
    ['04', 'Broker dashboard', 'Hot leads sit on top of today\'s list with the next step.'],
    ['05', 'Old leads revived', 'Leads from a diary or Excel sheet are loaded, scored and followed up.'],
  ];
  return (
    <section className="section how" id="how">
      <div className="wrap">
        <p className="kicker reveal">How LeadNavora AI works</p>
        <h2 className="title reveal">From enquiry to site visit,<br /><em>nothing waits.</em></h2>
        <div className="steps">{steps.map(([n, t, d]) => (<article className="step reveal" key={n}><span className="step-n">{n}</span><h3>{t}</h3><p>{d}</p></article>))}</div>
      </div>
    </section>
  );
}

function Lightbox({ i, setI }) {
  const r = ROOMS[i];
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') setI((i + 1) % ROOMS.length); if (e.key === 'ArrowLeft') setI((i - 1 + ROOMS.length) % ROOMS.length); };
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [i, setI]);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={r.name} onClick={() => setI(null)}>
      <div className="modal-body inside" onClick={(e) => e.stopPropagation()}>
        <div className="inside-media"><img src={U(r.photo, 1600)} alt={`Representative ${r.name.toLowerCase()}, not this project`} /><span className="rep">Photo: {r.by} / Unsplash</span></div>
        <aside className="inside-panel">
          <button className="close" onClick={() => setI(null)} aria-label="Close">×</button>
          <p className="kicker">Showroom</p>
          <h3>{r.name}</h3>
          {r.items ? (<ul className="shop">{r.items.map(([n, s, d]) => (<li key={n}><b>{n}</b><span>{s}</span><small>{d}</small></li>))}</ul>) : (<p className="meta">{r.note}</p>)}
          <p className="fine">Sample furnishing ideas, not included in the price.</p>
          <div className="lb-nav"><button className="ctl" onClick={() => setI((i - 1 + ROOMS.length) % ROOMS.length)}>← Previous</button><button className="ctl" onClick={() => setI((i + 1) % ROOMS.length)}>Next →</button></div>
          <a className="btn gold full" href="#enquire" onClick={() => setI(null)}>Book a private visit</a>
        </aside>
      </div>
    </div>
  );
}

export function Showroom() {
  const [i, setI] = useState(null);
  return (
    <section className="section showroom" id="showroom">
      <div className="wrap">
        <p className="kicker reveal">The showroom</p>
        <h2 className="title reveal">See a furnished home.<br /><em>Tap any room.</em></h2>
        <div className="rooms">{ROOMS.map((r, n) => (
          <button className="room reveal" key={r.name} onClick={() => setI(n)} aria-label={`Explore ${r.name}`}>
            <img src={U(r.photo, 900)} alt={`Representative ${r.name.toLowerCase()}, not this project`} loading="lazy" />
            <span className="room-name">{r.name}</span><span className="room-by">Photo: {r.by} / Unsplash</span>
          </button>))}</div>
        <p className="fine">Representative photos, not this project.</p>
      </div>
      {i !== null && <Lightbox i={i} setI={setI} />}
    </section>
  );
}

export function emi(principal, ratePct, years) {
  const r = ratePct / 12 / 100, n = years * 12;
  if (principal <= 0 || n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1);
}

export function Plans() {
  const [plan, setPlan] = useState(1);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const price = PLANS[plan].price * 100000;
  const loan = price * (1 - down / 100);
  const m = useMemo(() => emi(loan, rate, years), [loan, rate, years]);
  const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  return (
    <section className="section plans" id="plans">
      <div className="wrap two">
        <div>
          <p className="kicker reveal">Residences</p>
          <h2 className="title reveal">Sample plans and prices</h2>
          <div className="plan-list">{PLANS.map((p, n) => (
            <button key={p.name} className={`plan reveal ${n === plan ? 'on' : ''}`} onClick={() => setPlan(n)}>
              <span className="plan-name">{p.name}</span><span>{p.area}</span><span className="plan-price">{p.label}</span><small>sample</small>
            </button>))}</div>
          <h3 className="mini">Sample amenities</h3>
          <div className="amen">{AMENITIES.map((a) => <span key={a}>{a}</span>)}</div>
        </div>
        <div className="emi reveal">
          <p className="kicker">EMI calculator</p>
          <h3>{PLANS[plan].name} · {PLANS[plan].label}</h3>
          <label>Down payment <b>{down}%</b><input type="range" min="10" max="50" step="5" value={down} onChange={(e) => setDown(+e.target.value)} /></label>
          <label>Interest rate <b>{rate}%</b><input type="range" min="7" max="11" step="0.25" value={rate} onChange={(e) => setRate(+e.target.value)} /></label>
          <label>Tenure <b>{years} years</b><input type="range" min="5" max="30" step="1" value={years} onChange={(e) => setYears(+e.target.value)} /></label>
          <div className="emi-out"><span>Monthly EMI</span><b>{inr(m)}</b></div>
          <div className="emi-row"><span>Loan amount</span><span>{inr(loan)}</span></div>
          <div className="emi-row"><span>Total interest</span><span>{inr(m * years * 12 - loan)}</span></div>
          <p className="fine">Sample calculation only, not a loan offer.</p>
        </div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section className="section location" id="location">
      <div className="wrap two">
        <div>
          <p className="kicker reveal">Location</p>
          <h2 className="title reveal">New Gurugram,<br /><em>close to everything.</em></h2>
          <p className="sub reveal">A real project page lists checked travel times. These are illustrative samples for the demo.</p>
        </div>
        <ul className="nearby reveal">{NEARBY.map(([p, t]) => (<li key={p}><span>{p}</span><b>{t}</b></li>))}</ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="wrap narrow">
        <p className="kicker reveal">Questions</p>
        <h2 className="title reveal">Good to know</h2>
        {FAQ.map(([q, a]) => (<details className="qa reveal" key={q}><summary>{q}</summary><p>{a}</p></details>))}
      </div>
    </section>
  );
}

import { useLang } from '../i18n.jsx';
import { WHATSAPP, FOUNDER_PHOTO, LINKEDIN, SHOW_LINKEDIN } from '../config.js';
import { useEffect, useRef, useState, lazy, Suspense } from 'react';
const Flat3D = lazy(() => import('./Flat3D.jsx'));
import { TOUR } from '../data.js';

const P = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1100`;
const bookDemo = (e) => { e.preventDefault(); window.dispatchEvent(new Event('ln-demo')); };
const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

// Pointer tilt for a 3D feel on desktop; does nothing on touch or reduced motion.
export function useTilt(selector, max = 8) {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || window.matchMedia?.('(hover: none)').matches) return;
    const els = [...document.querySelectorAll(selector)];
    const on = (e) => {
      const el = e.currentTarget; const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateZ(0)`;
    };
    const off = (e) => { e.currentTarget.style.transform = ''; };
    els.forEach((el) => { el.addEventListener('pointermove', on); el.addEventListener('pointerleave', off); });
    return () => els.forEach((el) => { el.removeEventListener('pointermove', on); el.removeEventListener('pointerleave', off); });
  }, [selector, max]);
}

// Real photo of a luxury tower (free Pexels photo 34533543, fictional project). Floors 18 to 1 are mapped
// over the facade: move or tap to see the floor, tap to go straight to it.
const TOWER_PHOTO = 'https://images.pexels.com/photos/34533543/pexels-photo-34533543.jpeg?auto=compress&cs=tinysrgb&w=1200';
const TOP = 9; const BOT = 99; const FLOORS = 18;
const kind = (n) => (n >= 16 ? 'Penthouse' : n >= 6 ? '3 BHK' : '2 BHK');
const yOf = (n) => TOP + ((FLOORS - n) / FLOORS) * (BOT - TOP); // top edge of floor n, in %
export function Tower3D() {
  const [tour, setTour] = useState(null);
  const [hover, setHover] = useState(0);
  const stage = useRef(null);
  const floorAt = (clientY) => {
    const r = stage.current?.getBoundingClientRect(); if (!r) return 0;
    const pct = ((clientY - r.top) / r.height) * 100;
    if (pct < TOP || pct > BOT) return 0;
    return Math.max(1, Math.min(FLOORS, FLOORS - Math.floor(((pct - TOP) / (BOT - TOP)) * FLOORS)));
  };
  const zones = [['Penthouse', 'Floors 16 to 18', 16, 18], ['3 BHK', 'Floors 6 to 15', 6, 15], ['2 BHK', 'Floors 1 to 5', 1, 5]];
  return (
    <section className="section tower3d" id="view3d">
      <div className="wrap two">
        <div>
          <p className="kicker reveal">Pick your floor</p>
          <h2 className="title reveal">Choose your floor.<br /><em>Walk right in.</em></h2>
          <p className="sub reveal">Move over the tower to see each floor, tap one, take the lift up and walk through the complete flat, room by room.</p>
          <button className="btn gold t3-go reveal" onClick={() => setTour(0)}>Choose a floor and step inside →</button>
          <div className="t3-tags">
            {zones.map(([t, f, lo, hi]) => <button key={t} onClick={() => setTour(Math.round((lo + hi) / 2))}>{f} · {t}</button>)}
          </div>
        </div>
        <div ref={stage} className="tp-stage reveal" role="button" tabIndex={0} aria-label="Choose a floor of the sample tower"
          onPointerMove={(e) => setHover(floorAt(e.clientY))} onPointerLeave={() => setHover(0)}
          onClick={(e) => { const n = floorAt(e.clientY); setTour(n || 0); }}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTour(0); } }}>
          <img className="tp-photo" src={TOWER_PHOTO} alt="A tall luxury residential tower at dusk" loading="lazy" decoding="async" />
          <div className="tp-shade" />
          <div className="tp-sweep" aria-hidden="true" />
          {zones.map(([t, , lo, hi]) => (
            <div key={t} className={`tp-zone${hover >= lo && hover <= hi ? ' on' : ''}`} style={{ top: `${yOf(hi)}%`, height: `${yOf(lo - 1) - yOf(hi)}%` }} aria-hidden="true">
              <span className="tp-zl"><b>{t}</b>{lo}–{hi}</span>
            </div>
          ))}
          {hover > 0 && (
            <div className="tp-line" style={{ top: `${yOf(hover)}%`, height: `${(BOT - TOP) / FLOORS}%` }} aria-hidden="true">
              <span className="tp-chip"><span>Floor</span><b>{String(hover).padStart(2, '0')}</b><i>{kind(hover)}</i></span>
            </div>
          )}
          <span className="t3-hint">{hover ? `Tap to open floor ${hover}` : 'Tap a floor to step inside'}</span>
          <span className="tp-rep">Sample photo · not a LeadNavora AI project</span>
        </div>
      </div>
      {tour !== null && <TowerTour floor={tour} onClose={() => setTour(null)} />}
    </section>
  );
}

const FLOOR_PICS = {
  pent: ['1776363116182-51694a04a1d5', '1772797583328-f83bc3f94f80', '1765862835193-3c37388a409e'],
  three: ['1745429523617-0d837856ca35', '1600493505873-cddd69453072', '1665249934445-1de680641f50', '1559998852-f8ab898d889e', '1775582336464-7a5311bf6848'],
  two: ['1502005097973-6a7082348e28', '1742134131017-44d377a611b1', '1663811397007-010e535ffcd7'],
};
function TowerTour({ floor: start, onClose }) {
  const [floor, setFloor] = useState(start || 0);
  const [at, setAt] = useState(start ? -1 : -2);
  const [three, setThree] = useState(false);
  const type = floor >= 16 ? 'Penthouse' : floor >= 6 ? '3 BHK' : '2 BHK';
  const unit = `${floor}${floor >= 16 ? 'A' : 'B'}`;
  const last = TOUR.length - 1;
  const pick = (n) => { setFloor(n); setAt(-1); };
  useEffect(() => { if (floor > 0) window.dispatchEvent(new CustomEvent('ln-context', { detail: { topic: `${type} home ${unit} on floor ${floor}` } })); }, [floor, type, unit]);
  const touch = useRef(null);
  useEffect(() => {
    const k = (e) => { if (three) return; if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') setAt((a) => (a < -1 ? a : Math.min(a + 1, last))); if (e.key === 'ArrowLeft') setAt((a) => Math.max(a - 1, -2)); };
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose, three, last]);
  const step = at >= 0 ? TOUR[at] : null;
  const next = at >= 0 && at < last ? TOUR[at + 1] : null;
  const swipeStart = (e) => { touch.current = e.touches[0].clientX; };
  const swipeEnd = (e) => { if (touch.current == null || at < -1) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (dx < -50 && at < last) setAt(at + 1); if (dx > 50) setAt(at - 1); };
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={floor ? `Tour of floor ${floor}` : 'Choose a floor'} onClick={onClose}>
      <div className="modal-body tour" onClick={(e) => e.stopPropagation()}>
        <div className="tour-media" onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
          {step && <video key={step.clip} src={step.clip} autoPlay muted loop playsInline />}
          {next && <video key={'pre' + next.clip} className="preload" src={next.clip} preload="auto" muted playsInline aria-hidden="true" />}
          {at === -2 && (
            <div className="tour-start">
              <p className="kicker">Sample listing · Tower A</p>
              <h3>Which floor?</h3>
              <div className="floor-pick" role="listbox" aria-label="Choose a floor">
                {Array.from({ length: 18 }).map((_, i) => { const n = 18 - i; const k = n >= 16 ? 'pent' : n >= 6 ? 'three' : 'two'; const set = FLOOR_PICS[k]; return (
                  <button key={n} role="option" aria-selected={n === floor} className={`fp ${k} ${n === floor ? 'on' : ''}`} onClick={() => pick(n)} aria-label={`Floor ${n}, ${k === 'pent' ? 'penthouse' : k === 'three' ? '3 BHK' : '2 BHK'}`}>
                    <img src={`https://images.unsplash.com/photo-${set[n % set.length]}?auto=format&fit=crop&w=360&h=220&q=60`} alt="" loading="lazy" decoding="async" />
                    <span className="fp-k">Floor</span><b>{String(n).padStart(2, '0')}</b>
                    <span className="fp-t">{k === 'pent' ? 'Penthouse' : k === 'three' ? '3 BHK' : '2 BHK'}</span>
                    <span className="fp-v">{n >= 16 ? 'Sky view' : n >= 10 ? 'City view' : n >= 6 ? 'Park view' : 'Garden view'}</span>
                  </button>); })}
              </div>
              <p className="fp-note">Tap a floor to go straight there.</p>
            </div>
          )}
          {at === -1 && (
            <div className="tour-start floor-view">
              <div className="fv-photo" aria-hidden="true"><img src={TOWER_PHOTO} alt="" /><span style={{ top: `${yOf(floor)}%`, height: `${(BOT - TOP) / FLOORS}%` }} /></div>
              <div className="fv-plan">
                <p className="kicker">Tower A · floor {floor}</p>
                <svg viewBox="0 0 200 130" role="img" aria-label={`Floor ${floor} plan, home ${unit} highlighted`}>
                  <rect x="2" y="2" width="196" height="126" rx="4" className="fv-out" />
                  <rect x="82" y="44" width="36" height="42" className="fv-core" /><text x="100" y="69" className="fv-t">Lifts</text>
                  {[[8, 8, 'A'], [124, 8, 'B'], [8, 72, 'C'], [124, 72, 'D']].map(([x, y, l]) => { const me = `${floor}${l}` === unit; return (
                    <g key={l}><rect x={x} y={y} width="68" height="50" rx="3" className={me ? 'fv-me' : 'fv-flat'} /><text x={x + 34} y={y + 29} className={me ? 'fv-t me' : 'fv-t'}>{me ? `Your home ${floor}${l}` : `${floor}${l}`}</text></g>); })}
                </svg>
                <p className="fv-cap">{type} · 4 homes on this floor · yours is {unit}</p>
              </div>
            </div>
          )}
          {step && <span className="rep">{step.name} · representative footage, not this project</span>}
          {at >= 0 && <span className="tour-count">{at + 1} / {TOUR.length}</span>}
        </div>
        <aside className="inside-panel">
          <button className="close" onClick={onClose} aria-label="Close" autoFocus>×</button>
          <p className="kicker">Tower A · {floor ? `floor ${floor} · ${type} · home ${unit}` : 'choose a floor'}</p>
          {floor > 0 && <ol className="crumbs">
            <li className={at === -1 ? 'on' : at > -1 ? 'done' : ''}><button onClick={() => setAt(-1)}>Floor {floor}</button></li>
            {TOUR.map((t, i) => (<li key={t.name} className={i === at ? 'on' : i < at ? 'done' : ''}><button onClick={() => setAt(i)}>{t.name}</button></li>))}
          </ol>}
          <h3>{step ? step.name : at === -1 ? `Floor ${floor}` : 'Choose your floor'}</h3>
          <p className="meta">{step ? step.text : at === -1 ? `You're on floor ${floor}. Take the lift lobby next, then walk through every room of home ${unit}, or jump straight into the 3D walkthrough.` : 'Pick a floor. You will go straight to it, then the lift lobby and the complete flat.'}</p>
          <div className="tour-nav">
            {at > -2 && <button className="btn ghost" onClick={() => setAt(at - 1)}>{at === -1 ? '← Change floor' : '← Back'}</button>}
            {at === -1 && <button className="btn gold" onClick={() => setAt(0)}>Take the lift →</button>}
            {at >= 0 && at < last && <button className="btn gold" onClick={() => setAt(at + 1)}>Next: {TOUR[at + 1].name} →</button>}
            {at === last && <a className="btn gold" href="#enquire" onClick={onClose}>Book a private visit</a>}
          </div>
          {floor > 0 && <button className="btn three-btn" onClick={() => setThree(true)}><span aria-hidden="true">◈</span> Enter in 3D</button>}
          <p className="fine">Sample tour with representative stock footage. Not this project.</p>
        </aside>
      </div>
      {three && <Suspense fallback={<div className="f3d f3d-loading">Loading 3D view…</div>}><Flat3D title={`Home ${unit} · ${type}`} onClose={() => setThree(false)} /></Suspense>}
    </div>
  );
}

const JOURNEY = [
  { img: P(7581021), tag: 'Before', title: 'Stressed and stretched', text: 'Calls all day, leads in a diary, ad money gone and no deals to show for it.', credit: 'RDNE Stock project' },
  { img: P(4623508), tag: 'The turn', title: 'Meets the LeadNavora AI team', text: 'One session to connect his forms, portals and old Excel sheet to the workflow.', credit: 'Ketut Subiyanto' },
  { img: P(7793706), tag: 'After', title: 'Calm, closing deals', text: 'Every enquiry answered in a minute. Hot leads called first. Site visits back on the calendar.', credit: 'Yan Krukau' },
];

export function Journey() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % JOURNEY.length), 5200); return () => clearInterval(t); }, []);
  return (
    <section className="section journey" id="journey">
      <div className="wrap">
        <p className="kicker reveal">A real estate consultant's month, in three frames</p>
        <h2 className="title reveal">From stressed <em>to sorted.</em></h2>
        <div className="jr-grid">
          {JOURNEY.map((j, n) => (
            <figure key={j.title} className={`jr-card tilt reveal ${n === i ? 'on' : ''}`} onMouseEnter={() => setI(n)}>
              <div className="jr-img" style={{ backgroundImage: `url(${j.img})` }} />
              <figcaption>
                <span className={`jr-tag t${n}`}>{j.tag}</span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
                <small>Models, not real consultants</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Proof() {
  const stats = [['< 60 sec', 'first reply to a new enquiry'], ['4', 'lead scores: Hot, Warm, Cold, Pending'], ['0', 'repeat entries for the same phone number'], ['24 x 7', 'enquiries answered, nights and Sundays too']];
  const tools = ['Website forms', 'WhatsApp Business', 'Google Sheets', 'Gmail alerts', 'Google Calendar', 'Portal lead emails', 'Excel imports', 'n8n workflows'];
  return (
    <section className="section proof" id="brokers">
      <div className="wrap">
        <p className="kicker reveal">For real estate consultants and builders</p>
        <h2 className="title reveal">Stop losing leads you already paid for.</h2>
        <div className="stats">
          {stats.map(([n, l]) => (<div key={l} className="stat reveal tilt"><b>{n}</b><span>{l}</span></div>))}
        </div>
        <p className="fine center">What this demo workflow does. Not results from a real customer.</p>
        <div className="tools reveal" aria-label="Works with">
          <span className="tools-k">Works with</span>
          {tools.map((t) => <span key={t} className="tool">{t}</span>)}
        </div>
      </div>
    </section>
  );
}

export function LostRevenue() {
  const [leads, setLeads] = useState(200);
  const [missed, setMissed] = useState(40);
  const [conv, setConv] = useState(2);
  const [comm, setComm] = useState(2);
  const lost = leads * (missed / 100);
  const deals = lost * (conv / 100);
  const money = deals * comm * 100000;
  return (
    <section className="section calc" id="calculator">
      <div className="wrap two">
        <div>
          <p className="kicker reveal">Lost-revenue calculator</p>
          <h2 className="title reveal">How much do missed leads <em>cost you?</em></h2>
          <p className="sub reveal">Move the sliders to match your month. The maths is simple and shown below, so you can check it.</p>
          <p className="calc-math reveal">{leads} leads × {missed}% not followed up = <b>{Math.round(lost)} lost leads</b>. At {conv}% conversion that is <b>{deals.toFixed(1)} deals</b>, and at {comm} lakh commission each, <b>{fmt(money)}</b> a month.</p>
        </div>
        <div className="calc-card reveal tilt">
          <label>Leads per month<b>{leads}</b><input type="range" min="20" max="1000" step="10" value={leads} onChange={(e) => setLeads(+e.target.value)} /></label>
          <label>Leads not followed up<b>{missed}%</b><input type="range" min="5" max="80" value={missed} onChange={(e) => setMissed(+e.target.value)} /></label>
          <label>Conversion when followed up<b>{conv}%</b><input type="range" min="0.5" max="10" step="0.5" value={conv} onChange={(e) => setConv(+e.target.value)} /></label>
          <label>Average commission per deal<b>{comm} lakh</b><input type="range" min="0.5" max="10" step="0.5" value={comm} onChange={(e) => setComm(+e.target.value)} /></label>
          <div className="calc-out"><span>Money left on the table each month</span><b>{fmt(money)}</b><small>{fmt(money * 12)} a year · sample maths, not a promise</small></div>
          <a className="btn gold full" href="#enquire" onClick={bookDemo}>Recover it · book a demo</a>
        </div>
      </div>
    </section>
  );
}

const Q = [
  { q: "Hi! Thanks for your enquiry. I'm the LeadNavora AI assistant. What's your budget?", a: [['Under 60 lakh', 50], ['60 lakh to 1 crore', 80], ['Above 1 crore', 130]] , k: 'budget' },
  { q: 'Great. When are you planning to buy?', a: [['Within 1 month', 'Within 1 month'], ['1-3 months', '1-3 months'], ['6+ months', '6+ months']], k: 'timeline' },
  { q: 'And which area do you prefer?', a: [['New Gurugram', 'New Gurugram'], ['Dwarka Expressway', 'Dwarka Expressway'], ['Golf Course Extension Road', 'Golf Course Extension Road']], k: 'area' },
];
function score(b, t) {
  if (b == null || t == null) return 'Pending';
  const hb = b >= 60; const ht = t === 'Within 1 month' || t === '1-3 months';
  return hb && ht ? 'Hot' : hb || ht ? 'Warm' : 'Cold';
}
export function ChatDemo() {
  const [ans, setAns] = useState({});
  const [msgs, setMsgs] = useState([{ me: false, t: Q[0].q }]);
  const step = Object.keys(ans).length;
  const s = score(ans.budget, ans.timeline);
  const box = useRef(null);
  useEffect(() => { box.current && (box.current.scrollTop = box.current.scrollHeight); }, [msgs]);
  function pick(label, val) {
    const k = Q[step].k; const next = { ...ans, [k]: val }; setAns(next);
    const m = [...msgs, { me: true, t: label }];
    if (step + 1 < Q.length) m.push({ me: false, t: Q[step + 1].q });
    else m.push({ me: false, t: `Thank you! Our real estate consultant will call you shortly with homes that match ${next.area} and your budget. You can also book a site visit here.` });
    setMsgs(m);
  }
  function reset() { setAns({}); setMsgs([{ me: false, t: Q[0].q }]); }
  return (
    <section className="section chatdemo" id="chat-demo">
      <div className="wrap two">
        <div>
          <p className="kicker reveal">Try the WhatsApp flow</p>
          <h2 className="title reveal">Three questions. <em>One live score.</em></h2>
          <p className="sub reveal">This is how a buyer is qualified on WhatsApp the moment they enquire. Tap the answers and watch the score change. Nothing is sent anywhere.</p>
          <div className="live-score reveal"><span>Live lead score</span><b className={`chip ${s.toLowerCase()}`}>{s}</b></div>
          <p className="fine">Hot = 60 lakh or more and buying within 3 months. Warm = one of the two. Cold = neither.</p>
        </div>
        <div className="phone-ui reveal tilt">
          <div className="phone-top"><b>LeadNavora AI assistant</b><span>demo chat · not sent</span></div>
          <div className="phone-msgs" ref={box}>
            {msgs.map((m, n) => (<p key={n} className={m.me ? 'me' : 'them'}>{m.t}</p>))}
          </div>
          <div className="phone-ans">
            {step < Q.length ? Q[step].a.map(([l, v]) => (<button key={l} onClick={() => pick(l, v)}>{l}</button>)) : (<><a className="book" href="#enquire" onClick={bookDemo}>Book a site visit</a><button onClick={reset}>Start again</button></>)}
          </div>
        </div>
      </div>
    </section>
  );
}

const LEADS = [
  ['Sameer K.', '1.5 cr', 'Within 1 month', 'Hot', 'Call now · asked for 4 BHK'],
  ['Priya S.', '1.25 cr', '1-3 months', 'Hot', 'Site visit Sat 11 AM'],
  ['Amit R.', '1.2 cr', '3-6 months', 'Warm', 'Send price sheet'],
  ['Neha M.', '45 lakh', 'Within 1 month', 'Warm', 'Suggest 2 BHK options'],
  ['Karan P.', '40 lakh', '6+ months', 'Cold', 'Monthly newsletter'],
  ['Pooja T.', '—', '1-3 months', 'Pending', 'Ask budget on WhatsApp'],
];
export function DashboardPreview() {
  const [f, setF] = useState('All');
  const rows = LEADS.filter((r) => f === 'All' || r[3] === f);
  const count = (k) => LEADS.filter((r) => r[3] === k).length;
  return (
    <section className="section dash" id="dashboard">
      <div className="wrap">
        <p className="kicker reveal">The consultant dashboard</p>
        <h2 className="title reveal">Who to call first, <em>every morning.</em></h2>
        <div className="dash-ui reveal tilt">
          <div className="dash-head">
            <b>Today's leads</b><span>sample data · fictional buyers</span>
          </div>
          <div className="dash-filters">
            {['All', 'Hot', 'Warm', 'Cold', 'Pending'].map((k) => (
              <button key={k} className={`df ${f === k ? 'on' : ''} ${k.toLowerCase()}`} onClick={() => setF(k)}>{k}{k !== 'All' && <i>{count(k)}</i>}</button>
            ))}
          </div>
          <div className="dash-table" role="table">
            <div className="dr dh" role="row"><span>Buyer</span><span>Budget</span><span>Timeline</span><span>Score</span><span>Next step</span></div>
            {rows.map((r) => (
              <div className="dr" role="row" key={r[0]}><span>{r[0]}</span><span>{r[1]}</span><span>{r[2]}</span><span><b className={`chip ${r[3].toLowerCase()}`}>{r[3]}</b></span><span>{r[4]}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pilot() {
  const { t } = useLang();
  return (
    <section className="section pilot" id="pilot">
      <div className="wrap narrow center">
        <p className="kicker reveal">{t.pilotK}</p>
        <h2 className="title reveal">{t.pilotA} <em>{t.pilotB}</em></h2>
        <ul className="pilot-list reveal">{t.pilot.map((x) => <li key={x}>{x}</li>)}</ul>
        <a className="btn gold reveal" href="#enquire" onClick={bookDemo}>{t.pilotBtn}</a>
        <p className="fine">No card needed. Built by Varun Kumar.</p>
      </div>
    </section>
  );
}

export function Results() {
  const { t } = useLang();
  return (
    <section className="results" aria-label={t.resK}>
      <div className="wrap">
        <p className="kicker">{t.resK}</p>
        <div className="res-grid">{t.res.map(([n, l]) => (<div className="res" key={l}><b>{n}</b><span>{l}</span></div>))}</div>
        <p className="fine">{t.resNote}</p>
      </div>
    </section>
  );
}

export function Founder() {
  const { t } = useLang();
  return (
    <section className="section founder" id="founder">
      <div className="wrap two">
        <div className="founder-pic reveal">{FOUNDER_PHOTO ? <img src={FOUNDER_PHOTO} alt="Varun Kumar" /> : <span>VK</span>}</div>
        <div>
          <p className="kicker reveal">{t.fK}</p>
          <h2 className="title reveal">{t.fA}<br /><em>{t.fB}</em></h2>
          <p className="sub reveal">{t.fP}</p>
          <div className="founder-cta reveal"><WhatsAppLink />{SHOW_LINKEDIN && <a className="btn ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer">{t.fBtn}</a>}</div>
        </div>
      </div>
    </section>
  );
}

const WA_ICON = (<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z"/></svg>);
const waHref = () => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hi, I saw LeadNavora AI and want a demo.')}`;

// Inline WhatsApp button for sections (founder, why, footer). Hidden if no number is set.
export function WhatsAppLink({ label, className = '' }) {
  const { t } = useLang();
  if (!WHATSAPP) return null;
  return (<a className={`btn wa-btn ${className}`} href={waHref()} target="_blank" rel="noopener noreferrer">{WA_ICON}<span>{label || t.waTalk}</span></a>);
}

export function WhatsAppButton() {
  const { t } = useLang();
  if (!WHATSAPP) return null;
  return (<a className="wa-fab" href={waHref()} target="_blank" rel="noopener noreferrer" aria-label={t.wa}>{WA_ICON}<span>{t.wa}</span></a>);
}

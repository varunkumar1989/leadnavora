import { useEffect, useRef, useState } from 'react';

// One assistant for the whole page. It stays hidden until a visitor explores a home or a floor,
// then pops up with a question about what they are looking at. Nothing here is sent anywhere.
const BUDGET = [['Under 60 lakh', 50], ['60 lakh to 1 crore', 80], ['Above 1 crore', 130]];
const WHEN = [['Within 1 month', 'Within 1 month'], ['1-3 months', '1-3 months'], ['Just exploring', '6+ months']];
const AREA = [['Only this location', 'This location'], ['Nearby areas too', 'Nearby areas'], ['Show me other areas', 'Other areas']];

function score(b, t) {
  if (b == null || t == null) return 'Pending';
  const hb = b >= 60; const ht = t === 'Within 1 month' || t === '1-3 months';
  return hb && ht ? 'Hot' : hb || ht ? 'Warm' : 'Cold';
}
const opener = (topic) => `Hi! You're looking at the ${topic}. I can WhatsApp you the price sheet and free site-visit slots. What's your budget?`;

export default function Concierge() {
  const [topic, setTopic] = useState(null);
  const [open, setOpen] = useState(false);
  const [ans, setAns] = useState({});
  const [msgs, setMsgs] = useState([]);
  const [typing, setTyping] = useState(false);
  const seen = useRef(new Set());
  const isOpen = useRef(false);
  const timer = useRef(null);
  const box = useRef(null);
  const step = Object.keys(ans).length;
  const s = score(ans.budget, ans.timeline);

  const say = (list, text, delay = 700) => {
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setTyping(false); setMsgs([...list, { me: false, t: text }]); }, delay);
  };
  const start = (t) => { setAns({}); setMsgs([]); say([], opener(t), 900); };

  useEffect(() => {
    const on = (e) => {
      const t = e.detail?.topic; if (!t) return;
      // A general nudge never replaces a home or floor the visitor has already opened.
      if (e.detail.general && seen.current.size) return;
      setTopic(t);
      if (seen.current.has(t)) return;
      seen.current.add(t);
      // Pop up a moment after they start exploring, like a sales assistant walking over.
      clearTimeout(timer.current);
      // Already open: switch to the new home straight away, so the chat never talks about the old one.
      if (isOpen.current) { start(t); return; }
      timer.current = setTimeout(() => { setOpen(true); start(t); }, e.detail.delay ?? 1600);
    };
    window.addEventListener('ln-context', on);
    return () => { window.removeEventListener('ln-context', on); clearTimeout(timer.current); };
  }, []);
  useEffect(() => { isOpen.current = open; document.body.classList.toggle('cc-on', open); }, [open]);
  useEffect(() => { box.current && (box.current.scrollTop = box.current.scrollHeight); }, [msgs, typing]);

  function pick(label, val) {
    const k = ['budget', 'timeline', 'area'][step];
    const next = { ...ans, [k]: val }; setAns(next);
    const m = [...msgs, { me: true, t: label }]; setMsgs(m);
    if (step === 0) say(m, 'Great. When are you planning to move or buy?');
    else if (step === 1) say(m, 'Should I share homes only in this location, or in nearby areas too?');
    else say(m, `Thank you! A real estate consultant will WhatsApp you the price sheet for the ${topic} and call to fix a visit.`);
  }
  function visit(e) {
    e.preventDefault();
    setOpen(false);
    document.querySelectorAll('.modal .close').forEach((b) => b.click());
    window.dispatchEvent(new CustomEvent('ln-visit', { detail: { topic, budget: ans.budget, timeline: ans.timeline } }));
  }

  if (!topic) return null;
  if (!open) return (<button className="cc-pill" onClick={() => { setOpen(true); if (!msgs.length) start(topic); }}><i aria-hidden="true" />Ask about this home</button>);
  return (
    <aside className="cc" role="dialog" aria-label="LeadNavora AI assistant, demo">
      <header className="cc-top">
        <span className="cc-dot" aria-hidden="true" />
        <div><b>LeadNavora AI</b><small>Replies in seconds · demo, nothing is sent</small></div>
        <button className="cc-x" onClick={() => setOpen(false)} aria-label="Minimise the assistant">–</button>
      </header>
      <p className="cc-ctx">Viewing: {topic}</p>
      <div className="cc-msgs" ref={box} aria-live="polite">
        {msgs.map((m, n) => (<p key={n} className={m.me ? 'me' : 'them'}>{m.t}</p>))}
        {typing && <p className="them cc-typing" aria-label="Typing"><i /><i /><i /></p>}
      </div>
      <div className="cc-ans">
        {!typing && msgs.length > 0 && (step < 3
          ? [BUDGET, WHEN, AREA][step].map(([l, v]) => (<button key={l} onClick={() => pick(l, v)}>{l}</button>))
          : (<><a className="book" href="#enquire" onClick={visit}>Book a site visit</a><button onClick={() => start(topic)}>Start again</button></>))}
      </div>
      <footer className="cc-foot"><span>What the consultant sees</span><b className={`chip ${s.toLowerCase()}`}>{s}</b></footer>
    </aside>
  );
}

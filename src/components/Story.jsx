import { useEffect, useRef, useState } from 'react';
import { STORY, BUYER } from '../data.js';
import { small, fallback } from '../useMotion.js';

const fmt = (n) => n.toLocaleString('en-IN');

const TABS = [
  { id: 'broker', kicker: 'Story 1 · the consultant', title: "A real estate consultant's story", list: STORY, fine: 'Rohan and his team are fictional. Real stock video of models, not real consultants. Figures are samples.' },
  { id: 'buyer', kicker: 'Story 2 · the buyer', title: "A buyer's story", list: BUYER, fine: 'Priya and Rohan are fictional. Real stock video of models. Homes and prices are samples.' },
];

function Overlay({ kind, t }) {
  switch (kind) {
    case 'car':
      return (
        <div className="ov ov-car">
          <div className="ov-tag">Rohan · fictional real estate consultant</div>
        </div>
      );
    case 'spend': {
      const rows = [['Portal fees', 90000], ['Ads', 150000], ['Team salaries', 320000], ['Office rent', 120000]];
      return (
        <div className="ov ov-card">
          <h4>Monthly costs <small>(sample)</small></h4>
          {rows.map(([k, v], i) => (
            <div className="bar-row" key={k} style={{ '--d': `${i * 0.35}s` }}><span>{k}</span><div className="bar"><i style={{ width: `${(v / 320000) * 100}%` }} /></div><b>₹{fmt(v)}</b></div>
          ))}
          <div className="total">Total ₹{fmt(680000)} · Deals closed: <em>1</em></div>
        </div>
      );
    }
    case 'missed':
      return (
        <div className="ov ov-stack">
          <div className="counter">Calls today <b>47</b></div>
          {[0, 1, 2, 3, 4].map((n) => (<div className="missed" key={n} style={{ '--d': `${0.5 + n * 0.55}s` }}>Missed call · Buyer {n + 1} (sample)</div>))}
        </div>
      );
    case 'diary':
      return (
        <div className="ov ov-card sheet">
          <h4>leads_old_final(2).xlsx</h4>
          {['Amit · 1.2 cr · call back?', 'Neha · 80 L · busy', 'Karan · 95 L · ???', 'Pooja · 70 L · next week', 'Sameer · 1.5 cr · no answer'].map((r, i) => (<div className="sheet-row fade" key={r} style={{ '--d': `${0.6 + i * 0.4}s` }}>{r}</div>))}
          <p className="note">Not followed up · 214 rows (sample names)</p>
        </div>
      );
    case 'talk':
      return (
        <div className="ov ov-talk">
          <div className="bubble left" style={{ '--d': '0.2s' }}><b>Rohan</b>What happened to last month's leads?</div>
          <div className="bubble right" style={{ '--d': '2.4s' }}><b>Sales agent</b>Sir, there were too many calls. I couldn't follow up with everyone.</div>
        </div>
      );
    case 'drive':
      return (
        <div className="ov ov-card">
          <h4>This month <small>(sample)</small></h4>
          <div className="big-row"><span>Spent on ads and portals</span><b>₹2,40,000</b></div>
          <div className="big-row"><span>Site visits</span><b>2</b></div>
          <div className="big-row"><span>Deals closed</span><b className="red">0</b></div>
        </div>
      );
    case 'workflow':
      return (
        <div className="ov ov-flow">
          <div className="brand-pop">LeadNavora <em>AI</em></div>
          {['Enquiry', 'Score', 'Reply', 'Consultant alert', 'Site visit'].map((s, i) => (<div className="node" key={s} style={{ '--d': `${i * 0.3}s` }}><span>{i + 1}</span>{s}</div>))}
        </div>
      );
    case 'reply':
      return (
        <div className="ov ov-phone">
          <div className="timer">0:42</div>
          <div className="msg in" style={{ '--d': '0.3s' }}>Hi, I'm interested in a 3 BHK.</div>
          <div className="msg out" style={{ '--d': '1.2s' }}>Thanks for your enquiry! What's your budget, area and timeline?</div>
          <div className="chips">{['Hot', 'Warm', 'Cold', 'Pending'].map((c, i) => <span className={`chip ${c.toLowerCase()}`} key={c} style={{ '--d': `${3 + i * 0.4}s` }}>{c}</span>)}</div>
          <small>Demo, not sent</small>
        </div>
      );
    case 'import':
      return (
        <div className="ov ov-card">
          <h4>Old leads, scored <small>(sample)</small></h4>
          {[['Sameer', '1.5 cr', 'Hot'], ['Amit', '1.2 cr', 'Hot'], ['Karan', '95 L', 'Warm'], ['Neha', '80 L', 'Warm'], ['Pooja', '70 L', 'Cold']].map(([n, b, s], i) => (
            <div className="score-row fade" key={n} style={{ '--d': `${0.4 + i * 0.4}s` }}><span>{n}</span><span>{b}</span><span className={`chip ${s.toLowerCase()}`}>{s}</span></div>
          ))}
          <p className="note">Hot leads called first</p>
        </div>
      );
    case 'deals':
      return (
        <div className="ov ov-card">
          <h4>Next month <small>(sample)</small></h4>
          <div className="big-row"><span>Site visits booked</span><b>18</b></div>
          <div className="big-row"><span>Deals closed</span><b className="green">4</b></div>
          <div className="visit fade" style={{ '--d': '0.8s' }}>Site visit booked · Sat 11 AM</div>
        </div>
      );
    case 'thanks':
      return (
        <div className="ov ov-talk">
          <div className="bubble left big" style={{ '--d': '0.3s' }}><b>Rohan</b>Thank you, LeadNavora AI! My team finally calls the right buyers first.</div>
          <div className="ov-tag">Fictional character in a demo story</div>
        </div>
      );
    case 'priya':
      return (
        <div className="ov ov-card">
          <div className="ov-tag">Priya · fictional buyer</div>
          <h4>What she wants</h4>
          <div className="big-row"><span>Home</span><b>3 BHK</b></div>
          <div className="big-row"><span>Budget</span><b>under 1.3 cr</b></div>
          <div className="big-row"><span>Area</span><b>near her office, Gurugram</b></div>
        </div>
      );
    case 'calls':
      return (
        <div className="ov ov-stack">
          <div className="counter">Enquiry forms filled <b>5</b></div>
          {['11:40 PM · 2 BHK, 40 km away', '7:05 AM · plot in another city', '10:15 PM · 2 BHK, over budget', '6:50 AM · commercial shop'].map((r, n) => (<div className="missed" key={r} style={{ '--d': `${0.5 + n * 0.55}s` }}>Call · {r} (sample)</div>))}
        </div>
      );
    case 'complain':
      return (<div className="ov ov-talk"><div className="bubble left" style={{ '--d': '0.3s' }}><b>Priya</b>I asked for a 3 BHK under 1.3 crore. Why do I keep getting 2 BHK offers far away?</div></div>);
    case 'waiting':
      return (
        <div className="ov ov-card">
          <h4>Her enquiries <small>(sample)</small></h4>
          <div className="big-row"><span>Sent</span><b>21 days ago</b></div>
          <div className="big-row"><span>Right homes shown</span><b className="red">0</b></div>
          <div className="big-row"><span>Call backs</span><b className="red">0</b></div>
        </div>
      );
    case 'form':
      return (
        <div className="ov ov-phone">
          <div className="msg out" style={{ '--d': '0.3s' }}>Budget: 1.3 crore</div>
          <div className="msg out" style={{ '--d': '1.1s' }}>Area: near Golf Course Extension Road</div>
          <div className="msg out" style={{ '--d': '1.9s' }}>Timeline: 1-3 months</div>
          <div className="chips"><span className="chip hot" style={{ '--d': '3s' }}>Hot</span></div>
          <small>Demo form, not sent</small>
        </div>
      );
    case 'wa':
      return (
        <div className="ov ov-phone">
          <div className="timer">0:48</div>
          <div className="msg in" style={{ '--d': '0.3s' }}>Hi Priya! Two 3 BHK homes match your budget and area:</div>
          <div className="msg in" style={{ '--d': '1.3s' }}>1. 3 BHK · 1,650 sq ft · 1.15 cr (sample)</div>
          <div className="msg in" style={{ '--d': '2.1s' }}>2. 3 BHK + study · 1,900 sq ft · 1.28 cr (sample)</div>
          <small>Demo chat, not sent</small>
        </div>
      );
    case 'brokercard':
      return (
        <div className="ov ov-phone">
          <div className="msg in" style={{ '--d': '0.3s' }}>Your real estate consultant: Rohan (fictional)</div>
          <div className="msg in" style={{ '--d': '1.1s' }}>Call: +91 90000 00000 (sample)</div>
          <div className="chips"><span className="chip warm" style={{ '--d': '2s' }}>Book a site visit</span></div>
          <small>Demo chat, not sent</small>
        </div>
      );
    case 'call':
      return (
        <div className="ov ov-talk">
          <div className="bubble left" style={{ '--d': '0.3s' }}><b>Rohan</b>I've shortlisted two 3 BHK homes under 1.3 crore. Shall we visit on Saturday?</div>
          <div className="bubble right" style={{ '--d': '4.5s' }}><b>Priya</b>Yes, Saturday at eleven works for me.</div>
        </div>
      );
    case 'reminder':
      return (<div className="ov ov-card"><h4>Reminder</h4><div className="visit fade" style={{ '--d': '0.4s' }}>Site visit tomorrow · Sat 11 AM · 2 homes</div><p className="note">Sent the evening before (sample)</p></div>);
    case 'happy':
      return (<div className="ov ov-talk"><div className="bubble left big" style={{ '--d': '0.3s' }}><b>Priya</b>One message, the right home, and a real estate consultant who actually called back.</div><div className="ov-tag">Fictional character in a demo story</div></div>);
    case 'end2':
      return (<div className="ov ov-end"><p>The right home.</p><p>The right consultant. On time.</p><a className="btn gold" href="#enquire">Try the enquiry</a></div>);
    case 'end':
      return (<div className="ov ov-end"><p>Every enquiry answered.</p><p>Every old lead followed up.</p><a className="btn gold" href="#enquire">Try the enquiry</a></div>);
    default:
      return null;
  }
}

export default function Story({ lite }) {
  const [film, setFilm] = useState(0);
  const LIST = TABS[film].list;
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(true);
  const [done, setDone] = useState(false);
  const voice = useRef(null);
  const music = useRef(null);
  const timer = useRef(null);
  const ramp = useRef(null);
  // Music sits well under the voice: the file itself is quiet (so phones that ignore volume, like iPhones, stay soft), and volume changes glide instead of jumping.
  const BED = 0.55, DUCK = 0.25;
  const glide = (to, ms = 900, then) => { const m = music.current; if (!m) return; clearInterval(ramp.current); const from = m.volume, steps = Math.max(1, Math.round(ms / 40)); let k = 0; ramp.current = setInterval(() => { k++; m.volume = Math.min(1, Math.max(0, from + (to - from) * (k / steps))); if (k >= steps) { clearInterval(ramp.current); then?.(); } }, 40); };
  const s = LIST[i] || LIST[0];

  useEffect(() => {
    music.current = new Audio('/audio/music.mp3');
    music.current.loop = true;
    music.current.volume = 0;
    return () => { music.current?.pause(); voice.current?.pause(); clearTimeout(timer.current); clearInterval(ramp.current); };
  }, []);

  useEffect(() => {
    if (music.current) music.current.muted = !sound;
    if (voice.current) voice.current.muted = !sound;
  }, [sound]);

  useEffect(() => {
    clearTimeout(timer.current);
    voice.current?.pause();
    if (!playing) return;
    const next = () => {
      timer.current = setTimeout(() => {
        if (i < LIST.length - 1) setI(i + 1);
        else { setPlaying(false); setDone(true); fade(); }
      }, 700);
    };
    const a = new Audio(s.audio);
    voice.current = a;
    a.muted = !sound;
    glide(DUCK, 500);
    a.onended = () => { glide(BED, 900); next(); };
    a.play().catch(() => { timer.current = setTimeout(next, 4500); });
    return () => { a.pause(); };
  }, [i, playing, film]); // eslint-disable-line react-hooks/exhaustive-deps

  function fade() {
    glide(0, 2500, () => music.current?.pause());
  }
  function play() {
    if (done) { setI(0); setDone(false); }
    setPlaying(true);
    music.current.currentTime = done ? 0 : music.current.currentTime;
    music.current.volume = 0;
    music.current.play().catch(() => {});
    glide(DUCK, 1500);
  }
  function pause() { setPlaying(false); glide(0, 400, () => music.current?.pause()); }
  function jump(n) { setI(n); setDone(false); }
  function replay() { setI(0); setDone(false); if (music.current) music.current.currentTime = 0; play(); }

  function pick(n) { setPlaying(false); voice.current?.pause(); music.current?.pause(); if (music.current) music.current.currentTime = 0; setDone(false); setI(0); setFilm(n); }
  return (
    <section className="section story" id="story">
      <div className="wrap">
        <p className="kicker reveal">Two demo stories · fictional characters</p>
        <h2 className="title reveal">One lead, <em>two happy people</em></h2>
        <p className="sub reveal">The real estate consultant who stops losing money on missed leads, and the buyer who finally gets the right home, on time. Watch both with sound.</p>
        <div className="film-tabs reveal" role="tablist" aria-label="Choose a story">
          {TABS.map((f, n) => (
            <button key={f.id} role="tab" aria-selected={film === n} className={`ftab ${film === n ? 'on' : ''}`} onClick={() => pick(n)}>
              <span className="ftab-k">{f.kicker}</span>{f.title}
            </button>
          ))}
        </div>
        <div className={`player ${s.act}`}>
          <div className="screen">
            {s.photo ? (
              <img key={s.photo + i} className="clip photo" src={s.photo} alt="" decoding="async" />
            ) : s.clip && !lite ? (
              <video key={s.clip + i + film} className={`clip ${s.blur ? 'blur' : ''}`} src={small(s.clip)} onError={fallback(s.clip)} autoPlay muted loop playsInline preload="auto" />
            ) : (<div className="clip-fallback" />)}
            <div className="screen-shade" />
            <div className="act-tag">{s.act === 'before' ? 'Before' : 'After'} · {String(i + 1).padStart(2, '0')} / {LIST.length}</div>
            <h3 className="scene-title" key={'t' + i}>{s.title}</h3>
            <div key={'o' + i} className="ov-wrap"><Overlay kind={s.overlay} /></div>
            <div className="captions" aria-live="polite">
              {s.speakers.map(([who, line]) => (<p key={line}><b>{who}:</b> {line}</p>))}
            </div>
            {!playing && (
              <button className="big-play" onClick={play} aria-label={done ? 'Watch the story again' : 'Play the story'}>
                <span>▶</span>{done ? 'Watch again' : i === 0 ? 'Play the story' : 'Resume'}
              </button>
            )}
          </div>
          <div className="controls">
            <button className="ctl" onClick={playing ? pause : play}>{playing ? 'Pause' : 'Play'}</button>
            <div className="segments">
              {LIST.map((x, n) => (<button key={n} className={`seg ${n < i ? 'past' : ''} ${n === i ? 'now' : ''} ${x.act}`} onClick={() => jump(n)} aria-label={`Jump to scene ${n + 1}: ${x.title}`} />))}
            </div>
            <button className="ctl" onClick={replay}>Replay</button>
            <button className="ctl" onClick={() => setSound((v) => !v)} aria-pressed={!sound}>{sound ? 'Sound on' : 'Sound off'}</button>
          </div>
          <p className="fine">{TABS[film].fine}</p>
        </div>
      </div>
    </section>
  );
}

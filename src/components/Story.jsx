import { useEffect, useRef, useState } from 'react';
import { STORY } from '../data.js';

const fmt = (n) => n.toLocaleString('en-IN');

const FILMS = [
  { id: 'broker', kicker: 'Story 1 · the broker', title: "A broker's story", src: '/film.mp4', poster: '/film-poster.jpg', caption: "Rohan's story · 79 seconds · voice and music. Drawn animation, fictional characters, sample figures." },
  { id: 'buyer', kicker: 'Story 2 · the buyer', title: "A buyer's story", src: '/buyer-film.mp4', poster: '/buyer-film-poster.jpg', caption: "Priya's story · 84 seconds · voice and music. She gets a WhatsApp follow-up with the right homes and the broker's number. Fictional characters, sample homes and prices." },
];

function Overlay({ kind, t }) {
  switch (kind) {
    case 'car':
      return (
        <div className="ov ov-car">
          <div className="ov-tag">Rohan · fictional broker</div>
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
          {['Enquiry', 'Score', 'Reply', 'Broker alert', 'Site visit'].map((s, i) => (<div className="node" key={s} style={{ '--d': `${i * 0.3}s` }}><span>{i + 1}</span>{s}</div>))}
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
          <div className="bubble left big" style={{ '--d': '0.3s' }}><b>Rohan</b>Thank you, LeadNavora! My team finally calls the right buyers first.</div>
          <div className="ov-tag">Fictional character in a demo story</div>
        </div>
      );
    case 'end':
      return (<div className="ov ov-end"><p>Every enquiry answered.</p><p>Every old lead followed up.</p><a className="btn gold" href="#enquire">Try the enquiry</a></div>);
    default:
      return null;
  }
}

export default function Story({ lite }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(true);
  const [done, setDone] = useState(false);
  const voice = useRef(null);
  const music = useRef(null);
  const timer = useRef(null);
  const s = STORY[i];

  useEffect(() => {
    music.current = new Audio('/audio/music.mp3');
    music.current.loop = true;
    music.current.volume = 0.35;
    return () => { music.current?.pause(); voice.current?.pause(); clearTimeout(timer.current); };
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
        if (i < STORY.length - 1) setI(i + 1);
        else { setPlaying(false); setDone(true); fade(); }
      }, 700);
    };
    const a = new Audio(s.audio);
    voice.current = a;
    a.muted = !sound;
    if (music.current) music.current.volume = 0.12;
    a.onended = () => { if (music.current) music.current.volume = 0.3; next(); };
    a.play().catch(() => { timer.current = setTimeout(next, 4500); });
    return () => { a.pause(); };
  }, [i, playing]); // eslint-disable-line react-hooks/exhaustive-deps

  function fade() {
    const m = music.current; if (!m) return;
    const t = setInterval(() => { m.volume = Math.max(0, m.volume - 0.03); if (m.volume <= 0.01) { m.pause(); clearInterval(t); } }, 120);
  }
  function play() {
    if (done) { setI(0); setDone(false); }
    setPlaying(true);
    music.current.currentTime = done ? 0 : music.current.currentTime;
    music.current.volume = 0.3;
    music.current.play().catch(() => {});
  }
  function pause() { setPlaying(false); music.current?.pause(); }
  function jump(n) { setI(n); setDone(false); }
  function replay() { setI(0); setDone(false); if (music.current) music.current.currentTime = 0; play(); }

  const [film, setFilm] = useState(0);
  return (
    <section className="section story" id="story">
      <div className="wrap">
        <p className="kicker reveal">Two demo stories · fictional characters</p>
        <h2 className="title reveal">One lead, <em>two happy people</em></h2>
        <p className="sub reveal">The broker who stops losing money on missed leads, and the buyer who finally gets the right home, on time. Watch both with sound.</p>
        <div className="film-tabs reveal" role="tablist" aria-label="Choose a story">
          {FILMS.map((f, n) => (
            <button key={f.id} role="tab" aria-selected={film === n} className={`ftab ${film === n ? 'on' : ''}`} onClick={() => setFilm(n)}>
              <span className="ftab-k">{f.kicker}</span>{f.title}
            </button>
          ))}
        </div>
        <figure className="film reveal">
          <video key={FILMS[film].src} src={FILMS[film].src} poster={FILMS[film].poster} controls playsInline preload="metadata" />
          <figcaption>{FILMS[film].caption}</figcaption>
        </figure>
        <p className="kicker alt">Or play the broker's story with live footage</p>
        <div className={`player ${s.act}`}>
          <div className="screen">
            {s.clip && !lite ? (
              <video key={s.clip + i} className={`clip ${s.blur ? 'blur' : ''}`} src={s.clip} autoPlay muted loop playsInline preload="auto" />
            ) : (<div className="clip-fallback" />)}
            <div className="screen-shade" />
            <div className="act-tag">{s.act === 'before' ? 'Before' : 'After'} · {String(i + 1).padStart(2, '0')} / {STORY.length}</div>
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
              {STORY.map((x, n) => (<button key={n} className={`seg ${n < i ? 'past' : ''} ${n === i ? 'now' : ''} ${x.act}`} onClick={() => jump(n)} aria-label={`Jump to scene ${n + 1}: ${x.title}`} />))}
            </div>
            <button className="ctl" onClick={replay}>Replay</button>
            <button className="ctl" onClick={() => setSound((v) => !v)} aria-pressed={!sound}>{sound ? 'Sound on' : 'Sound off'}</button>
          </div>
          <p className="fine">Rohan and his team are fictional. Figures are samples. Voices: Kokoro open model. Music: original.</p>
        </div>
      </div>
    </section>
  );
}

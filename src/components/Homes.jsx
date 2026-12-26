import { useEffect, useRef, useState, lazy, Suspense } from 'react';
const Flat3D = lazy(() => import('./Flat3D.jsx'));
import { HOMES, HOME_ROOMS } from '../data.js';
import { small, fallback, PHONE } from '../useMotion.js';
// Phones get a still photo on the cards (the tour videos are large); the video plays once a home is opened.
const STILL = { villa: '1776363116182-51694a04a1d5', flat: '1502005097973-6a7082348e28', apartment: '1745429523617-0d837856ca35' };

function Preview({ src, lite, id }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current; if (!v || lite || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.3 });
    io.observe(v); return () => io.disconnect();
  }, [lite]);
  if (lite || PHONE) return <div className="preview-still kb-a" style={STILL[id] ? { backgroundImage: `url(https://images.unsplash.com/photo-${STILL[id]}?auto=format&fit=crop&w=900&q=65)`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined} />;
  return <video ref={ref} className="preview" src={small(src)} onError={fallback(src)} muted loop playsInline preload="none" />;
}

function StepInside({ home, onClose }) {
  const vid = useRef(null);
  const [playing, setPlaying] = useState(true);
  const stops = [['Outside', home.video], ...(HOME_ROOMS[home.id] || [])];
  const [at, setAt] = useState(0);
  const [three, setThree] = useState(false);
  const sx = useRef(null);
  const src = stops[at][1];
  useEffect(() => { window.dispatchEvent(new CustomEvent('ln-context', { detail: { topic: home.title.replace(/^Sample /, 'sample ') } })); }, [home.title]);
  const go = (n) => { setAt((n + stops.length) % stops.length); setPlaying(true); };
  useEffect(() => {
    const k = (e) => { if (three) return; if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); };
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose, three, at]);
  const toggle = () => { const v = vid.current; if (!v) return; if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); } };
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={`Step inside: ${home.title}`} onClick={onClose}>
      <div className="modal-body inside" onClick={(e) => e.stopPropagation()}>
        <div className="inside-media" onTouchStart={(e) => { sx.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (sx.current == null) return; const dx = e.changedTouches[0].clientX - sx.current; sx.current = null; if (dx < -50) go(at + 1); if (dx > 50) go(at - 1); }}>
          <video key={src} ref={vid} src={small(src)} onError={fallback(src)} autoPlay muted loop playsInline />
          <button className="ctl over" onClick={toggle}>{playing ? 'Pause' : 'Play'}</button>
          <div className="room-nav">
            <button className="rn-arrow" onClick={() => go(at - 1)} aria-label="Previous room">‹</button>
            <div className="rn-tabs" role="tablist" aria-label="Rooms">{stops.map(([n], i) => (<button key={n} role="tab" aria-selected={i === at} className={i === at ? 'on' : ''} onClick={() => go(i)}>{n}</button>))}</div>
            <button className="rn-arrow" onClick={() => go(at + 1)} aria-label="Next room">›</button>
          </div>
          <video key={'pre' + stops[(at + 1) % stops.length][1]} className="preload" src={small(stops[(at + 1) % stops.length][1])} preload="auto" muted playsInline aria-hidden="true" />
          <span className="rep">{stops[at][0]} · representative footage, not this project</span>
        </div>
        <aside className="inside-panel">
          <button className="close" onClick={onClose} aria-label="Close">×</button>
          <p className="kicker">Step inside · {home.label}</p>
          <h3>{home.title}</h3>
          <p className="meta">{home.size} · sample price {home.price}</p>
          <ul className="ticks">{home.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <h4>Sample furnishing ideas</h4>
          <dl className="furnish">{home.furnishing.map(([r, d]) => (<div key={r}><dt>{r}</dt><dd>{d}</dd></div>))}</dl>
          <p className="fine">Furnishing is a sample idea, not included in any price.</p>
          <button className="btn three-btn full" onClick={() => setThree(true)}><span aria-hidden="true">◈</span> Walk through in 3D</button>
          <a className="btn gold full" href="#enquire" onClick={onClose}>Book a private visit</a>
        </aside>
      </div>
      {three && <Suspense fallback={<div className="f3d f3d-loading">Loading 3D view…</div>}><Flat3D title={`${home.label} · sample layout`} onClose={() => setThree(false)} /></Suspense>}
    </div>
  );
}

export default function Homes({ lite }) {
  const [open, setOpen] = useState(null);
  // A visitor who stays on the homes for a few seconds gets a gentle question from the assistant.
  useEffect(() => {
    const el = document.getElementById('homes'); if (!el || !('IntersectionObserver' in window)) return undefined;
    let t;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(t);
      if (e.isIntersecting) t = setTimeout(() => { window.dispatchEvent(new CustomEvent('ln-context', { detail: { topic: 'sample homes in Tower A', delay: 200, general: true } })); io.disconnect(); }, 3500);
    }, { threshold: 0.45 });
    io.observe(el); return () => { clearTimeout(t); io.disconnect(); };
  }, []);
  return (
    <section className="section homes" id="homes">
      <div className="wrap">
        <p className="kicker reveal">Choose your home</p>
        <h2 className="title reveal">Villa, flat or apartment.<br /><em>Step inside.</em></h2>
        <div className="home-grid">
          {HOMES.map((h) => (
            <button key={h.id} className="home-card reveal" onClick={() => setOpen(h)} aria-label={`Step inside the ${h.title}`}>
              <Preview src={h.video} lite={lite} id={h.id} />
              <span className="home-shade" />
              <span className="home-text">
                <span className="kicker">{h.tag}</span>
                <span className="home-name">{h.label}</span>
                <span className="home-meta">{h.size} · {h.price} <small>(sample)</small></span>
                <span className="home-go">Step inside →</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      {open && <StepInside home={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

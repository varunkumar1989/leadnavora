import { useLang } from '../i18n.jsx';
import { small } from '../useMotion.js';
import { useEffect, useRef, useState } from 'react';
import { INTRO, POSTER } from '../data.js';
import { BRAND } from '../config.js';

function Car() {
  return (
    <svg className="car" viewBox="0 0 600 160" aria-hidden="true">
      <defs>
        <linearGradient id="beam" x1="0" x2="1"><stop offset="0" stopColor="#fff6d8" stopOpacity=".75" /><stop offset="1" stopColor="#fff6d8" stopOpacity="0" /></linearGradient>
        <linearGradient id="body" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2a2723" /><stop offset="1" stopColor="#0d0c0b" /></linearGradient>
      </defs>
      <polygon className="beam" points="560,96 600,70 600,135" fill="url(#beam)" />
      <path d="M40 112 C40 96 60 88 92 84 L170 76 C200 54 240 42 300 42 C360 42 400 56 432 76 L520 84 C548 88 566 98 566 112 L566 120 L40 120 Z" fill="url(#body)" stroke="#c8a35a" strokeWidth="1.2" />
      <path d="M190 76 C215 58 250 50 300 50 C345 50 378 60 404 76 Z" fill="#3a352e" opacity=".85" />
      <line x1="300" y1="50" x2="300" y2="76" stroke="#0d0c0b" strokeWidth="3" />
      <rect x="548" y="94" width="16" height="6" rx="3" fill="#fff6d8" />
      <rect x="42" y="96" width="12" height="6" rx="3" fill="#b3261e" />
      <circle cx="150" cy="120" r="24" fill="#0a0a0a" stroke="#555" strokeWidth="4" /><circle cx="150" cy="120" r="9" fill="#c8a35a" />
      <circle cx="460" cy="120" r="24" fill="#0a0a0a" stroke="#555" strokeWidth="4" /><circle cx="460" cy="120" r="9" fill="#c8a35a" />
      <rect x="20" y="144" width="560" height="4" rx="2" fill="#c8a35a" opacity=".25" />
    </svg>
  );
}

const PHONE = typeof window !== 'undefined' && window.matchMedia?.('(max-width: 820px)').matches;
// Phones get only the clips that have a light version (or are already 1080p / portrait), so the film starts fast on mobile data.
const LIST = PHONE ? INTRO.filter((c) => small(c.src) !== c.src || /_(1920_1080|1080_1920|1440_2560)_\d+fps/.test(c.src)) : INTRO;

export default function Intro({ lite }) {
  const { t } = useLang();
  const [shown, setShown] = useState(0); // chapter on screen
  const [front, setFront] = useState(0); // which of the two video layers is visible
  const [src, setSrc] = useState([small(LIST[0].src), '']);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const v0 = useRef(null), v1 = useRef(null);
  const layers = [v0, v1];
  const pending = useRef(null);
  const tries = useRef(0);

  // Load the next chapter in the hidden layer and cross-fade only once it is really playing, so the screen never goes black.
  const go = (n) => {
    if (lite) { setShown(n); return; }
    const back = 1 - front;
    clearTimeout(pending.current?.timer);
    const timer = setTimeout(() => { // too slow or blocked: show the chapter text over the still image and move on
      if (pending.current?.n !== n) return;
      pending.current = null; setShown(n);
    }, 6000);
    pending.current = { n, layer: back, timer };
    setSrc((p) => { const c = [...p]; c[back] = small(LIST[n].src); return c; });
  };
  const onPlaying = (layer) => {
    if (!ready && layer === 0) { setReady(true); return; }
    const p = pending.current;
    if (!p || p.layer !== layer) return;
    clearTimeout(p.timer); pending.current = null; tries.current = 0;
    setFront(layer); setShown(p.n);
    setTimeout(() => layers[1 - layer].current?.pause(), 1500);
  };
  const onLoaded = (e) => { e.currentTarget.play?.().catch(() => {}); };
  const onError = (layer) => (e) => {
    const v = e.currentTarget; const n = pending.current?.layer === layer ? pending.current.n : shown; const full = LIST[n].src;
    if (v.dataset.full !== '1' && v.src !== full) { v.dataset.full = '1'; v.src = full; v.play?.().catch(() => {}); return; }
    if (pending.current?.layer === layer && tries.current < LIST.length) { tries.current++; go((n + 1) % LIST.length); }
  };
  // Phones in low-power mode block autoplay until the first touch; try again then.
  useEffect(() => {
    // iPhones only autoplay when the muted attribute is really on the element (React sets just the property).
    layers.forEach((r) => { const v = r.current; if (v) { v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); } });
    layers[0].current?.play?.().catch(() => {});
    const kick = () => layers.forEach((r) => r.current?.paused && r.current.src && r.current.play?.().catch(() => {}));
    window.addEventListener('touchstart', kick, { once: true, passive: true });
    return () => window.removeEventListener('touchstart', kick);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (paused) { layers.forEach((r) => r.current?.pause()); return undefined; }
    layers[front].current?.play?.().catch(() => {});
    const t = setTimeout(() => go((shown + 1) % LIST.length), LIST[shown].car ? 6500 : 5200);
    return () => clearTimeout(t);
  }, [shown, paused]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearTimeout(pending.current?.timer), []);

  const c = LIST[shown];
  return (
    <header className="intro" id="home">
      <div className="intro-still" style={{ backgroundImage: `url(${POSTER})` }} />
      {!lite && [0, 1].map((L) => (
        <video key={L} ref={layers[L]} className={`intro-video ${front === L && (ready || L === 1) ? 'on' : ''} ${LIST[shown].car && front === L ? 'night' : ''}`}
          src={src[L] || undefined} muted playsInline autoPlay preload={L === front ? 'auto' : 'metadata'} disablePictureInPicture
          onLoadedData={onLoaded} onPlaying={() => onPlaying(L)} onError={onError(L)} aria-hidden="true" />
      ))}
      <div className="intro-shade" />
      {c.car && !lite && <Car />}
      <div className="intro-inner wrap">
        <p className="kicker">{t.heroK}</p>
        <h1 className="display">{t.heroA}<br /><em>{t.heroB}</em></h1>
        <p className="lede">{t.heroP}</p>
        <div className="cta-row">
          <a className="btn gold" href="#enquire" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event('ln-demo')); }}>{t.heroBtn1}</a>
          <a className="btn ghost" href="#automation">{t.heroBtn2}</a>
        </div>
      </div>
      <div className="chapter wrap" aria-live="polite">
        <span className="chapter-k">Chapter {String(shown + 1).padStart(2, '0')}</span>
        <span key={'l' + shown} className="chapter-line">{c.line}</span>
      </div>
      <div className="intro-dots wrap">
        {LIST.map((x, n) => (
          <button key={n} className={n === shown ? 'on' : ''} onClick={() => go(n)} aria-label={`Show chapter ${n + 1}: ${x.line}`} />
        ))}
        <button className="pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play opening film' : 'Pause opening film'}>{paused ? 'Play' : 'Pause'}</button>
        <span className="rep">Representative footage · not this project</span>
      </div>
    </header>
  );
}

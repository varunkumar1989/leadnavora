import { useLang } from '../i18n.jsx';
import { small } from '../useMotion.js';
import { useEffect, useState } from 'react';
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

export default function Intro({ lite }) {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % INTRO.length), INTRO[i].car ? 6000 : 4200);
    return () => clearTimeout(t);
  }, [i, paused]);
  const c = INTRO[i];
  const next = INTRO[(i + 1) % INTRO.length];
  return (
    <header className="intro" id="home" style={{ backgroundImage: `url(${POSTER})` }}>
      {!lite && (
        <>
          <video key={i} className={`intro-video ${c.car ? 'night' : ''}`} src={small(c.src)} data-full={small(c.src) === c.src ? '1' : '0'} poster={POSTER} autoPlay muted playsInline preload="auto" onError={(e) => { const v = e.currentTarget; if (v.dataset.full !== '1') { v.dataset.full = '1'; v.src = c.src; v.play().catch(() => {}); } else setI((n) => (n + 1) % INTRO.length); }} />
          <link rel="preload" as="video" href={small(next.src)} />
        </>
      )}
      <div className="intro-shade" />
      {c.car && !lite && <Car />}
      <div className="intro-inner wrap">
        <p className="kicker">{t.heroK}</p>
        <h1 className="display">{t.heroA}<br /><em>{t.heroB}</em></h1>
        <p className="lede">{t.heroP}</p>
        <div className="cta-row">
          <a className="btn gold" href="#homes">{t.heroBtn1}</a>
          <a className="btn ghost" href="#story">{t.heroBtn2}</a>
        </div>
      </div>
      <div className="chapter wrap" aria-live="polite">
        <span className="chapter-k">{c.kicker}</span>
        <span key={'l' + i} className="chapter-line">{c.line}</span>
      </div>
      <div className="intro-dots wrap">
        {INTRO.map((x, n) => (
          <button key={n} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Show chapter ${n + 1}: ${x.line}`} />
        ))}
        <button className="pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play opening film' : 'Pause opening film'}>{paused ? 'Play' : 'Pause'}</button>
        <span className="rep">Representative footage · not this project</span>
      </div>
    </header>
  );
}

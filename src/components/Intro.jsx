import { useLang } from '../i18n.jsx';
import { useEffect, useState } from 'react';
import { U, P } from '../data.js';

// Opening slideshow: eight real photos (free stock, no people from real projects), each one step of the automation.
// Every slide is a still image, so it works the same on phones, slow data and low-power mode.
const SLIDES = [
  { img: P(18106080, 1600), k: 'Step 01', line: 'It starts with one enquiry.', chip: ['New lead · 11:40 PM', 'Priya S. · website form · 3 BHK'], tone: 'gold' },
  { img: U('1775582336464-7a5311bf6848', 1600), k: 'Step 02', line: 'Scored in one second.', chip: ['Hot lead', 'Budget fits · buying within 30 days'], tone: 'red' },
  { img: P(17316539, 1600), k: 'Step 03', line: 'Answered on WhatsApp in 38 seconds.', chip: ['WhatsApp reply sent', '"Hi Priya, here are 2 homes that fit…"'], tone: 'green' },
  { img: U('1559998852-f8ab898d889e', 1600), k: 'Step 04', line: 'Your consultant gets a hot-lead alert.', chip: ['Alert to Rohan', 'Call Priya now · she is ready'], tone: 'red' },
  { img: P(10317415, 1600), k: 'Step 05', line: 'At 9 AM, who to call first.', chip: ['Morning call list', '3 Hot · 4 Warm · 3 Cold'], tone: 'gold' },
  { img: U('1665249934445-1de680641f50', 1600), k: 'Step 06', line: 'Old leads come back to life.', chip: ['Old leads revived', '214 re-scored · 31 replied'], tone: 'green' },
  { img: P(30526170, 1600), k: 'Step 07', line: 'Site visits booked on autopilot.', chip: ['Site visit booked', 'Saturday 11 AM · reminder sent'], tone: 'gold' },
  { img: P(18441128, 1600), k: 'Step 08', line: 'Every lead answered. Nights and Sundays too.', chip: ['24 x 7', 'No enquiry waits till morning'], tone: 'gold' },
];
const HOLD = 5200;

export default function Intro() {
  const { t } = useLang();
  const [shown, setShown] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState({ 0: true });

  // Load each picture before its turn so the change is a clean cross-fade.
  useEffect(() => {
    SLIDES.forEach((s, n) => { const im = new Image(); im.onload = () => setLoaded((p) => ({ ...p, [n]: true })); im.src = s.img; });
  }, []);
  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => {
      let n = (shown + 1) % SLIDES.length;
      for (let i = 0; i < SLIDES.length && !loaded[n]; i++) n = (n + 1) % SLIDES.length; // skip a picture that has not loaded
      setShown(n);
    }, HOLD);
    return () => clearTimeout(id);
  }, [shown, paused, loaded]);

  const c = SLIDES[shown];
  return (
    <header className="intro" id="home">
      {SLIDES.map((s, n) => (
        <div key={n} className={`slide ${n === shown ? 'on' : ''} ${n % 2 ? 'kb-b' : 'kb-a'}`} style={{ backgroundImage: `url(${s.img})` }} aria-hidden="true" />
      ))}
      <div className="intro-shade" />
      <div className="intro-inner wrap">
        <p className="kicker">{t.heroK}</p>
        <h1 className="display">{t.heroA}<br /><em>{t.heroB}</em></h1>
        <p className="lede">{t.heroP}</p>
        <div className="cta-row">
          <a className="btn gold" href="#enquire" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event('ln-demo')); }}>{t.heroBtn1}</a>
          <a className="btn ghost" href="#how">{t.heroBtn2}</a>
        </div>
      </div>
      <div className="chapter wrap" aria-live="polite">
        <div className="chapter-text">
          <span className="chapter-k">{c.k} of 08</span>
          <span key={'l' + shown} className="chapter-line">{c.line}</span>
        </div>
        <div key={'c' + shown} className={`hero-chip ${c.tone}`}><b>{c.chip[0]}</b><span>{c.chip[1]}</span></div>
      </div>
      <div className="intro-dots wrap">
        {SLIDES.map((x, n) => (
          <button key={n} className={n === shown ? 'on' : ''} onClick={() => setShown(n)} aria-label={`Show step ${n + 1}: ${x.line}`} />
        ))}
        <button className="pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>{paused ? 'Play' : 'Pause'}</button>
        <span className="rep">Sample photos · not a real project · fictional people</span>
      </div>
    </header>
  );
}

import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { small, fallback } from '../useMotion.js';

// Original low-poly 3D simulations made for this demo (no third-party footage).
const AMEN = [
  ['Clubhouse and gym', 'क्लबहाउस और जिम', 'Lounge, gym and party hall', 17.6],
  ['Infinity pool', 'इन्फ़िनिटी पूल', 'Sun deck with loungers', 19.0],
  ['Kids play area', 'बच्चों का प्ले एरिया', 'Soft-floor play zone', 20.4],
  ['Jogging track', 'जॉगिंग ट्रैक', 'A loop around the gardens', 21.8],
  ['EV charging', 'EV चार्जिंग', 'Chargers in the parking', 23.2],
  ['24x7 secure entry', '24x7 सुरक्षित एंट्री', 'Gated entry, guards and CCTV', 24.6],
  ['Spa and steam room', 'स्पा और स्टीम रूम', 'Unwind after work', null],
  ['Co-working lounge', 'को-वर्किंग लाउंज', 'Work from home, outside home', null],
  ['Concierge desk', 'कंसीयर्ज डेस्क', 'Deliveries and visitors handled', null],
  ['Rainwater harvesting', 'रेनवॉटर हार्वेस्टिंग', 'Water saved every monsoon', null],
  ['Power backup', 'पावर बैकअप', 'Full backup for every home', null],
];

function Film({ src, poster, label, vref }) {
  const own = useRef(null); const v = vref || own;
  const [sound, setSound] = useState(false);
  useEffect(() => {
    const el = v.current; if (!el) return undefined;
    el.muted = true; el.setAttribute('muted', ''); el.setAttribute('playsinline', '');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play?.().catch(() => {}); else el.pause(); }, { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () => { const el = v.current; if (!el) return; const on = !sound; el.muted = !on; if (on) { el.currentTime = 0; el.play?.().catch(() => {}); } setSound(on); };
  return (
    <div className="sim-film reveal">
      <video ref={v} src={src} poster={poster} muted playsInline loop preload="metadata" aria-label={label} />
      <button className="sim-sound" onClick={toggle}>{sound ? 'Sound off' : 'Play with sound'}</button>
    </div>
  );
}

export function SimFilm() {
  const { lang } = useLang(); const hi = lang === 'hi';
  const v = useRef(null);
  const seek = (t) => { const el = v.current; if (!el) return; el.currentTime = t; el.play?.().catch(() => {}); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  return (
    <section className="section sim" id="amenities">
      <div className="wrap">
        <p className="kicker reveal">{hi ? '3D सिमुलेशन' : 'See it built · 3D simulation'}</p>
        <h2 className="title reveal">{hi ? 'ज़मीन से घर तक,' : 'From open land to home,'}<br /><em>{hi ? 'तीस सेकंड में।' : 'in thirty seconds.'}</em></h2>
        <p className="sub reveal">{hi ? 'देखें LeadNavora AI Residences कैसे बनता है: टावर, हर फ़्लोर और सभी सुविधाएँ।' : 'Watch LeadNavora AI Residences rise: the towers, every floor, then each amenity inside the gates.'}</p>
        <Film vref={v} src="/video/sim-residences.mp4" poster="/video/sim-residences.jpg" label="3D simulation of LeadNavora AI Residences being built" />
        <p className="kicker reveal amen-k">{hi ? 'सुविधाएँ' : 'Amenities'}</p>
        <div className="amen-grid">
          {AMEN.map(([en, hin, line, t], i) => (
            <div className="amen-card reveal" key={en}>
              <span className="amen-n">{String(i + 1).padStart(2, '0')}</span>
              <b>{hi ? hin : en}</b>
              <span>{line}</span>
              {t != null && <button onClick={() => seek(t)}>▶ {hi ? 'वीडियो में देखें' : 'See it in the film'}</button>}
            </div>
          ))}
        </div>
        <p className="fine reveal">Simulation and sample amenities for a made-up project.</p>
      </div>
    </section>
  );
}

export function AutomationFilm() {
  const { lang } = useLang(); const hi = lang === 'hi';
  return (
    <section className="section sim sim2" id="automation">
      <div className="wrap">
        <p className="kicker reveal">{hi ? 'ऑटोमेशन कैसे मदद करता है' : 'How the automation helps'}</p>
        <h2 className="title reveal">{hi ? 'एक लीड, शुरू से' : 'One lead, from enquiry'}<br /><em>{hi ? 'साइट विज़िट तक।' : 'to site visit.'}</em></h2>
        <p className="sub reveal">{hi ? 'Priya की enquiry एक सेकंड में स्कोर होती है, एक मिनट में जवाब मिलता है, और Rohan को सुबह पता होता है कि पहले किसे कॉल करना है।' : "Priya's enquiry is scored in a second and answered in a minute, and Rohan knows who to call first every morning."}</p>
        <Film src="/video/sim-automation.mp4" poster="/video/sim-automation.jpg" label="3D explainer of how LeadNavora AI handles one enquiry" />
        <p className="fine reveal">Simulation with fictional people and sample figures.</p>
      </div>
    </section>
  );
}

const SKY = [['Floor 1', 'Website, portals and ads connected'], ['Floor 10', 'Every enquiry scored in 1 second'], ['Floor 20', 'WhatsApp reply in under a minute'], ['Floor 30', '9 AM list: who to call first'], ['Top floor', 'Site visits booked on autopilot']];
const SKY_HI = ['वेबसाइट, पोर्टल और विज्ञापन जुड़े', 'हर enquiry 1 सेकंड में स्कोर', 'एक मिनट में WhatsApp जवाब', 'सुबह 9 बजे की लिस्ट: पहले किसे कॉल करें', 'साइट विज़िट अपने आप बुक'];
// Real free footage (Pexels, hotlinked): a camera rising up a glass tower from low floors to the roof,
// then a slow turn around a glass tower. The floor captions follow the climb in the first clip.
const RISE = [
  { src: 'https://videos.pexels.com/video-files/8783447/8783447-hd_1920_1080_30fps.mp4', rate: 0.7, climb: true },
  { src: 'https://videos.pexels.com/video-files/9701002/9701002-hd_1920_1080_30fps.mp4', rate: 1, climb: false },
];

export function SkyscraperFilm({ lite }) {
  const { lang } = useLang(); const hi = lang === 'hi';
  const [at, setAt] = useState(0);
  const [step, setStep] = useState(0);
  const box = useRef(null);
  const vids = useRef([]);
  useEffect(() => {
    const el = box.current; if (!el || lite || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => { const v = vids.current[at]; if (!v) return; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, [at, lite]);
  const time = (n) => (e) => {
    const v = e.currentTarget; if (n !== at) return;
    if (RISE[n].climb && v.duration) setStep(Math.min(4, Math.floor((v.currentTime / v.duration) * 5)));
  };
  const ended = (n) => () => {
    if (n !== at) return;
    const nx = (n + 1) % RISE.length; const w = vids.current[nx];
    if (w) { w.currentTime = 0; w.playbackRate = RISE[nx].rate; w.play().catch(() => {}); }
    if (RISE[nx].climb) setStep(0); else setStep(4);
    setAt(nx);
  };
  const [f, l] = SKY[step];
  return (
    <section className="section sim sim3" id="scale" ref={box}>
      <div className="wrap">
        <p className="kicker reveal">{hi ? 'बढ़ते बिज़नेस के लिए बना' : 'Built to scale'}</p>
        <h2 className="title reveal">{hi ? 'ज़मीन से सबसे ऊपरी मंज़िल तक,' : 'From the ground floor'}<br /><em>{hi ? 'हर लीड को जवाब।' : 'to the top, every lead answered.'}</em></h2>
        <p className="sub reveal">{hi ? 'जैसे-जैसे आपका बिज़नेस बढ़ता है, LeadNavora AI हर नई enquiry संभालता है।' : 'A skyscraper goes up one floor at a time. So does your business. LeadNavora AI handles every new lead on the way up.'}</p>
        <div className="sim-film rise reveal">
          {lite ? <div className="rise-still" /> : RISE.map((c, n) => (
            <video key={c.src} ref={(el) => { vids.current[n] = el; if (el) el.playbackRate = c.rate; }} className={n === at ? 'on' : ''} src={small(c.src)} onError={fallback(c.src)}
              onLoadedMetadata={(e) => { e.currentTarget.playbackRate = c.rate; }} onTimeUpdate={time(n)} onEnded={ended(n)} muted playsInline preload={n === 0 ? 'auto' : 'metadata'} aria-label="Real footage of a glass skyscraper, from the lower floors to the roof" />
          ))}
          <div className="rise-hud" aria-hidden="true"><span>LeadNavora AI · {hi ? 'बढ़ते बिज़नेस के लिए' : 'Built to scale'}</span><b>{f}</b></div>
          <div className="rise-cap" key={step}><b>{f}</b><span>{hi ? SKY_HI[step] : l}</span></div>
          <span className="rise-rep">{hi ? 'असली स्टॉक फ़ुटेज · LeadNavora AI का प्रोजेक्ट नहीं' : 'Real stock footage · not a LeadNavora AI project'}</span>
        </div>
        <div className="sky-steps">{SKY.map(([fl, li], i) => <div key={fl} className={`sky-step reveal${i === step ? ' on' : ''}`}><b>{fl}</b><span>{hi ? SKY_HI[i] : li}</span></div>)}</div>
        <p className="fine reveal">{hi ? 'नमूना आंकड़े।' : 'Sample figures.'}</p>
      </div>
    </section>
  );
}

// Real drone footage of glass towers (free Pexels clips, hotlinked; phones get the light 960x540 files).
// Each clip plays only its first seconds, then the next one fades in.
const PX = 'https://videos.pexels.com/video-files/';
const REAL = [
  { src: PX + '856662/856662-hd_1920_1080_24fps.mp4', upto: 14 },
  { src: PX + '2426209/2426209-hd_1920_1080_30fps.mp4', upto: 10 },
];
export function RealFootage({ lite }) {
  const [at, setAt] = useState(0);
  const box = useRef(null);
  const vids = useRef([]);
  useEffect(() => {
    const el = box.current; if (!el || lite || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => { const v = vids.current[at]; if (!v) return; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, [at, lite]);
  const tick = (n) => (e) => { const v = e.currentTarget; if (n === at && v.currentTime >= REAL[n].upto) { const nx = (n + 1) % REAL.length; const w = vids.current[nx]; if (w) { w.currentTime = 0; w.play().catch(() => {}); } setAt(nx); } };
  return (
    <section className="section real" id="real" ref={box}>
      <div className="real-media" aria-hidden="true">
        {lite ? <div className="real-still" /> : REAL.map((c, n) => (
          <video key={c.src} ref={(el) => { vids.current[n] = el; }} className={n === at ? 'on' : ''} src={small(c.src)} onError={fallback(c.src)} onTimeUpdate={tick(n)} onEnded={tick(n)} muted playsInline preload={n === 0 ? 'auto' : 'metadata'} />
        ))}
      </div>
      <div className="real-shade" />
      <div className="wrap real-text">
        <p className="kicker reveal">Real towers, real buyers</p>
        <h2 className="title reveal">Every tower brings hundreds of enquiries.<br /><em>LeadNavora AI answers each one.</em></h2>
        <p className="sub reveal">Portals, ads, your website and WhatsApp. Every buyer gets a reply in under a minute, and your team sees who to call first.</p>
      </div>
      <span className="rep">Real stock footage · not a LeadNavora AI project</span>
    </section>
  );
}

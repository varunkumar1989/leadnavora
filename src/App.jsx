import Intro from './components/Intro.jsx';
import Homes from './components/Homes.jsx';
import Story from './components/Story.jsx';
import Enquire from './components/Enquire.jsx';
import { HowItWorks, Showroom, Plans, Location, Faq } from './components/Sections.jsx';
import { useLiteMode, useReveal } from './useMotion.js';
import { Tower3D, Journey, Proof, LostRevenue, ChatDemo, DashboardPreview, Pilot, Results, Founder, WhatsAppButton, WhatsAppLink, useTilt } from './components/Value.jsx';
import { useState, useEffect } from 'react';
import { LangCtx, T } from './i18n.jsx';
import { BRAND, LINKEDIN, SHOW_LINKEDIN, WHATSAPP } from './config.js';

export default function App() {
  const lite = useLiteMode();
  useReveal();
  useTilt('.tilt, .home-card');
  const [lang, setLang] = useState(() => (typeof localStorage !== 'undefined' && localStorage.getItem('ln-lang')) || 'en');
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const choose = (l) => { setLang(l); try { localStorage.setItem('ln-lang', l); document.documentElement.lang = l; } catch (e) { /* private mode */ } };
  return (
    <LangCtx.Provider value={{ lang, t: T[lang], setLang: choose }}>
    <>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#home">LeadNavora <em>AI</em></a>
        <div className="links">
          <a href="#homes">Homes</a><a href="#view3d">3D view</a><a href="#story">Stories</a><a href="#brokers">For brokers</a><a href="#plans">Plans</a><a href="#how">How it works</a>
        </div>
        <div className="nav-r"><button className="lang" onClick={() => choose(lang === 'en' ? 'hi' : 'en')} aria-label={lang === 'en' ? 'हिंदी में देखें' : 'View in English'}>{lang === 'en' ? 'हिं' : 'EN'}</button><a className="btn gold sm" href="#enquire">{lang === 'en' ? 'Enquire' : 'Enquiry'}</a></div>
      </nav>
      <Intro lite={lite} />
      <Results />
      <main id="main">
        <Homes lite={lite} />
        <Tower3D />
        <Story lite={lite} />
        <Journey />
        <Proof />
        <LostRevenue />
        <ChatDemo />
        <DashboardPreview />
        <HowItWorks />
        <Showroom />
        <Plans />
        <Location />
        <Enquire />
        <Pilot />
        <Founder />
        <Faq />
        <section className="section why" id="why">
          <div className="wrap narrow">
            <p className="kicker reveal">Why I built this</p>
            <h2 className="title reveal">Brokers don't lack leads.<br /><em>They lose them.</em></h2>
            <p className="sub reveal">Brokers in India often reply to portal and ad leads hours later, and the buyer has moved on. Older leads sit in a diary or an Excel sheet that nobody opens again. {BRAND} answers every enquiry in under a minute, scores it Hot, Warm, Cold or Pending, brings old leads back, and shows the broker who to call first. It runs on n8n, a Google Sheet and a React dashboard.</p>
            <div className="founder-cta reveal"><WhatsAppLink label={lang === 'en' ? 'Talk to Varun on WhatsApp' : 'वरुण से WhatsApp पर बात करें'} />{SHOW_LINKEDIN && <a className="btn ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Built by Varun Kumar · Connect on LinkedIn</a>}</div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="logo">LeadNavora <em>AI</em></div>
          <p className="footer-sample">Sample listing to demo LeadNavora AI.</p>
          {WHATSAPP && <p className="footer-wa"><WhatsAppLink className="sm" label={lang === 'en' ? 'WhatsApp +91 92113 15006' : 'WhatsApp +91 92113 15006'} /></p>}
          <p>LeadNavora Residences is a made-up project for a product demo. No real builder, brand, RERA registration or listing is involved, and all prices, figures and dates are samples. Rohan, Priya and the broker team are fictional characters.</p>
        </div>
      </footer>
    </>
    <WhatsAppButton />
    </LangCtx.Provider>
  );
}

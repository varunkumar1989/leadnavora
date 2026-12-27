import Intro from './components/Intro.jsx';
import Homes from './components/Homes.jsx';
import Story from './components/Story.jsx';
import Enquire from './components/Enquire.jsx';
import { SkyscraperFilm, RealFootage } from './components/SimFilm.jsx';
import { Features, DemoIntro } from './components/Product.jsx';
import { HowItWorks, Faq } from './components/Sections.jsx';
import { useLiteMode, useReveal } from './useMotion.js';
import Concierge from './components/Concierge.jsx';
import { Tower3D, Proof, LostRevenue, DashboardPreview, Pilot, Results, Founder, WhatsAppButton, WhatsAppLink, useTilt } from './components/Value.jsx';
import { useState, useEffect } from 'react';
import { LangCtx, T } from './i18n.jsx';
import { BRAND, LINKEDIN, SHOW_LINKEDIN, WHATSAPP } from './config.js';

export default function App() {
  const lite = useLiteMode();
  useReveal();
  useTilt('.tilt, .home-card');
  const [lang, setLang] = useState(() => (typeof localStorage !== 'undefined' && localStorage.getItem('ln-lang')) || 'en');
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  // A link like leadnavora.vercel.app/#faq should open at that section, not at the top.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1)); if (!id) return undefined;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 600);
    return () => clearTimeout(t);
  }, []);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = theme === 'light' ? '#f8f4ec' : '#0a0c10';
  }, [theme]);
  const flip = () => { const t = theme === 'light' ? 'dark' : 'light'; setTheme(t); try { localStorage.setItem('ln-theme', t); } catch (e) { /* private mode */ } };
  const choose = (l) => { setLang(l); try { localStorage.setItem('ln-lang', l); document.documentElement.lang = l; } catch (e) { /* private mode */ } };
  return (
    <LangCtx.Provider value={{ lang, t: T[lang], setLang: choose }}>
    <>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#home">LeadNavora <em>AI</em></a>
        <div className="links">
          <a href="#how">How it works</a><a href="#features">Features</a><a href="#demo">Try it</a><a href="#dashboard">Dashboard</a><a href="#pilot">Free pilot</a>
        </div>
        <div className="nav-r"><button className="theme" onClick={flip} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} title={theme === 'light' ? 'Dark mode' : 'Light mode'}>{theme === 'light' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>}</button><button className="lang" onClick={() => choose(lang === 'en' ? 'hi' : 'en')} aria-label={lang === 'en' ? 'हिंदी में देखें' : 'View in English'}>{lang === 'en' ? 'हिं' : 'EN'}</button><a className="btn gold sm" href="#enquire" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event('ln-demo')); }}>{lang === 'en' ? 'Book a demo' : 'डेमो बुक करें'}</a></div>
      </nav>
      <Intro lite={lite} />
      <Results />
      <main id="main">
        <RealFootage lite={lite} />
        <SkyscraperFilm lite={lite} />
        <LostRevenue />
        <HowItWorks />
        <Features />
        <DashboardPreview />
        <Proof />
        <Story lite={lite} />
        <Pilot />
        <DemoIntro />
        <Homes lite={lite} />
        <Tower3D />
        <Enquire />
        <Founder />
        <Faq />
        <section className="section why" id="why">
          <div className="wrap narrow">
            <p className="kicker reveal">Why I built this</p>
            <h2 className="title reveal">Real estate consultants don't lack leads.<br /><em>They lose them.</em></h2>
            <p className="sub reveal">Real estate consultants in India often reply to portal and ad leads hours later, and the buyer has moved on. Older leads sit in a diary or an Excel sheet that nobody opens again. {BRAND} answers every enquiry in under a minute, scores it Hot, Warm, Cold or Pending, brings old leads back, and shows the real estate consultant who to call first. It runs on n8n, a Google Sheet and a React dashboard.</p>
            <div className="founder-cta reveal"><WhatsAppLink label={lang === 'en' ? 'Talk to Varun on WhatsApp' : 'वरुण से WhatsApp पर बात करें'} />{SHOW_LINKEDIN && <a className="btn ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Built by Varun Kumar · Connect on LinkedIn</a>}</div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="logo">LeadNavora <em>AI</em></div>
          <p className="footer-sample">AI lead follow-up for real estate consultants.</p>
          {WHATSAPP && <p className="footer-wa"><WhatsAppLink className="sm" label={lang === 'en' ? 'WhatsApp +91 92113 15006' : 'WhatsApp +91 92113 15006'} /></p>}
          <p>The sample listing, prices and figures on this page are made up to demo the automation. Rohan, Priya and the consultant team are fictional characters.</p>
        </div>
      </footer>
    </>
    <WhatsAppButton />
    <Concierge />
    </LangCtx.Provider>
  );
}

import Intro from './components/Intro.jsx';
import Homes from './components/Homes.jsx';
import Story from './components/Story.jsx';
import Enquire from './components/Enquire.jsx';
import { HowItWorks, Showroom, Plans, Location, Faq } from './components/Sections.jsx';
import { useLiteMode, useReveal } from './useMotion.js';
import { Tower3D, Journey, Proof, LostRevenue, ChatDemo, DashboardPreview, Pilot, useTilt } from './components/Value.jsx';
import { BRAND, LINKEDIN } from './config.js';
import { CREDITS } from './data.js';

export default function App() {
  const lite = useLiteMode();
  useReveal();
  useTilt('.tilt, .home-card');
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="demo-bar" role="note"><span className="db-long">Demo project: LeadNavora Residences is made up to show {BRAND}, a real estate lead automation. It is not a real property and nothing is for sale.</span><span className="db-short">Demo site · not a real property · nothing for sale</span></div>
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#home">LeadNavora <em>AI</em></a>
        <div className="links">
          <a href="#homes">Homes</a><a href="#view3d">3D view</a><a href="#story">Stories</a><a href="#brokers">For brokers</a><a href="#plans">Plans</a><a href="#how">How it works</a>
        </div>
        <a className="btn gold sm" href="#enquire">Enquire</a>
      </nav>
      <Intro lite={lite} />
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
        <Faq />
        <section className="section why" id="why">
          <div className="wrap narrow">
            <p className="kicker reveal">Why I built this</p>
            <h2 className="title reveal">Brokers don't lack leads.<br /><em>They lose them.</em></h2>
            <p className="sub reveal">Brokers in India often reply to portal and ad leads hours later, and the buyer has moved on. Older leads sit in a diary or an Excel sheet that nobody opens again. {BRAND} answers every enquiry in under a minute, scores it Hot, Warm, Cold or Pending, brings old leads back, and shows the broker who to call first. It runs on n8n, a Google Sheet and a React dashboard.</p>
            <a className="btn ghost reveal" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Built by Varun Kumar · Connect on LinkedIn</a>
          </div>
        </section>
      </main>
      <a className="float-cta" href="#enquire">Enquire</a>
      <footer className="footer">
        <div className="wrap">
          <div className="logo">LeadNavora <em>AI</em></div>
          <p>LeadNavora Residences is a made-up project for a product demo. No real builder, brand, RERA registration or listing is involved, and all prices, figures and dates are samples. Rohan, Priya and the broker team are fictional characters.</p>
          <p className="credits">Photos: {CREDITS.photos}. Videos: {CREDITS.videos}. Voices: Kokoro (open model). Music: original.</p>
        </div>
      </footer>
    </>
  );
}

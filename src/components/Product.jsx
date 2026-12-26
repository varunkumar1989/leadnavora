import { useLang } from '../i18n.jsx';

// What the product does, shown before the demo project so lead generation stays the main story.
const FEATURES = [
  ['Every source, one place', 'Website forms, portal emails, ad leads and your old Excel sheet land in one list.'],
  ['Scored in a second', 'Budget and timeline decide Hot, Warm, Cold or Pending, so you know who matters today.'],
  ['WhatsApp reply in under a minute', 'Every new enquiry gets a polite first reply, nights and Sundays too.'],
  ['Hot lead alerts', 'You get a message the moment a buyer with budget and urgency comes in.'],
  ['9 AM call list', 'Each morning: who to call first, follow-ups due and new leads, in your inbox.'],
  ['Old leads revived', 'Leads from a diary or sheet are loaded, scored and followed up again.'],
  ['No duplicates', 'The same phone number stays on one row, with every repeat enquiry counted.'],
  ['Consent and STOP built in', 'Each lead records consent, and anyone can reply STOP to stop messages.'],
];

export function Features() {
  return (
    <section className="section features" id="features">
      <div className="wrap">
        <p className="kicker reveal">What LeadNavora AI does</p>
        <h2 className="title reveal">Your lead desk,<br /><em>on autopilot.</em></h2>
        <div className="feat-grid">
          {FEATURES.map(([h, p], i) => (
            <div className="feat reveal tilt" key={h}><span className="feat-n">{String(i + 1).padStart(2, '0')}</span><b>{h}</b><span>{p}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DemoIntro() {
  const { lang } = useLang(); const hi = lang === 'hi';
  return (
    <section className="section demo-intro" id="demo">
      <div className="wrap narrow center">
        <p className="kicker reveal">{hi ? 'डेमो प्रोजेक्ट' : 'The demo project'}</p>
        <h2 className="title reveal">{hi ? 'खरीदार की नज़र से देखें,' : 'See it from the buyer side,'}<br /><em>{hi ? 'एक सैंपल लिस्टिंग पर।' : 'on a sample listing.'}</em></h2>
        <p className="sub reveal">{hi ? 'LeadNavora AI Residences एक काल्पनिक प्रोजेक्ट है। कोई भी घर खोलें या फ्लोर चुनें। कुछ ही सेकंड में LeadNavora AI असिस्टेंट उसी घर के बारे में पूछता है, जैसे वह आपकी लिस्टिंग पर पूछेगा।' : "LeadNavora AI Residences is a made-up project. Open any home or pick a floor below. Within seconds the LeadNavora AI assistant asks about the home you are viewing, just as it would on your own listings."}</p>
      </div>
    </section>
  );
}

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { load, save, reset, getUser, setUser, getPref, setPref } from './lib/store.js';
import { getLang, setLang, useVoiceAvailable } from './components/Mic.jsx';
import { go, useNav } from './lib/nav.js';
import Today from './screens/Today.jsx';
import Leads from './screens/Leads.jsx';
import LeadDetail from './screens/LeadDetail.jsx';
import Reminders from './screens/Reminders.jsx';
import Visits from './screens/Visits.jsx';
import Results from './screens/Results.jsx';
import Admin from './screens/Admin.jsx';
import AddLead from './screens/AddLead.jsx';
import Summary from './screens/Summary.jsx';
import DemoGuide from './screens/DemoGuide.jsx';

const systemDark = () => { try { return window.matchMedia('(prefers-color-scheme: dark)').matches; } catch { return true; } };

export default function App() {
  const { page, arg } = useNav();
  const [db, setDb] = useState(load);
  const ref = useRef(db);
  const [user, setU] = useState(getUser);
  const [lang, setL] = useState(getLang);
  const [mode, setMode] = useState(() => getPref('mode', systemDark() ? 'dark' : 'light'));
  const voice = useVoiceAvailable();
  useEffect(() => { document.documentElement.dataset.mode = mode; }, [mode]);

  const act = useCallback((fn) => {
    const next = structuredClone(ref.current);
    const out = fn(next);
    save(next);
    ref.current = next;
    setDb(next);
    return out;
  }, []);
  const switchTo = (id) => { setUser(id); setU(id); go(''); };

  const admin = user === 'admin';
  const broker = db.brokers.find((b) => b.id === user);
  const by = (k) => db[k].filter((x) => x.broker_id === user);
  const mine = admin ? db : { ...db, leads: by('leads'), reminders: by('reminders'), visits: by('visits'), outbox: by('outbox'), events: by('events'), team: db.team.filter((t) => t.broker_id === user) };
  const props = { db: mine, full: db, act, user, broker, switchTo };

  let body;
  if (page === 'demo') body = <DemoGuide />;
  else if (admin && (!page || page === 'admin')) body = <Admin {...props} />;
  else if (page === 'lead') body = <LeadDetail key={arg} {...props} id={arg} />;
  else if (page === 'leads') body = <Leads {...props} />;
  else if (page === 'reminders') body = <Reminders {...props} />;
  else if (page === 'visits' && !admin) body = <Visits {...props} />;
  else if (page === 'results' && !admin) body = <Results {...props} />;
  else if (page === 'add' && !admin) body = <AddLead {...props} />;
  else if (page === 'summary' && !admin) body = <Summary {...props} />;
  else body = admin ? <Admin {...props} /> : <Today {...props} />;

  const overdue = mine.reminders.filter((r) => !r.done_at && Date.parse(r.due_at) < Date.now()).length;
  const tabs = admin
    ? [['', 'Consultants'], ['leads', 'All leads'], ['reminders', 'Reminders'], ['demo', 'Demo guide']]
    : [['', 'Today'], ['leads', 'Leads'], ['reminders', 'Reminders', overdue], ['visits', 'Visits'], ['results', 'Results']];
  const active = (k) => (page || '') === k || (k === 'leads' && page === 'lead') || (k === '' && page === 'summary');

  return (
    <div className="app">
      <div className="demo-bar">Demo with made-up leads · messages are shown, never sent</div>
      <header className="top">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); go(''); }}>LeadNavora <em>AI</em></a>
        <div className="top-right">
          <button className="icon-btn" aria-label={mode === 'dark' ? 'Light mode' : 'Dark mode'} onClick={() => { const m = mode === 'dark' ? 'light' : 'dark'; setMode(m); setPref('mode', m); }}>{mode === 'dark' ? '☀' : '☾'}</button>
          <select className="who" value={user} aria-label="Signed in as" onChange={(e) => switchTo(e.target.value)}>
            {db.brokers.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            <option value="admin">Varun (admin view)</option>
          </select>
        </div>
      </header>
      <div className="sub-bar">
        {!admin && <button className="link" onClick={() => go('demo')}>2-minute demo guide</button>}
        <button className="link" onClick={() => { reset(); const fresh = load(); ref.current = fresh; setDb(fresh); go(''); }}>Reset demo</button>
        {voice && <label className="inline">Voice <select className="tiny" value={lang} onChange={(e) => { setLang(e.target.value); setL(e.target.value); }}><option value="en-IN">English (India)</option><option value="hi-IN">Hindi</option></select></label>}
      </div>
      <main>{body}</main>
      {!admin && !['add', 'lead'].includes(page) && <button className="fab" onClick={() => go('add')}>+ Add lead</button>}
      <nav className="tabs">
        {tabs.map(([k, label, badge]) => (
          <button key={k || 'home'} className={active(k) ? 'on' : ''} onClick={() => go(k)}>{label}{badge ? <span className="dot">{badge}</span> : null}</button>
        ))}
      </nav>
    </div>
  );
}

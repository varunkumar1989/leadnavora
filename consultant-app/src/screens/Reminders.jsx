import React, { useState } from 'react';
import { LeadRow, ContactButtons, Empty } from '../components/ui.jsx';
import Mic from '../components/Mic.jsx';
import { when, until, sameDay, REMINDER_KIND } from '../lib/format.js';
import { completeReminder, moveReminder } from '../lib/actions.js';
import { parseWhen } from '../lib/when.js';
import { go } from '../lib/nav.js';

function Move({ r, act, close }) {
  const [t, setT] = useState('');
  const p = parseWhen(t);
  return (
    <div className="move">
      <div className="search"><input autoFocus value={t} placeholder='New time, e.g. "tomorrow 5 pm"' onChange={(e) => setT(e.target.value)} /><Mic title="Say the new time" onText={setT} /></div>
      {t && <p className={`parsed ${p ? '' : 'bad'}`}>{p ? <>Moves to <b>{p.label}</b></> : 'Could not read a time'}</p>}
      <button className="btn gold xs" disabled={!p} onClick={() => { act((d) => moveReminder(d, d.reminders.find((x) => x.id === r.id), p.at)); close(); }}>Move</button>
      <button className="btn ghost xs" onClick={close}>Cancel</button>
    </div>
  );
}

export default function Reminders({ db, act, user, full }) {
  const now = Date.now();
  const [moving, setMoving] = useState(null);
  const open = db.reminders.filter((r) => !r.done_at).sort((a, b) => Date.parse(a.due_at) - Date.parse(b.due_at));
  const groups = [
    ['Overdue', open.filter((r) => Date.parse(r.due_at) < now)],
    ['Today', open.filter((r) => Date.parse(r.due_at) >= now && sameDay(r.due_at, now))],
    ['Coming up', open.filter((r) => Date.parse(r.due_at) >= now && !sameDay(r.due_at, now))],
  ];
  const lead = (id) => db.leads.find((l) => l.id === id);
  const brokerName = (id) => full.brokers.find((b) => b.id === id)?.name;
  return (
    <>
      <h1 className="h2">Reminders</h1>
      <p className="lede small">Every call-back is set at the time the customer asked. In the live app you also get a WhatsApp 15 minutes before.</p>
      {groups.map(([title, list]) => (
        <section key={title}>
          <h2>{title} <span className="count">{list.length}</span></h2>
          {list.length ? list.map((r) => {
            const l = lead(r.lead_id);
            if (!l) return null;
            return (
              <LeadRow key={r.id} lead={l} sub={`${REMINDER_KIND[r.kind]} · ${when(r.due_at)} (${until(r.due_at, now)}) · ${r.note}${user === 'admin' ? ` · ${brokerName(r.broker_id)}` : ''}`} extra={
                <>
                  <ContactButtons lead={l} onCall={() => go('lead', l.id)} />
                  <div className="mini">
                    <button className="btn ghost xs" onClick={() => act((d) => completeReminder(d, d.reminders.find((x) => x.id === r.id)))}>Done</button>
                    <button className="btn ghost xs" onClick={() => act((d) => moveReminder(d, d.reminders.find((x) => x.id === r.id), Math.max(now, Date.parse(r.due_at)) + 30 * 60e3))}>+30 min</button>
                    <button className="btn ghost xs" onClick={() => setMoving(r.id)}>Move</button>
                  </div>
                  {moving === r.id && <Move r={r} act={act} close={() => setMoving(null)} />}
                </>
              } />
            );
          }) : <Empty>{title === 'Overdue' ? 'Nothing overdue.' : 'Nothing here.'}</Empty>}
        </section>
      ))}
    </>
  );
}

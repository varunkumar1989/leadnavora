import React, { useState } from 'react';
import { ScoreBadge, DealTag, ContactButtons, Empty, Link, MessagePreview } from '../components/ui.jsx';
import Mic from '../components/Mic.jsx';
import { scoreReason } from '../lib/score.js';
import { STATUS, when, ago, until, money, REMINDER_KIND } from '../lib/format.js';
import { parseWhen } from '../lib/when.js';
import { logCall, setCallBack, bookVisit, notInterested, addNote, completeReminder, moveReminder, optOut, OUTCOMES } from '../lib/actions.js';

const KIND = { received: 'Arrived', message: 'Message', answered: 'Answered', call: 'Call', note: 'Note', status: 'Update', visit: 'Visit', reminder: 'Reminder' };
const QUICK_CB = ['In 2 hours', 'Today 7 PM', 'Tomorrow 11 AM', 'Tomorrow 6 PM', 'Monday evening'];
const QUICK_VISIT = ['Tomorrow 11 AM', 'Saturday 11 AM', 'Sunday 4 PM', 'Wednesday 6 PM'];

function TimeInput({ value, onChange, placeholder }) {
  const p = parseWhen(value);
  return (
    <>
      <div className="search">
        <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
        <Mic title="Say the time" onText={onChange} />
      </div>
      {value && (p
        ? <p className={`parsed ${p.quiet ? 'quiet' : ''}`}>Reads as <b>{p.label}</b>{p.quiet ? ' · outside 9 AM to 9 PM, messages wait for 9 AM' : ''}</p>
        : <p className="parsed bad">Could not read a time. Try "tomorrow 6 PM" or "kal shaam 6 baje".</p>)}
    </>
  );
}

export default function LeadDetail({ db, act, id }) {
  const lead = db.leads.find((l) => l.id === id);
  const [result, setResult] = useState(null);
  const [step, setStep] = useState(null); // 'choose' | 'callback' | 'visit'
  const [said, setSaid] = useState('');
  const [place, setPlace] = useState('');
  const [note, setNote] = useState('');
  const [showAll, setShowAll] = useState(false);
  if (!lead) return <Empty>This lead was not found. <Link to="leads">Back to leads</Link></Empty>;

  const L = (d) => d.leads.find((l) => l.id === id);
  const msgs = db.outbox.filter((m) => m.lead_id === id).sort((a, b) => Date.parse(b.send_at) - Date.parse(a.send_at));
  const rems = db.reminders.filter((r) => r.lead_id === id && !r.done_at).sort((a, b) => Date.parse(a.due_at) - Date.parse(b.due_at));
  const events = db.events.filter((e) => e.lead_id === id).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const visits = db.visits.filter((v) => v.lead_id === id);
  const defaultPlace = lead.deal === 'rent' ? `${lead.bhk || ''} flat, ${lead.location || 'area to confirm'}`.trim() : lead.property || 'LeadNavora AI Residences';
  const parsedNote = note && parseWhen(note);

  function outcome(o) {
    const res = act((d) => logCall(d, L(d), o));
    setResult({ kind: 'call', outcome: o, ...res });
    setStep(res.next === 'choose' ? 'choose' : null);
  }
  function saveCallBack() {
    const p = parseWhen(said);
    if (!p) return;
    act((d) => setCallBack(d, L(d), p.at, said));
    setResult({ kind: 'callback', label: p.label });
    setStep(null); setSaid('');
  }
  function saveVisit() {
    const p = parseWhen(said);
    if (!p) return;
    act((d) => bookVisit(d, L(d), p.at, place || defaultPlace));
    setResult({ kind: 'visit', label: p.label });
    setStep(null); setSaid(''); setPlace('');
  }

  return (
    <>
      <Link to="leads" className="back">All leads</Link>
      <h1 className="h2 lead-name"><ScoreBadge score={lead.score} /> <DealTag deal={lead.deal} /> {lead.name}</h1>
      <p className="reason">{scoreReason(lead)} · {STATUS[lead.status]}</p>
      <ContactButtons lead={lead} />

      {!lead.opted_out && !['invalid', 'lost'].includes(lead.status) && (
        <section className="panel gold-edge">
          <h3>After your call, tap what happened</h3>
          <div className="outcomes">
            {Object.entries(OUTCOMES).map(([k, v]) => <button key={k} className={`btn sm ${k === 'connected' ? 'gold' : 'ghost'}`} onClick={() => outcome(k)}>{v}</button>)}
          </div>
          {lead.call_tries > 0 && <p className="fine">Call tries without an answer: {lead.call_tries} of 3</p>}
        </section>
      )}

      {result?.kind === 'call' && result.message && (
        <section className="panel">
          <h3>{result.outcome === 'connected' ? 'Connected' : 'The customer got this straight after the missed call'}</h3>
          <MessagePreview msg={result.message} to={lead.name} />
          {result.reminder && <p className="ok">Retry reminder set for {when(result.reminder.due_at)} ({until(result.reminder.due_at)}).</p>}
          {!result.reminder && lead.status === 'nurture' && <p className="ok">Third try: last message sent and the lead moved to Nurture. No more calls are scheduled.</p>}
        </section>
      )}
      {result?.kind === 'call' && result.outcome === 'wrong_number' && <p className="ok">Marked as wrong number. Reminders closed.</p>}
      {result?.kind === 'callback' && <p className="ok">Call-back reminder set for {result.label}. The customer got a confirmation on WhatsApp (preview below).</p>}
      {result?.kind === 'visit' && <p className="ok">Visit booked for {result.label}. Confirmation, a reminder the evening before and one 2 hours before are queued (previews below).</p>}

      {step === 'choose' && (
        <section className="panel">
          <h3>What's next with {lead.name.split(' ')[0]}?</h3>
          <div className="outcomes">
            <button className="btn gold sm" onClick={() => setStep('callback')}>Call back later</button>
            <button className="btn ghost sm" onClick={() => { setStep('visit'); setPlace(defaultPlace); }}>Book a site visit</button>
            <button className="btn ghost sm" onClick={() => { act((d) => notInterested(d, L(d), '')); setStep(null); setResult(null); }}>Not interested</button>
          </div>
        </section>
      )}
      {step === 'callback' && (
        <section className="panel">
          <h3>When did the customer ask you to call?</h3>
          <p className="fine">Type or speak their words. Any day and time works.</p>
          <TimeInput value={said} onChange={setSaid} placeholder='e.g. "kal shaam 6 baje" or "Monday after lunch"' />
          <div className="chips">{QUICK_CB.map((q) => <button key={q} className="chip" onClick={() => setSaid(q)}>{q}</button>)}</div>
          <button className="btn gold" disabled={!parseWhen(said)} onClick={saveCallBack}>Set reminder</button>
        </section>
      )}
      {step === 'visit' && (
        <section className="panel">
          <h3>Book a site visit</h3>
          <TimeInput value={said} onChange={setSaid} placeholder='e.g. "Saturday 11 AM" or "28 dec 4 pm"' />
          <div className="chips">{QUICK_VISIT.map((q) => <button key={q} className="chip" onClick={() => setSaid(q)}>{q}</button>)}</div>
          <label>Place <input value={place} onChange={(e) => setPlace(e.target.value)} /></label>
          <button className="btn gold" disabled={!parseWhen(said)} onClick={saveVisit}>Book visit</button>
        </section>
      )}

      <dl className="facts">
        <div><dt>{lead.deal === 'rent' ? 'Rent' : 'Budget'}</dt><dd>{money(lead)}</dd></div>
        <div><dt>Area</dt><dd>{lead.location || 'Not answered'}</dd></div>
        {lead.deal === 'rent'
          ? <><div><dt>Move-in</dt><dd>{lead.move_in || 'Not answered'}</dd></div><div><dt>Tenant</dt><dd>{lead.tenant_type || 'Not answered'}</dd></div></>
          : <><div><dt>Buying</dt><dd>{lead.timeline || 'Not answered'}</dd></div><div><dt>Interested in</dt><dd>{lead.property || 'Not said'}</dd></div></>}
        <div><dt>Home</dt><dd>{lead.bhk || 'Not said'}</dd></div>
        <div><dt>Source</dt><dd>{lead.source}</dd></div>
        <div><dt>Arrived</dt><dd>{when(lead.received_at)} ({ago(lead.received_at)})</dd></div>
        <div><dt>Consent</dt><dd>{lead.consent_source || 'Not recorded'}</dd></div>
      </dl>

      <h2>Reminders</h2>
      {rems.length ? rems.map((r) => (
        <div key={r.id} className="row">
          <div className="row-main"><div className="row-title">{REMINDER_KIND[r.kind]} · {when(r.due_at)}</div><div className="row-sub">{until(r.due_at)} · {r.note}</div></div>
          <div className="mini">
            <button className="btn ghost xs" onClick={() => act((d) => completeReminder(d, d.reminders.find((x) => x.id === r.id)))}>Done</button>
            <button className="btn ghost xs" onClick={() => act((d) => moveReminder(d, d.reminders.find((x) => x.id === r.id), Math.max(Date.now(), Date.parse(r.due_at)) + 30 * 60e3))}>+30 min</button>
          </div>
        </div>
      )) : <Empty>No open reminders for this lead.</Empty>}
      {visits.length > 0 && <p className="fine">Visits: {visits.map((v) => `${when(v.at)} (${v.outcome.replace('_', '-')})`).join(', ')}</p>}

      <h2>Messages to the customer</h2>
      {msgs.length ? (showAll ? msgs : msgs.slice(0, 2)).map((m) => <MessagePreview key={m.id} msg={m} to={lead.name} />) : <Empty>No messages yet.</Empty>}
      {msgs.length > 2 && <button className="link" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show fewer' : `Show all ${msgs.length}`}</button>}

      <h2>Notes</h2>
      <form className="panel" onSubmit={(e) => { e.preventDefault(); if (!note.trim()) return; act((d) => addNote(d, L(d), note.trim())); setNote(''); }}>
        <div className="search">
          <input value={note} placeholder="What did they say? Type or tap the mic" onChange={(e) => setNote(e.target.value)} />
          <Mic title="Speak a note" onText={(t) => setNote((n) => `${n} ${t}`.trim())} />
        </div>
        {parsedNote && !lead.opted_out && (
          <button type="button" className="chip on" onClick={() => { act((d) => { addNote(d, L(d), note.trim()); setCallBack(d, L(d), parsedNote.at, note.trim()); }); setResult({ kind: 'callback', label: parsedNote.label }); setNote(''); }}>
            Save note and set call-back for {parsedNote.label}
          </button>
        )}
        <button className="btn ghost sm">Save note</button>
      </form>

      <h2>Timeline</h2>
      <ol className="timeline">
        {events.map((e) => <li key={e.id}><span className="t-kind">{KIND[e.kind] || e.kind}</span> {e.text}<span className="t-when">{when(e.at)}</span></li>)}
      </ol>
      {!lead.opted_out && <button className="link danger" onClick={() => act((d) => optOut(d, L(d)))}>Customer replied STOP (stop all messages)</button>}
    </>
  );
}

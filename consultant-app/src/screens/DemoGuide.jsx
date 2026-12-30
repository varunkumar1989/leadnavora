import React from 'react';
import { go } from '../lib/nav.js';

const STEPS = [
  ['0:00', 'The problem', 'Ask: "How many leads called you last month while you were driving or on a visit, and never got a call back?" Let them answer.', null],
  ['0:15', 'A lead arrives', 'On your phone, open leadnavora.vercel.app and send the enquiry form with a test name and your own number.', null],
  ['0:35', 'It is saved and scored', 'Open the LeadNavora AI Leads sheet: the new row is there, scored Hot, Warm or Cold. Show the hot-lead email alert in your inbox.', null],
  ['0:55', 'The consultant\'s day', 'Come to this app. Today shows overdue call-backs, new Hot leads and visits. Tap the 9 AM summary to show the morning WhatsApp.', ['summary', '']],
  ['1:15', 'Missed call', 'Open a lead, tap Call, then "Not connected". Show the WhatsApp the customer gets at once and the retry reminder 2 hours later.', ['leads', '']],
  ['1:35', 'Call-back at their time', 'Tap Connected, then "Call back later", and type or say "kal shaam 6 baje". It reads it as tomorrow 6 PM and sets the reminder.', null],
  ['1:50', 'Close', '"For one month it is free. I set it up for you in 20 minutes. At the end I show you how many visits it booked." Ask for a slot to onboard.', null],
];

export default function DemoGuide() {
  return (
    <>
      <p className="eyebrow">2-minute demo</p>
      <h1 className="h2">How to show LeadNavora AI to a consultant</h1>
      <p className="lede small">Site form, then the sheet, then the email alert, then this app. Practise once with your own phone number.</p>
      <ol className="steps">
        {STEPS.map(([t, h, d, link]) => (
          <li key={t}>
            <span className="time">{t}</span>
            <div><b>{h}</b><p>{d}</p>{link && <button className="btn ghost xs" onClick={() => go(...link)}>Open this screen</button>}</div>
          </li>
        ))}
      </ol>
      <p className="fine">Everything in this app is made-up test data. No message or call goes out until WhatsApp Business is connected and you say yes.</p>
    </>
  );
}

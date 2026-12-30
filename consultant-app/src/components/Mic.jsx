import React, { useEffect, useRef, useState } from 'react';
import { getPref, setPref } from '../lib/store.js';

// Voice to text. On the real app (Chrome on Android) it uses the browser's free speech
// recognition. Inside the Claude preview it uses the preview's dictation where offered.
// Where neither works the button hides and typing still works.
const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
const inPreview = typeof window !== 'undefined' && !!window.claude?.use;
export const getLang = () => getPref('lang', 'en-IN');
export const setLang = (l) => setPref('lang', l);

let dictation = null;
let dictationAsked = false;
const dictationReady = () => {
  if (!inPreview || dictationAsked) return Promise.resolve(dictation);
  dictationAsked = true;
  return window.claude.use('dictation').then((d) => { dictation = d; return d; }).catch(() => null);
};

export function useVoiceAvailable() {
  const [ok, setOk] = useState(!inPreview && !!SR);
  useEffect(() => { if (inPreview) dictationReady().then((d) => setOk(!!d)); }, []);
  return ok;
}

export default function Mic({ onText, title = 'Speak' }) {
  const ok = useVoiceAvailable();
  const [on, setOn] = useState(false);
  const [err, setErr] = useState('');
  const rec = useRef(null);
  const buf = useRef('');
  if (!ok) return null;

  function start() {
    setErr('');
    if (inPreview && dictation) {
      buf.current = '';
      dictation.onFinal(({ text }) => { buf.current = `${buf.current} ${text}`.trim(); });
      dictation.onState(({ state }) => {
        if (state === 'listening') setOn(true);
        if (state === 'idle') { setOn(false); if (buf.current) onText(buf.current); }
      });
      dictation.start().catch((e) => { setOn(false); setErr(String(e?.message || e).includes('not_granted') ? 'Voice is off here; type instead' : 'Voice not available, type instead'); });
      setOn(true);
      return;
    }
    const r = new SR();
    r.lang = getLang();
    r.interimResults = false;
    r.onresult = (e) => onText(e.results[0][0].transcript);
    r.onerror = (e) => setErr(e.error === 'not-allowed' ? 'Allow the microphone to use voice' : 'Did not catch that, try again');
    r.onend = () => setOn(false);
    rec.current = r;
    setOn(true);
    r.start();
  }
  function stop() {
    if (inPreview && dictation) dictation.stop().catch(() => {});
    else rec.current?.stop();
  }
  return (
    <span className="mic-wrap">
      <button type="button" className={`mic ${on ? 'on' : ''}`} title={title} aria-label={title} onClick={() => (on ? stop() : start())}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d={on ? 'M7 7h10v10H7z' : 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1A7 7 0 0 0 19 12z'} /></svg>
      </button>
      {on && <span className="mic-live">Listening…</span>}
      {err && <span className="mic-err">{err}</span>}
    </span>
  );
}

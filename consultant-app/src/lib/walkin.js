// Turns a spoken or typed walk-in into lead fields, for the broker to check:
// "Ankit Verma, 98765 43210, 2BHK rent, 25 thousand, Sector 50, move in 5 jan"
// "Neha Gupta 9811122233 3 bhk buy 1.2 crore Whitefield within 1 month"
import { parseWhen } from './when.js';

const KEYWORDS = /\b(rent|rental|kiraya|lease|tenant|buy|purchase|bhk|lakh|lac|crore|cr|thousand|hazaar|hazar|sector|move|moving|within|month|months|budget)\b/i;

export function parseWalkIn(text, now = new Date()) {
  const raw = String(text || '');
  const s = raw.toLowerCase();
  const out = {};

  const digits = raw.match(/(?:\+?91[\s-]?)?([6-9](?:[\s-]?\d){9})(?!\d)/);
  if (digits) out.phone = `+91${digits[1].replace(/\D/g, '')}`;

  out.deal = /\b(rent|rental|kiraya|kiraye|lease|tenant|pg)\b/.test(s) ? 'rent' : 'sale';

  const bhk = s.match(/(\d)\s*-?\s*bhk/);
  if (bhk) out.bhk = `${bhk[1]}BHK`;

  const crore = s.match(/(\d+(?:\.\d+)?)\s*(crore|cr)\b/);
  const lakh = s.match(/(\d+(?:\.\d+)?)\s*(lakh|lac|lacs|lakhs|l)\b/);
  const thou = s.match(/(\d+(?:\.\d+)?)\s*(k|thousand|hazaar|hazar)\b/);
  if (out.deal === 'sale') {
    if (crore) out.budget_lakh = Math.round(Number(crore[1]) * 100);
    else if (lakh) out.budget_lakh = Number(lakh[1]);
  } else if (thou) out.rent_k = Number(thou[1]);
  else {
    const plain = s.match(/\b(\d{4,6})\b(?!\d)/g)?.map(Number).find((n) => n >= 3000 && n <= 500000 && !String(out.phone || '').includes(String(n)));
    if (plain) out.rent_k = Math.round(plain / 1000);
  }

  const sector = raw.match(/\bsector\s*-?\s*(\d+[a-z]?)/i);
  if (sector) out.location = `Sector ${sector[1].toUpperCase()}`;
  else {
    const loc = raw.match(/\b(?:in|at|near)\s+([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+)?)/);
    if (loc) out.location = loc[1];
  }

  if (out.deal === 'sale') {
    if (/within (a|one|1) month|this month|immediately|urgent/.test(s)) out.timeline = 'Within 1 month';
    else if (/1\s*-\s*3 months|two months|2 months|3 months|three months/.test(s)) out.timeline = '1-3 months';
    else if (/6 months|six months|3\s*-\s*6/.test(s)) out.timeline = '3-6 months';
    else if (/exploring|just looking/.test(s)) out.timeline = 'Just exploring';
  } else {
    const mv = s.match(/(?:move|moving|shift|shifting)\s*(?:in)?\s*(?:on|by|from)?\s*([^,]+)/);
    const p = mv && parseWhen(mv[1], now);
    if (p) out.move_in = toDateStr(p.at);
    else if (/immediately|asap|urgent/.test(s)) out.move_in = toDateStr(now);
    if (/family/.test(s)) out.tenant_type = 'Family';
    else if (/bachelor/.test(s)) out.tenant_type = 'Bachelors';
    else if (/working|professional/.test(s)) out.tenant_type = 'Working professionals';
  }

  const first = raw.split(/[,;]/)[0].trim();
  const nameWords = [];
  for (const w of first.split(/\s+/).filter(Boolean)) {
    if (!/^[a-zA-Z.]+$/.test(w) || KEYWORDS.test(w) || /^(in|at|near|for|wants|looking)$/i.test(w)) break;
    nameWords.push(w);
    if (nameWords.length === 3) break;
  }
  if (nameWords.length) out.name = nameWords.map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

  return out;
}

export function toDateStr(d) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

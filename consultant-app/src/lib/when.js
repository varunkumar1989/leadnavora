// Reads the time a customer asked for, in plain English or Hinglish:
// "tomorrow 6 pm", "call me after 7", "in 2 hours", "monday evening",
// "sat 11", "28 dec 4:30pm", "kal shaam 6 baje", "parso subah".
// Returns { at: Date, label, quiet } or null when no time was found.

const DAYS = [
  ['sun', 'sunday', 'ravivar', 'itvar'],
  ['mon', 'monday', 'somvar'],
  ['tue', 'tues', 'tuesday', 'mangalvar'],
  ['wed', 'wednesday', 'budhvar'],
  ['thu', 'thur', 'thurs', 'thursday', 'guruvar', 'veervar'],
  ['fri', 'friday', 'shukravar'],
  ['sat', 'saturday', 'shanivar'],
];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const WORDNUM = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, ek: 1, do: 2, teen: 3 };

const PARTS = [
  { re: /\b(morning|subah|subha)\b/, hour: 10, half: 'am' },
  { re: /\b(noon|midday)\b/, hour: 12, half: 'pm' },
  { re: /\b(afternoon|after lunch|dopahar|dopaher|lunch)\b/, hour: 14, half: 'pm' },
  { re: /\b(evening|shaam|sham)\b/, hour: 18, half: 'pm' },
  { re: /\b(tonight|night|raat)\b/, hour: 20, half: 'pm' },
];

export function isQuiet(date) {
  const h = date.getHours();
  return h < 9 || h >= 21;
}

export function parseWhen(input, now = new Date()) {
  if (!input) return null;
  let s = ` ${String(input).toLowerCase().replace(/[,]/g, ' ').replace(/\s+/g, ' ')} `;
  const base = new Date(now);

  // 1. Relative: "in 2 hours", "in 30 min", "half an hour", "2 ghante baad"
  if (/\bhalf an? hour\b|\badha ghanta\b/.test(s)) return done(new Date(base.getTime() + 30 * 60e3));
  let m = s.match(/\b(?:in|after)\s+(\d+|an?|one|two|three|four|five)\s*(min|mins|minute|minutes|hr|hrs|hour|hours)\b/)
    || s.match(/\b(\d+|ek|do|teen)\s*(ghante|ghanta|minute|min)\s*(?:mein|me|baad|bad)\b/);
  if (m) {
    const n = Number(m[1]) || WORDNUM[m[1]] || 1;
    const mins = /^(min|mins|minute|minutes)$/.test(m[2]) ? n : n * 60;
    return done(new Date(base.getTime() + mins * 60e3));
  }

  // 2. Day
  let dayOffset = null;
  let fixedDate = null;
  if (/\b(day after tomorrow|parso|parson)\b/.test(s)) dayOffset = 2;
  else if (/\b(tomorrow|tmrw|tmr|kal)\b/.test(s)) dayOffset = 1;
  else if (/\b(today|aaj|tonight)\b/.test(s)) dayOffset = 0;
  if (dayOffset === null) {
    DAYS.forEach((names, idx) => {
      if (dayOffset !== null) return;
      if (names.some((n) => new RegExp(`\\b${n}\\b`).test(s))) {
        let d = (idx - base.getDay() + 7) % 7;
        if (/\bnext\b/.test(s) && d === 0) d = 7;
        dayOffset = d;
      }
    });
  }
  m = s.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/);
  if (m) {
    fixedDate = { d: Number(m[1]), mo: MONTHS.indexOf(m[2]) };
    s = s.replace(m[0], ' ');
  } else {
    m = s.match(/\b(\d{1,2})[/-](\d{1,2})(?:[/-]\d{2,4})?\b/);
    if (m && Number(m[2]) <= 12) {
      fixedDate = { d: Number(m[1]), mo: Number(m[2]) - 1 };
      s = s.replace(m[0], ' ');
    }
  }

  // 3. Part of day
  const part = PARTS.find((p) => p.re.test(s));

  // 4. Clock time
  let hour = null;
  let minute = 0;
  let half = null;
  m = s.match(/\b(\d{1,2})[:.](\d{2})\s*(am|pm|a\.m\.|p\.m\.)?/)
    || s.match(/\b(\d{1,2})\s*(am|pm|a\.m\.|p\.m\.|baje|bje|o'?clock)\b/)
    || s.match(/\b(?:at|after|around|by|before)\s+(\d{1,2})\b/)
    || s.match(/\b(?:sat|sun|mon|tue|wed|thu|fri|saturday|sunday|monday|tuesday|wednesday|thursday|friday|tomorrow|today|kal|parso|aaj|evening|morning|shaam|subah|night|raat)\s+(\d{1,2})\b/);
  if (m) {
    hour = Number(m[1]);
    if (m[2] && /^\d{2}$/.test(m[2])) minute = Number(m[2]);
    const tag = m.slice(2).find((x) => x && /^(am|pm|a\.m\.|p\.m\.)$/.test(x));
    if (tag) half = tag.startsWith('a') ? 'am' : 'pm';
    if (hour > 23 || minute > 59) hour = null;
  }
  if (hour === null && (fixedDate || dayOffset !== null)) {
    const lone = s.match(/\b(\d{1,2})\b(?!\s*(?:min|hour|hr|ghant|bhk|lakh|k\b|thousand))/);
    if (lone && Number(lone[1]) >= 1 && Number(lone[1]) <= 12) hour = Number(lone[1]);
  }

  if (hour === null && dayOffset === null && !fixedDate && !part) return null;

  if (hour !== null && hour <= 12) {
    const h = half || part?.half || (hour === 12 || (hour >= 1 && hour <= 8) ? 'pm' : 'am');
    if (h === 'pm' && hour < 12) hour += 12;
    if (h === 'am' && hour === 12) hour = 0;
  }
  if (hour === null) hour = part ? part.hour : 11;

  const at = new Date(base);
  at.setSeconds(0, 0);
  if (fixedDate) {
    at.setMonth(fixedDate.mo, fixedDate.d);
    if (at.getTime() < base.getTime() - 864e5) at.setFullYear(at.getFullYear() + 1);
  } else if (dayOffset !== null) {
    at.setDate(at.getDate() + dayOffset);
  }
  at.setHours(hour, minute, 0, 0);
  // A time with no day that has already passed means the next day.
  // A weekday said on that same day, with a time already gone, means next week.
  if (at.getTime() <= base.getTime()) {
    if (fixedDate) return done(at);
    if (dayOffset === null) at.setDate(at.getDate() + 1);
    else if (dayOffset === 0 && !/\b(today|aaj|tonight)\b/.test(s)) at.setDate(at.getDate() + 7);
  }
  return done(at);
}

export function label(at) {
  return at.toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true });
}

function done(at) {
  return { at, label: label(at), quiet: isQuiet(at) };
}

// Messages wait for the morning if they fall in quiet hours (9 PM to 9 AM).
export function nextSendTime(date) {
  const d = new Date(date);
  if (!isQuiet(d)) return d;
  if (d.getHours() >= 21) d.setDate(d.getDate() + 1);
  d.setHours(9, 0, 0, 0);
  return d;
}

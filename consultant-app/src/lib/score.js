// Sale: same rule as the n8n "Score Lead" step.
// Rent: Hot = moving in within 15 days and the rent fits the broker's minimum.
export const DEFAULT_RULES = {
  minBudgetLakh: 60,
  hotTimelines: ['Within 1 month', '1-3 months'],
  minRentK: 12,
  hotMoveInDays: 15,
};

export const TIMELINES = ['Within 1 month', '1-3 months', '3-6 months', '6+ months', 'Just exploring'];
export const TENANT_TYPES = ['Family', 'Working professionals', 'Bachelors', 'Company lease'];

const DAY = 864e5;
export const daysUntil = (dateStr, now = Date.now()) => {
  const d = new Date(`${dateStr}T12:00:00`);
  const n = new Date(now); n.setHours(12, 0, 0, 0);
  return Math.round((d - n) / DAY);
};

export function scoreLead(lead, rules = DEFAULT_RULES, now = Date.now()) {
  return lead.deal === 'rent' ? scoreRent(lead, rules, now) : scoreSale(lead, rules);
}

export function scoreSale(lead, rules = DEFAULT_RULES) {
  const b = String(lead.budget_lakh ?? '').trim();
  const t = String(lead.timeline ?? '').trim().toLowerCase();
  if (b === '' || t === '') return 'Pending';
  const fits = Number(b) >= Number(rules.minBudgetLakh);
  const soon = rules.hotTimelines.map((x) => x.toLowerCase()).includes(t);
  if (fits && soon) return 'Hot';
  if (fits || soon) return 'Warm';
  return 'Cold';
}

export function scoreRent(lead, rules = DEFAULT_RULES, now = Date.now()) {
  if (lead.rent_k == null || lead.rent_k === '' || !lead.move_in) return 'Pending';
  const fits = Number(lead.rent_k) >= rules.minRentK;
  const soon = daysUntil(lead.move_in, now) <= rules.hotMoveInDays;
  if (fits && soon) return 'Hot';
  if (fits || soon) return 'Warm';
  return 'Cold';
}

export function scoreReason(lead, rules = DEFAULT_RULES, now = Date.now()) {
  const s = scoreLead(lead, rules, now);
  if (lead.deal === 'rent') {
    if (s === 'Pending') return 'Rent or move-in date not answered yet';
    const days = daysUntil(lead.move_in, now);
    const fits = Number(lead.rent_k) >= rules.minRentK;
    return `Rent ₹${lead.rent_k}k ${fits ? 'meets' : 'is under'} ₹${rules.minRentK}k; moving in ${days <= 0 ? 'now' : `in ${days} day${days === 1 ? '' : 's'}`}${days <= rules.hotMoveInDays ? '' : ` (more than ${rules.hotMoveInDays} days away)`}`;
  }
  if (s === 'Pending') return 'Budget or buying timeline not answered yet';
  const fits = Number(lead.budget_lakh) >= Number(rules.minBudgetLakh);
  const soon = rules.hotTimelines.map((x) => x.toLowerCase()).includes(String(lead.timeline).toLowerCase());
  const budget = fits ? `Budget ${lead.budget_lakh} lakh meets ${rules.minBudgetLakh} lakh` : `Budget ${lead.budget_lakh} lakh is under ${rules.minBudgetLakh} lakh`;
  const time = soon ? `buying ${lead.timeline.toLowerCase()}` : `timeline "${lead.timeline}" is not within 3 months`;
  return `${budget}; ${time}`;
}

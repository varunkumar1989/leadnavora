// Same rule as the n8n "Score Lead" step, so the dashboard and n8n always agree.
export const DEFAULT_RULES = {
  minBudgetLakh: 60,
  hotTimelines: ['Within 1 month', '1-3 months'],
};

export const TIMELINES = ['Within 1 month', '1-3 months', '3-6 months', '6+ months', 'Just exploring'];

export function scoreLead(lead, rules = DEFAULT_RULES) {
  const b = String(lead.budget_lakh ?? '').trim();
  const t = String(lead.timeline ?? '').trim().toLowerCase();
  if (b === '' || t === '') return 'Pending';
  const fits = Number(b) >= Number(rules.minBudgetLakh);
  const soon = rules.hotTimelines.map((x) => x.toLowerCase()).includes(t);
  if (fits && soon) return 'Hot';
  if (fits || soon) return 'Warm';
  return 'Cold';
}

export function scoreReason(lead, rules = DEFAULT_RULES) {
  const s = scoreLead(lead, rules);
  if (s === 'Pending') return 'Budget or buying timeline not answered yet';
  const fits = Number(lead.budget_lakh) >= Number(rules.minBudgetLakh);
  const soon = rules.hotTimelines.map((x) => x.toLowerCase()).includes(String(lead.timeline).toLowerCase());
  const budget = fits ? `Budget ${lead.budget_lakh} lakh meets ${rules.minBudgetLakh} lakh` : `Budget ${lead.budget_lakh} lakh is under ${rules.minBudgetLakh} lakh`;
  const time = soon ? `buying ${lead.timeline.toLowerCase()}` : `timeline "${lead.timeline}" is not within 3 months`;
  return `${budget}; ${time}`;
}

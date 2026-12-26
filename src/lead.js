// Turns the form into the body the n8n workflow expects.
// Timeline words must match the n8n scoring rule exactly.
export const TIMELINES = ['Within 1 month', '1-3 months', '3-6 months', '6+ months', 'Just exploring'];
export const LOCATIONS = ['New Gurugram', 'Dwarka Expressway', 'Golf Course Extension Road', 'Sohna Road', 'Other'];

export function normalisePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  const ten = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits.length === 11 && digits.startsWith('0') ? digits.slice(1) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? `+91${ten}` : null;
}

export function validate(f, opts = {}) {
  const errors = {};
  const demo = !!opts.demo; // a demo booking needs no budget, location or timeline
  if (!String(f.name || '').trim() || String(f.name).trim().length < 2) errors.name = 'Please enter your name.';
  if (!normalisePhone(f.phone)) errors.phone = 'Please enter a 10-digit Indian mobile number.';
  const b = Number(f.budgetLakh);
  if (!demo && (!f.budgetLakh || !Number.isFinite(b) || b < 5 || b > 2000)) errors.budgetLakh = 'Please enter a budget between 5 and 2000 lakh.';
  if (!demo && !LOCATIONS.includes(f.location)) errors.location = 'Please pick a location.';
  if (!demo && !TIMELINES.includes(f.timeline)) errors.timeline = 'Please pick when you plan to buy.';
  if (!f.consent) errors.consent = 'Please tick the consent box so we can contact you.';
  return errors;
}

export function buildPayload(f, cfg) {
  return {
    name: String(f.name).trim().slice(0, 80),
    phone: normalisePhone(f.phone),
    source: cfg.SOURCE,
    property: cfg.PROPERTY,
    budgetLakh: String(Math.round(Number(f.budgetLakh))),
    location: f.location,
    timeline: f.timeline,
    consent: 'yes',
    consentText: 'Agreed on LeadNavora AI site to be contacted by phone or WhatsApp about this enquiry (reply STOP anytime)',
    consentAt: new Date().toISOString(),
  };
}

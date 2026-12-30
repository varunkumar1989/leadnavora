export const STATUS = {
  new: 'New', trying: 'Trying to reach', contacted: 'Contacted', visit_booked: 'Visit booked',
  visited: 'Visited', nurture: 'Nurture', lost: 'Not interested', invalid: 'Wrong number',
};
export const OUTCOME = { booked: 'Booked', visited: 'Visited', no_show: 'No-show', rescheduled: 'Moved' };
export const REMINDER_KIND = { retry: 'Retry call', call_back: 'Call back', visit: 'Site visit' };

export function ago(iso, now = Date.now()) {
  const m = Math.round((now - Date.parse(iso)) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return `${d} day${d === 1 ? '' : 's'} ago`;
}
export function until(iso, now = Date.now()) {
  const m = Math.round((Date.parse(iso) - now) / 60000);
  if (m < 0) return `${ago(iso, now).replace(' ago', '')} late`;
  if (m < 60) return `in ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `in ${h} h`;
  const d = Math.round(h / 24);
  return `in ${d} day${d === 1 ? '' : 's'}`;
}
export const when = (iso) => new Date(iso).toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
export const dayLabel = (iso) => new Date(iso).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
export const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
export const pct = (x) => (x == null ? 'n/a' : `${Math.round(x * 100)}%`);
export const waLink = (phone) => `https://wa.me/${String(phone).replace(/\D/g, '')}`;
export const toLocalInput = (d) => {
  const x = new Date(d); const pad = (n) => String(n).padStart(2, '0');
  return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}T${pad(x.getHours())}:${pad(x.getMinutes())}`;
};
export const money = (l) => (l.deal === 'rent'
  ? (l.rent_k ? `₹${l.rent_k}k/month` : 'Rent not answered')
  : (l.budget_lakh ? (l.budget_lakh >= 100 ? `₹${(l.budget_lakh / 100).toFixed(2).replace(/\.?0+$/, '')} crore` : `₹${l.budget_lakh} lakh`) : 'Budget not answered'));

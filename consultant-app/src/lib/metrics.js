// Numbers for each broker's results screen and Varun's admin view.
const MIN = 60e3;
const DAY = 864e5;

export function median(nums) {
  const a = nums.filter((n) => Number.isFinite(n)).sort((x, y) => x - y);
  if (!a.length) return null;
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}

export function brokerStats(db, brokerId, now = Date.now()) {
  const leads = db.leads.filter((l) => l.broker_id === brokerId);
  const ids = new Set(leads.map((l) => l.id));
  const events = db.events.filter((e) => ids.has(e.lead_id));
  const calls = events.filter((e) => e.kind === 'call');
  const missed = calls.filter((e) => ['not_connected', 'busy'].includes(e.outcome));
  const followed = missed.filter((c) => db.outbox.some((m) => m.lead_id === c.lead_id && Math.abs(Date.parse(m.send_at) - Date.parse(c.at)) <= 5 * MIN)
    || db.outbox.some((m) => m.lead_id === c.lead_id && m.status === 'scheduled' && Date.parse(m.send_at) > Date.parse(c.at) && Date.parse(m.send_at) - Date.parse(c.at) < 14 * 3600e3));
  const rems = db.reminders.filter((r) => ids.has(r.lead_id));
  const due = rems.filter((r) => Date.parse(r.due_at) <= now);
  const onTime = due.filter((r) => r.done_at && Date.parse(r.done_at) <= Date.parse(r.due_at) + 30 * MIN);
  const overdue = rems.filter((r) => !r.done_at && Date.parse(r.due_at) < now);
  const visits = db.visits.filter((v) => ids.has(v.lead_id));
  const activeDays = new Set(events.filter((e) => now - Date.parse(e.at) < 7 * DAY && ['call', 'note', 'visit', 'reminder', 'status'].includes(e.kind)).map((e) => new Date(e.at).toDateString())).size;
  return {
    leads: leads.length,
    hot: leads.filter((l) => l.score === 'Hot').length,
    rent: leads.filter((l) => l.deal === 'rent').length,
    medianReplyMin: median(leads.filter((l) => l.first_reply_at).map((l) => (Date.parse(l.first_reply_at) - Date.parse(l.received_at)) / MIN)),
    calls: calls.length,
    connectRate: calls.length ? calls.filter((c) => c.outcome === 'connected').length / calls.length : null,
    missed: missed.length,
    missedFollowed: missed.length ? followed.length / missed.length : null,
    remindersOnTime: due.length ? onTime.length / due.length : null,
    overdue: overdue.length,
    visitsBooked: visits.length,
    visitsDone: visits.filter((v) => v.outcome === 'visited').length,
    visitsPer100: leads.length ? (visits.length / leads.length) * 100 : null,
    activeDays,
    messages: db.outbox.filter((m) => ids.has(m.lead_id)).length,
  };
}

export function healthFlags(broker, stats, now = Date.now()) {
  const flags = [];
  const hours = (now - Date.parse(broker.last_login_at)) / 3600e3;
  if (hours > 72) flags.push(`No login for ${Math.floor(hours / 24)} days`);
  if (stats.overdue > 5) flags.push(`${stats.overdue} overdue reminders`);
  if (stats.missedFollowed != null && stats.missedFollowed < 0.9) flags.push('Missed calls not followed up');
  return flags;
}

export function pilotDay(broker, now = Date.now()) {
  return Math.min(30, Math.floor((now - Date.parse(broker.pilot_start)) / DAY) + 1);
}

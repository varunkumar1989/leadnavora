// Message texts. In the live version the WhatsApp ones are Meta-approved templates
// and the SMS ones are DLT-registered templates. Here they are only shown, never sent.
const first = (name) => String(name).replace(/\s*\(test\)$/, '').split(' ')[0];

export function enquiry(lead) {
  const bhk = lead.bhk ? `${lead.bhk} ` : '';
  return lead.deal === 'rent' ? `${bhk}rental in ${lead.location || 'your area'}` : `${bhk}${lead.property ? `at ${lead.property}` : 'home'}`;
}

export const TEMPLATES = {
  greeting: (l, b, a) => l.deal === 'rent'
    ? `Hi ${first(l.name)}, thanks for your enquiry about a ${enquiry(l)}. I'm ${a} from ${b}. To share the right homes: 1) your monthly rent range 2) preferred area 3) move-in date 4) family or working professionals? Reply STOP to opt out.`
    : `Hi ${first(l.name)}, thanks for your enquiry about ${enquiry(l)}. I'm ${a} from ${b}. To share the right options: 1) your budget 2) preferred area 3) when you plan to buy? Reply STOP to opt out.`,
  missed_call: (l, b, a) => `Hi ${first(l.name)}, this is ${a} from ${b}. I just called about your ${enquiry(l)} enquiry. When is a good time to talk? Reply with a time, for example "tomorrow 6 PM".`,
  missed_call_final: (l, b, a) => `Hi ${first(l.name)}, I tried calling a few times about your ${enquiry(l)} enquiry. Whenever you're ready, reply here with a time and I'll call you then. ${a}, ${b}`,
  callback_confirm: (l, b, a, when) => `Thanks ${first(l.name)}. I'll call you on ${when}. ${a}, ${b}`,
  visit_confirm: (l, b, a, when, place) => `Hi ${first(l.name)}, your visit to ${place} is booked for ${when}. I'll share the location pin before. ${a}, ${b}`,
  visit_reminder: (l, b, a, when, place) => `Reminder: your visit to ${place} is on ${when}. Reply here if you need to move it. ${a}, ${b}`,
  sms_missed_call: (l, b, a) => `${b}: Hi ${first(l.name)}, ${a} called about your property enquiry. Reply or call back at a time that suits you.`,
};

export const TEMPLATE_NAMES = {
  greeting: 'New lead greeting',
  missed_call: 'Missed call',
  missed_call_final: 'Missed call, last try',
  callback_confirm: 'Call-back confirmation',
  visit_confirm: 'Visit confirmation',
  visit_reminder: 'Visit reminder',
  sms_missed_call: 'Missed call (SMS backup)',
};

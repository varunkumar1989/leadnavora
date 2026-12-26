import { createContext, useContext } from 'react';

// English and Hindi copy for the key sections. Everything else stays in English.
export const T = {
  en: {
    heroK: 'AI lead follow-up for real estate consultants', heroA: 'Every lead answered.', heroB: 'In under a minute.',
    heroP: 'LeadNavora AI takes every enquiry from your website, portals and ads, scores it Hot, Warm or Cold in a second, replies on WhatsApp and tells you who to call first. Shown here on a made-up luxury project.',
    heroBtn1: 'Book a free demo', heroBtn2: 'See how it works',
    resK: 'A sample month with LeadNavora AI', resNote: 'Sample figures from a demo month, not results from a real customer.',
    res: [['< 60 sec', 'first reply to every new enquiry'], ['214', 'old leads loaded, scored and followed up'], ['18', 'site visits booked, up from 2']],
    howK: 'How LeadNavora AI works', howA: 'From enquiry to site visit,', howB: 'nothing waits.',
    steps: [['You enquire', 'Name, budget, area and when you plan to buy. That is all.'], ['Scored in a second', 'LeadNavora AI marks the lead Hot, Warm, Cold or Pending.'], ['Instant reply', 'A WhatsApp reply in under a minute. Switched off in this demo.'], ['Consultant dashboard', "Hot leads sit on top of today's list with the next step."], ['Old leads revived', 'Leads from a diary or Excel sheet are loaded, scored and followed up.']],
    enqK: 'Try it as a buyer', enqA: 'One enquiry.', enqB: 'Scored in a second.', enqP: 'Send a test enquiry with your own details. LeadNavora AI reads your budget and timeline and scores the lead in about a second.',
    fName: 'Your name', fPhone: 'Mobile number', fBudget: 'Budget in lakh', fLoc: 'Preferred location', fTime: 'When do you plan to buy?',
    pilotK: 'Free 2-week pilot', pilotA: 'Try LeadNavora AI on', pilotB: 'your own leads.', pilotBtn: 'Book a demo',
    pilot: ['Your website form, portal emails and old Excel sheet connected', 'Every new lead scored and answered in under a minute', 'A daily list of who to call first, in your inbox', 'No card, no lock-in. Your data stays yours'],
    fK: 'Why LeadNavora AI', fA: 'Every lead answered.', fB: 'No deal missed.',
    fP: "LeadNavora AI replies to every enquiry in under a minute, puts hot buyers on top of your call list and brings old leads back, so your team books more site visits. Built by Varun Kumar, 15+ years in operations and verification.",
    fBtn: 'Connect on LinkedIn', wa: 'Chat with us', waTalk: 'Chat on WhatsApp',
  },
  hi: {
    heroK: 'रियल एस्टेट कंसल्टेंट्स के लिए AI लीड फ़ॉलो-अप', heroA: 'हर लीड को जवाब।', heroB: 'एक मिनट के अंदर।',
    heroP: 'LeadNavora AI आपकी वेबसाइट, पोर्टल और विज्ञापनों से हर enquiry लेता है, एक सेकंड में Hot, Warm या Cold स्कोर करता है, WhatsApp पर जवाब देता है और बताता है कि पहले किसे कॉल करना है। यहाँ एक काल्पनिक लग्ज़री प्रोजेक्ट पर दिखाया गया है।',
    heroBtn1: 'फ़्री डेमो बुक करें', heroBtn2: 'देखें कैसे काम करता है',
    resK: 'LeadNavora AI के साथ एक सैंपल महीना', resNote: 'डेमो महीने के सैंपल आँकड़े, किसी असली ग्राहक के नतीजे नहीं।',
    res: [['< 60 सेकंड', 'हर नई enquiry का पहला जवाब'], ['214', 'पुरानी लीड्स लोड, स्कोर और फ़ॉलो-अप हुईं'], ['18', 'साइट विज़िट बुक हुईं, पहले सिर्फ़ 2']],
    howK: 'LeadNavora AI कैसे काम करता है', howA: 'Enquiry से साइट विज़िट तक,', howB: 'कुछ भी नहीं रुकता।',
    steps: [['आप enquiry करते हैं', 'नाम, बजट, इलाका और कब खरीदना है। बस इतना ही।'], ['एक सेकंड में स्कोर', 'LeadNavora AI लीड को Hot, Warm, Cold या Pending मार्क करता है।'], ['तुरंत जवाब', 'एक मिनट के अंदर WhatsApp जवाब। इस डेमो में बंद है।'], ['कंसल्टेंट डैशबोर्ड', 'Hot लीड्स आज की लिस्ट में सबसे ऊपर, अगले कदम के साथ।'], ['पुरानी लीड्स फिर से', 'डायरी या Excel शीट की लीड्स लोड, स्कोर और फ़ॉलो-अप होती हैं।']],
    enqK: 'वर्कफ़्लो आज़माएँ', enqA: 'एक enquiry।', enqB: 'एक सेकंड में स्कोर।', enqP: 'अपनी जानकारी के साथ एक टेस्ट enquiry भेजें। LeadNavora AI आपका बजट और टाइमलाइन पढ़कर लगभग एक सेकंड में लीड को स्कोर करता है।',
    fName: 'आपका नाम', fPhone: 'मोबाइल नंबर', fBudget: 'बजट (लाख में)', fLoc: 'पसंदीदा इलाका', fTime: 'आप कब खरीदना चाहते हैं?',
    pilotK: 'फ़्री 2-हफ़्ते का पायलट', pilotA: 'LeadNavora AI को आज़माएँ', pilotB: 'अपनी ही लीड्स पर।', pilotBtn: 'डेमो बुक करें',
    pilot: ['आपका वेबसाइट फ़ॉर्म, पोर्टल ईमेल और पुरानी Excel शीट जुड़ जाती है', 'हर नई लीड एक मिनट में स्कोर होकर जवाब पाती है', 'रोज़ की लिस्ट कि पहले किसे कॉल करना है, आपके इनबॉक्स में', 'कोई कार्ड नहीं, कोई लॉक-इन नहीं। आपका डेटा आपका'],
    fK: 'LeadNavora AI क्यों', fA: 'हर लीड को जवाब।', fB: 'कोई डील नहीं छूटती।',
    fP: 'LeadNavora AI हर enquiry का जवाब एक मिनट में देता है, Hot खरीदारों को कॉल लिस्ट में सबसे ऊपर रखता है और पुरानी लीड्स को वापस लाता है, ताकि आपकी टीम ज़्यादा साइट विज़िट बुक करे। वरुण कुमार द्वारा बनाया गया, ऑपरेशंस और वेरिफ़िकेशन में 15+ साल का अनुभव।',
    fBtn: 'LinkedIn पर जुड़ें', wa: 'हमसे चैट करें', waTalk: 'WhatsApp पर बात करें',
  },
};
export const LangCtx = createContext({ lang: 'en', t: T.en, setLang: () => {} });
export const useLang = () => useContext(LangCtx);

import { createContext, useContext } from 'react';

// English and Hindi copy for the key sections. Everything else stays in English.
export const T = {
  en: {
    heroK: 'Demo project · New Gurugram', heroA: 'Luxury homes.', heroB: 'Leads that never wait.',
    heroP: 'LeadNavora Residences is a made-up luxury project, presented by LeadNavora AI, built to show how a broker can answer every enquiry in under a minute and bring old leads back to life.',
    heroBtn1: 'Step inside a home', heroBtn2: 'Watch the two stories',
    resK: 'A sample month with LeadNavora AI', resNote: 'Sample figures from a demo month, not results from a real customer.',
    res: [['< 60 sec', 'first reply to every new enquiry'], ['214', 'old leads loaded, scored and followed up'], ['18', 'site visits booked, up from 2']],
    howK: 'How LeadNavora AI works', howA: 'From enquiry to site visit,', howB: 'nothing waits.',
    steps: [['You enquire', 'Name, budget, area and when you plan to buy. That is all.'], ['Scored in a second', 'LeadNavora AI marks the lead Hot, Warm, Cold or Pending.'], ['Instant reply', 'A WhatsApp reply in under a minute. Switched off in this demo.'], ['Broker dashboard', "Hot leads sit on top of today's list with the next step."], ['Old leads revived', 'Leads from a diary or Excel sheet are loaded, scored and followed up.']],
    enqK: 'Try the workflow', enqA: 'One enquiry.', enqB: 'Scored in a second.', enqP: 'Send a test enquiry with your own details. LeadNavora AI reads your budget and timeline and scores the lead in about a second.',
    fName: 'Your name', fPhone: 'Mobile number', fBudget: 'Budget in lakh', fLoc: 'Preferred location', fTime: 'When do you plan to buy?',
    pilotK: 'Free 2-week pilot', pilotA: 'Try LeadNavora AI on', pilotB: 'your own leads.', pilotBtn: 'Book a demo',
    pilot: ['Your website form, portal emails and old Excel sheet connected', 'Every new lead scored and answered in under a minute', 'A daily list of who to call first, in your inbox', 'No card, no lock-in. Your data stays yours'],
    fK: 'The founder', fA: 'Built by someone who', fB: 'checks every detail.',
    fP: "I'm Varun Kumar. I've spent 18 years in operations, much of it in fraud checks and time-sensitive verification, where a missed follow-up costs real money. LeadNavora AI brings that same discipline to real estate leads, with simple AI workflows a broker can trust.",
    fBtn: 'Connect on LinkedIn', wa: 'Chat with us', waTalk: 'Chat on WhatsApp',
  },
  hi: {
    heroK: 'डेमो प्रोजेक्ट · न्यू गुरुग्राम', heroA: 'लग्ज़री घर।', heroB: 'लीड्स जो कभी इंतज़ार नहीं करतीं।',
    heroP: 'LeadNavora Residences एक काल्पनिक लग्ज़री प्रोजेक्ट है, जिसे LeadNavora AI ने यह दिखाने के लिए बनाया है कि ब्रोकर हर enquiry का जवाब एक मिनट के अंदर कैसे दे सकता है और पुरानी लीड्स को फिर से ज़िंदा कैसे कर सकता है।',
    heroBtn1: 'घर के अंदर देखें', heroBtn2: 'दोनों कहानियाँ देखें',
    resK: 'LeadNavora AI के साथ एक सैंपल महीना', resNote: 'डेमो महीने के सैंपल आँकड़े, किसी असली ग्राहक के नतीजे नहीं।',
    res: [['< 60 सेकंड', 'हर नई enquiry का पहला जवाब'], ['214', 'पुरानी लीड्स लोड, स्कोर और फ़ॉलो-अप हुईं'], ['18', 'साइट विज़िट बुक हुईं, पहले सिर्फ़ 2']],
    howK: 'LeadNavora AI कैसे काम करता है', howA: 'Enquiry से साइट विज़िट तक,', howB: 'कुछ भी नहीं रुकता।',
    steps: [['आप enquiry करते हैं', 'नाम, बजट, इलाका और कब खरीदना है। बस इतना ही।'], ['एक सेकंड में स्कोर', 'LeadNavora AI लीड को Hot, Warm, Cold या Pending मार्क करता है।'], ['तुरंत जवाब', 'एक मिनट के अंदर WhatsApp जवाब। इस डेमो में बंद है।'], ['ब्रोकर डैशबोर्ड', 'Hot लीड्स आज की लिस्ट में सबसे ऊपर, अगले कदम के साथ।'], ['पुरानी लीड्स फिर से', 'डायरी या Excel शीट की लीड्स लोड, स्कोर और फ़ॉलो-अप होती हैं।']],
    enqK: 'वर्कफ़्लो आज़माएँ', enqA: 'एक enquiry।', enqB: 'एक सेकंड में स्कोर।', enqP: 'अपनी जानकारी के साथ एक टेस्ट enquiry भेजें। LeadNavora AI आपका बजट और टाइमलाइन पढ़कर लगभग एक सेकंड में लीड को स्कोर करता है।',
    fName: 'आपका नाम', fPhone: 'मोबाइल नंबर', fBudget: 'बजट (लाख में)', fLoc: 'पसंदीदा इलाका', fTime: 'आप कब खरीदना चाहते हैं?',
    pilotK: 'फ़्री 2-हफ़्ते का पायलट', pilotA: 'LeadNavora AI को आज़माएँ', pilotB: 'अपनी ही लीड्स पर।', pilotBtn: 'डेमो बुक करें',
    pilot: ['आपका वेबसाइट फ़ॉर्म, पोर्टल ईमेल और पुरानी Excel शीट जुड़ जाती है', 'हर नई लीड एक मिनट में स्कोर होकर जवाब पाती है', 'रोज़ की लिस्ट कि पहले किसे कॉल करना है, आपके इनबॉक्स में', 'कोई कार्ड नहीं, कोई लॉक-इन नहीं। आपका डेटा आपका'],
    fK: 'फ़ाउंडर', fA: 'उसने बनाया जो', fB: 'हर डिटेल चेक करता है।',
    fP: 'मैं वरुण कुमार हूँ। मैंने 18 साल ऑपरेशंस में बिताए हैं, ज़्यादातर फ़्रॉड चेक और समय-सीमा वाले वेरिफ़िकेशन में, जहाँ एक छूटा हुआ फ़ॉलो-अप असली पैसे का नुकसान करता है। LeadNavora AI वही अनुशासन रियल एस्टेट लीड्स में लाता है, आसान AI वर्कफ़्लो के साथ जिन पर ब्रोकर भरोसा कर सके।',
    fBtn: 'LinkedIn पर जुड़ें', wa: 'हमसे चैट करें', waTalk: 'WhatsApp पर बात करें',
  },
};
export const LangCtx = createContext({ lang: 'en', t: T.en, setLang: () => {} });
export const useLang = () => useContext(LangCtx);

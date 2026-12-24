// All media is free stock (Pexels / Unsplash), hotlinked, and credited in the footer.
// Representative footage only: none of it shows this made-up project.
const V = 'https://videos.pexels.com/video-files/';
export const U = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const POSTER = U('1787055482226-8544df1e754a', 1800);

// Opening sequence: empty land -> construction -> tower -> surroundings -> luxury home -> arriving home.
export const INTRO = [
  { src: V + '33011643/14068626_2560_1440_60fps.mp4', kicker: 'Chapter 01', line: 'It begins with open land.' },
  { src: V + '18563093/18563093-hd_1920_1080_25fps.mp4', kicker: 'Chapter 02', line: 'Built with patience, floor by floor.' },
  { src: V + '35082942/14862655_1920_1080_60fps.mp4', kicker: 'Chapter 03', line: 'A modern tower with glass balconies.' },
  { src: V + '28947949/12525639_1440_2560_30fps.mp4', kicker: 'Chapter 04', line: 'Private villas around a resort-style pool.' },
  { src: V + '34874523/14777095_2560_1440_25fps.mp4', kicker: 'Chapter 05', line: 'Step into a furnished luxury home.' },
  { src: V + '8344926/8344926-uhd_2560_1440_25fps.mp4', kicker: 'Chapter 06', line: 'Drive in. You are home.' },
];

export const HOMES = [
  {
    id: 'villa', label: 'Villa', title: 'Sample luxury villa', video: V + '17224719/17224719-uhd_2560_1440_30fps.mp4',
    size: '4 BHK · 3,200 sq ft', price: 'from 3.4 crore', tag: 'Private garden · Double height',
    features: ['Double-height living room with garden view', 'Private lawn and covered parking for two cars', 'Master suite with walk-in wardrobe', 'Modular kitchen with island', 'Rooftop terrace'],
    furnishing: [['Living', '3-seater sofa, two lounge chairs, wool rug'], ['Dining', '6-seater oak table, pendant lights'], ['Master suite', 'King bed, upholstered headboard, reading chair'], ['Terrace', 'Outdoor sofa, planters, string lights']],
  },
  {
    id: 'flat', label: 'Flat', title: 'Sample 2 BHK flat', video: V + '38231071/16231761_2560_1440_60fps.mp4',
    size: '2 BHK · 1,250 sq ft', price: 'from 85 lakh', tag: 'City view · Smart layout',
    features: ['Open living and dining with full-height windows', 'Two bedrooms with attached baths', 'Utility balcony and store', 'Video door phone and smart locks', 'Covered parking for one car'],
    furnishing: [['Living', 'L-shaped sofa, round coffee table, floor lamp'], ['Dining', '4-seater round table'], ['Bedroom', 'Queen bed, side tables, wardrobe'], ['Balcony', 'Two chairs and a small table']],
  },
  {
    id: 'apartment', label: 'Apartment', title: 'Sample 3 BHK apartment', video: V + '37674124/15971326_1080_1920_60fps.mp4',
    size: '3 BHK · 1,650 sq ft', price: 'from 1.15 crore', tag: 'High floor · Corner unit',
    features: ['Corner unit with light on two sides', 'Three bedrooms, one with a study nook', 'Wrap-around balcony', 'Clubhouse, pool and gym access', 'Two covered parking spots'],
    furnishing: [['Living', 'Modular sofa, low TV unit, accent armchair'], ['Study nook', 'Desk, task chair, wall shelf'], ['Kids room', 'Bunk bed, play mat'], ['Balcony', 'Swing chair and planters']],
  },
];

// The broker's story: fictional characters, stock footage and drawn animation.
// Narration files are public/audio/story-N.mp3 (Kokoro open voices).
export const STORY = [
  { clip: V + '8344926/8344926-uhd_2560_1440_25fps.mp4', title: 'Meet Rohan', act: 'before', overlay: 'car', speakers: [['Narrator', 'Meet Rohan. A successful broker in Gurugram, with a busy office and a luxury car.']] },
  { clip: V + '7640684/7640684-hd_1920_1080_25fps.mp4', title: 'The bills keep climbing', act: 'before', overlay: 'spend', speakers: [['Narrator', 'But every month, the bills keep climbing. Portal fees, ads, salaries, and office rent.']] },
  { clip: V + '8052442/8052442-hd_1080_1920_30fps.mp4', title: 'Calls that go nowhere', act: 'before', overlay: 'missed', speakers: [['Narrator', 'His team makes dozens of calls a day. Many buyers never pick up, and the missed calls pile up.']] },
  { clip: V + '4872863/4872863-hd_1920_1080_25fps.mp4', title: 'Lost in the diary', act: 'before', overlay: 'diary', speakers: [['Narrator', 'The buyers who did show interest end up in a diary, or an Excel sheet nobody opens again.']] },
  { clip: V + '7983982/7983982-hd_1920_1080_25fps.mp4', title: 'A hard talk at the office', act: 'before', overlay: 'talk', speakers: [['Rohan', "What happened to last month's leads?"], ['Sales agent', "Sir, there were too many calls. I couldn't follow up with everyone."]] },
  { clip: V + '8061605/8061605-uhd_2560_1440_25fps.mp4', title: 'Where did the money go?', act: 'before', overlay: 'drive', speakers: [['Narrator', 'He drives home late, wondering where all that money went.']] },
  { clip: null, title: 'The turn', act: 'after', overlay: 'workflow', speakers: [['Narrator', 'Then he finds LeadNavora AI, a simple lead workflow.']] },
  { clip: V + '6786343/6786343-uhd_2560_1440_25fps.mp4', title: 'Answered in under a minute', act: 'after', blur: true, overlay: 'reply', speakers: [['Narrator', 'Every new enquiry gets a WhatsApp reply in under a minute, and each lead is scored: hot, warm, cold, or pending.']] },
  { clip: V + '4872863/4872863-hd_1920_1080_25fps.mp4', title: 'Old leads, back to life', act: 'after', blur: true, overlay: 'import', speakers: [['Narrator', 'Old leads from the diary and the sheet are loaded in, and the hot ones are called first.']] },
  { clip: V + '7414129/7414129-hd_1920_1080_24fps.mp4', title: 'Visits and deals', act: 'after', overlay: 'deals', speakers: [['Narrator', 'Site visits fill up. Deals start closing.']] },
  { clip: V + '5418712/5418712-uhd_2560_1440_25fps.mp4', title: 'A happy broker', act: 'after', overlay: 'thanks', speakers: [['Rohan', 'Thank you, LeadNavora! My team finally calls the right buyers first, and the ad money is working again.']] },
  { clip: V + '35082942/14862655_1920_1080_60fps.mp4', title: 'No lead forgotten', act: 'after', overlay: 'end', speakers: [['Narrator', "Every enquiry answered. Every old lead followed up. That's LeadNavora AI."]] },
].map((s, i) => ({ ...s, audio: `/audio/story-${i + 1}.mp3` }));

export const ROOMS = [
  { name: 'Living room', photo: '1745429523617-0d837856ca35', by: 'POOJAN THANEKAR', items: [['3-seater fabric sofa', '210 cm', 'Deep seats in a warm neutral'], ['Round coffee table', '80 cm', 'Solid wood, soft edges'], ['Floor lamp', '160 cm', 'Warm light for evenings'], ['Wool rug', '160 x 230 cm', 'Anchors the seating'], ['Wall shelf', '120 cm', 'Books and a few plants']] },
  { name: 'Sunlit lounge', photo: '1772797583328-f83bc3f94f80', by: 'Puscas Adryan', items: [['L-shaped sofa', '260 x 170 cm', 'Room for the whole family'], ['Oak side table', '45 cm', 'Beside the reading corner'], ['Sheer curtains', 'Full height', 'Soft daylight all day'], ['Indoor plant', '120 cm', 'A large leafy plant'], ['Reading chair', '75 cm', 'With a footstool']] },
  { name: 'Dining corner', photo: '1600493505873-cddd69453072', by: 'Collov Home Design', items: [['Round wooden table', '110 cm', 'Seats four'], ['Upholstered chairs', 'Set of 4', 'Easy-clean fabric'], ['Pendant light', '45 cm', 'Hung low over the table'], ['Sideboard', '160 cm', 'Crockery and linen']] },
  { name: 'Big-window living', photo: '1665249934445-1de680641f50', by: 'Danilo Rios', items: [['Modular sofa', '3 pieces', 'Rearrange as you like'], ['Low TV unit', '180 cm', 'Hidden cable tray'], ['Blackout blinds', 'Full width', 'For movie nights'], ['Accent armchair', '80 cm', 'A pop of colour']] },
  { name: 'Tower view', photo: '1559998852-f8ab898d889e', by: 'Omkar Jadhav', note: 'Sample tower: 24 floors, 4 homes per floor.' },
  { name: 'Towers', photo: '1775582336464-7a5311bf6848', by: 'Ishaan Sen', note: 'Sample site: 3 towers around a central garden.' },
];

export const PLANS = [
  { name: '2 BHK', area: '1,250 sq ft', price: 85, label: 'from 85 lakh' },
  { name: '3 BHK', area: '1,650 sq ft', price: 115, label: 'from 1.15 crore' },
  { name: '3 BHK + study', area: '1,900 sq ft', price: 135, label: 'from 1.35 crore' },
  { name: '4 BHK villa', area: '3,200 sq ft', price: 340, label: 'from 3.4 crore' },
];

export const AMENITIES = ['Clubhouse and infinity pool', 'Spa and steam room', 'Concierge desk', 'Kids play area', 'Jogging track', 'Co-working lounge', 'EV charging', '24x7 security', 'Rainwater harvesting', 'Power backup'];

// Illustrative only. A real project page would show checked travel times.
export const NEARBY = [
  ['Metro station', '10 min'], ['International school', '8 min'], ['Multi-speciality hospital', '12 min'], ['Airport', '35 min'], ['Shopping mall', '15 min'], ['Expressway', '5 min'],
];

export const FAQ = [
  ['Is LeadNavora Residences a real project?', "No. It's a sample project made to show how LeadNavora AI's lead automation works. Nothing here is for sale."],
  ['What happens after I send the form?', 'Your enquiry goes to a test n8n workflow. It reads your budget and timeline and scores the lead Hot, Warm, Cold or Pending in about a second. In a real setup the broker would get an alert and you would get a WhatsApp reply. Those messages are switched off in this demo.'],
  ['How is a lead scored?', 'Hot means a budget of 60 lakh or more and buying within 3 months. Warm means one of the two. Cold means neither. Pending means the budget or timeline is missing.'],
  ['What happens to my details?', 'They are used only for this test, are not shared or sold, and are deleted within 90 days.'],
  ['Where is the RERA number?', 'A real project page must show its RERA registration number. This demo has none, because it is not a real project.'],
  ['Can a broker use this for their own leads?', 'Yes. The same workflow can score new enquiries and old leads from a diary or an Excel sheet, so the team calls the right buyers first.'],
];

export const CREDITS = {
  photos: 'hrishikesh chhatre, Omkar Jadhav, Ishaan Sen, POOJAN THANEKAR, Puscas Adryan, Collov Home Design, Danilo Rios / Unsplash; RDNE Stock project, Ketut Subiyanto, Yan Krukau / Pexels',
  videos: 'Altaf Shah, Sururi Ballıdağ Director, Nothing Ahead, Djimmer Koster, Hamza Awan, Rene Strgar, yali chen, Sajjad Hossen, RDNE Stock project, Marcus Aurelius, Tima Miroshnichenko, Yan Krukau, Pavel Danilyuk, Thirdman, Yaroslav Shuraev / Pexels',
};

// All media is free stock (Pexels / Unsplash licence, no credit required), hotlinked. Sources are listed in CREDITS.md.
// Representative footage only: none of it shows this made-up project.
const V = 'https://videos.pexels.com/video-files/';
export const P = (id, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
export const U = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const POSTER = U('1787055482226-8544df1e754a', 1800);

// Opening sequence: empty land -> construction -> tower -> surroundings -> luxury home -> arriving home.
export const INTRO = [
  { src: V + '33011643/14068626_2560_1440_60fps.mp4', kicker: 'Chapter 01', line: 'It begins with open land.' },
  { src: V + '18563093/18563093-hd_1920_1080_25fps.mp4', kicker: 'Chapter 02', line: 'Built with patience, floor by floor.' },
  { src: V + '31383775/13391495_2560_1440_60fps.mp4', kicker: 'Chapter 03', line: 'From the sky: towers of glass and light.' },
  { src: V + '35126536/14880687_1920_1080_30fps.mp4', kicker: 'Chapter 04', line: 'Close to the whole city, high above it.' },
  { src: V + '28947949/12525639_1440_2560_30fps.mp4', kicker: 'Chapter 05', line: 'Private villas around a resort-style pool.' },
  { src: V + '34874523/14777095_2560_1440_25fps.mp4', kicker: 'Chapter 06', line: 'Step into a furnished luxury home.' },
  { src: V + '8344926/8344926-uhd_2560_1440_25fps.mp4', kicker: 'Chapter 07', line: 'Drive in. You are home.' },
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
    id: 'apartment', label: 'Apartment', title: 'Sample 3 BHK apartment', video: V + '31383775/13391495_2560_1440_60fps.mp4',
    size: '3 BHK · 1,650 sq ft', price: 'from 1.15 crore', tag: 'High floor · Corner unit',
    features: ['Corner unit with light on two sides', 'Three bedrooms, one with a study nook', 'Wrap-around balcony', 'Clubhouse, pool and gym access', 'Two covered parking spots'],
    furnishing: [['Living', 'Modular sofa, low TV unit, accent armchair'], ['Study nook', 'Desk, task chair, wall shelf'], ['Kids room', 'Bunk bed, play mat'], ['Balcony', 'Swing chair and planters']],
  },
];

// The real estate consultant's story: fictional characters, real stock footage and photos of models.
// Narration files are public/audio/story-N.mp3 (Kokoro open voices).
export const STORY = [
  { clip: V + '4992976/4992976-uhd_2560_1440_30fps.mp4', title: 'Meet Rohan', act: 'before', overlay: 'car', speakers: [['Narrator', 'Meet Rohan. A successful real estate consultant in Gurugram, with a busy office and a luxury car.']] },
  { clip: V + '7640684/7640684-hd_1920_1080_25fps.mp4', title: 'The bills keep climbing', act: 'before', overlay: 'spend', speakers: [['Narrator', 'But every month, the bills keep climbing. Portal fees, ads, salaries, and office rent.']] },
  { clip: V + '8052442/8052442-hd_1080_1920_30fps.mp4', title: 'Calls that go nowhere', act: 'before', overlay: 'missed', speakers: [['Narrator', 'His team makes dozens of calls a day. Many buyers never pick up, and the missed calls pile up.']] },
  { clip: V + '4872863/4872863-hd_1920_1080_25fps.mp4', title: 'Lost in the diary', act: 'before', overlay: 'diary', speakers: [['Narrator', 'The buyers who did show interest end up in a diary, or an Excel sheet nobody opens again.']] },
  { clip: V + '7983982/7983982-hd_1920_1080_25fps.mp4', title: 'A hard talk at the office', act: 'before', overlay: 'talk', speakers: [['Rohan', "What happened to last month's leads?"], ['Sales agent', "Sir, there were too many calls. I couldn't follow up with everyone."]] },
  { clip: V + '4992974/4992974-uhd_2560_1440_30fps.mp4', title: 'Where did the money go?', act: 'before', overlay: 'drive', speakers: [['Narrator', 'He drives home late, wondering where all that money went.']] },
  { clip: null, title: 'The turn', act: 'after', overlay: 'workflow', speakers: [['Narrator', 'Then he finds LeadNavora AI, a simple lead workflow.']] },
  { clip: V + '6786343/6786343-uhd_2560_1440_25fps.mp4', title: 'Answered in under a minute', act: 'after', blur: true, overlay: 'reply', speakers: [['Narrator', 'Every new enquiry gets a WhatsApp reply in under a minute, and each lead is scored: hot, warm, cold, or pending.']] },
  { clip: V + '4872863/4872863-hd_1920_1080_25fps.mp4', title: 'Old leads, back to life', act: 'after', blur: true, overlay: 'import', speakers: [['Narrator', 'Old leads from the diary and the sheet are loaded in, and the hot ones are called first.']] },
  { clip: V + '7414129/7414129-hd_1920_1080_24fps.mp4', title: 'Visits and deals', act: 'after', overlay: 'deals', speakers: [['Narrator', 'Site visits fill up. Deals start closing.']] },
  { clip: V + '4992567/4992567-uhd_2560_1440_30fps.mp4', title: 'A happy consultant', act: 'after', overlay: 'thanks', speakers: [['Rohan', 'Thank you, LeadNavora AI! My team finally calls the right buyers first, and the ad money is working again.']] },
  { clip: V + '35082942/14862655_1920_1080_60fps.mp4', title: 'No lead forgotten', act: 'after', overlay: 'end', speakers: [['Narrator', "Every enquiry answered. Every old lead followed up. That's LeadNavora AI."]] },
].map((s, i) => ({ ...s, audio: `/audio/story-${i + 1}.mp3` }));

// The buyer's story: Priya (fictional), real stock footage of models, UI overlays.
// Narration files are public/audio/buyer-N.mp3 (Kokoro open voices).
export const BUYER = [
  { clip: V + '8061371/8061371-uhd_2560_1440_25fps.mp4', title: 'Meet Priya', act: 'before', overlay: 'priya', speakers: [['Narrator', 'Meet Priya. She wants a 3 BHK in Gurugram, near her office, under 1.3 crore.']] },
  { clip: V + '8061373/8061373-uhd_2560_1440_25fps.mp4', title: 'Calls about the wrong homes', act: 'before', overlay: 'calls', speakers: [['Narrator', 'She fills enquiry forms on five websites. Then the calls start, at odd hours, about the wrong homes.']] },
  { clip: V + '8061369/8061369-uhd_2560_1440_25fps.mp4', title: 'Not what she asked for', act: 'before', overlay: 'complain', speakers: [['Priya', 'I asked for a 3 BHK under 1.3 crore. Why do I keep getting 2 BHK offers far away?']] },
  { clip: V + '8061375/8061375-uhd_2560_1440_25fps.mp4', title: 'Nobody calls back', act: 'before', overlay: 'waiting', speakers: [['Narrator', "Weeks pass. Her enquiry sits in someone's sheet, and nobody calls back. She almost gives up."]] },
  { clip: V + '6786343/6786343-uhd_2560_1440_25fps.mp4', blur: true, title: 'One short form', act: 'after', overlay: 'form', speakers: [['Narrator', 'Then she enquires on a LeadNavora AI site. Budget, area and timeline, in one short form.']] },
  { clip: V + '6786343/6786343-uhd_2560_1440_25fps.mp4', blur: true, title: 'The right homes, in a minute', act: 'after', overlay: 'wa', speakers: [['Narrator', 'Within a minute, a WhatsApp message arrives, with two homes that match her budget and area.']] },
  { clip: V + '6786343/6786343-uhd_2560_1440_25fps.mp4', blur: true, title: "The consultant's details", act: 'after', overlay: 'brokercard', speakers: [['Narrator', "The message has the real estate consultant's name, his number, and a button to book a site visit."]] },
  { clip: V + '4993132/4993132-uhd_2560_1440_30fps.mp4', title: 'A consultant who calls back', act: 'after', overlay: 'call', speakers: [['Rohan', "Hi Priya, this is Rohan. I've shortlisted two 3 BHK homes under 1.3 crore. Shall we visit on Saturday?"], ['Priya', 'Yes, Saturday at eleven works for me.']] },
  { clip: V + '29466047/12684305_1920_1080_30fps.mp4', title: 'The site visit', act: 'after', overlay: 'reminder', speakers: [['Narrator', 'A reminder comes the evening before. On Saturday, she walks through both homes.']] },
  { clip: V + '8061365/uhd_25fps.mp4', title: 'A happy buyer', act: 'after', overlay: 'happy', speakers: [['Priya', 'Thank you, LeadNavora AI! One message, the right home, and a real estate consultant who actually called back.']] },
  { clip: V + '35082942/14862655_1920_1080_60fps.mp4', title: 'The right home, on time', act: 'after', overlay: 'end2', speakers: [['Narrator', "The right home. The right real estate consultant. At the right time. That's LeadNavora AI."]] },
].map((s, i) => ({ ...s, audio: `/audio/buyer-${i + 1}.mp3` }));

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
  ['What does LeadNavora AI do?', 'It answers every new enquiry from your website, portals and ads in under a minute, scores it Hot, Warm, Cold or Pending, alerts you about hot buyers and sends a 9 AM list of who to call first.'],
  ['How long does setup take?', 'We connect your website form, portal lead emails and your old Excel sheet, then test it with you on sample leads before anything goes live.'],
  ['Does it work with portals and ads?', 'Yes. Leads that arrive by email from property portals, ad forms or your own website all land in one list and are scored the same way.'],
  ['Will it message buyers on WhatsApp?', 'Yes, from your own WhatsApp Business number, once you approve the message. In this demo, sending is switched off.'],
  ['How is a lead scored?', 'Hot means a budget of 60 lakh or more and buying within 3 months. Warm means one of the two. Cold means neither. Pending means the budget or timeline is missing.'],
  ['Is my lead data safe?', 'Your leads stay in your own Google Sheet and accounts. We never sell or share them, and every lead records consent with a STOP option.'],
  ['What does it cost?', 'Start with a free 2-week pilot on your own leads. No card and no lock-in. After the pilot, you decide whether to continue.'],
  ['Is the sample listing on this page real?', 'No. LeadNavora AI Residences is a made-up listing used to show the buyer side of the automation. Nothing on it is for sale.'],
];

// Room-by-room clips for each home (free Pexels stock, representative, not this project).
const R = {
  hall: V + '29466047/12684305_1920_1080_30fps.mp4',
  livingGarden: V + '37634863/15952011_1920_1080_30fps.mp4',
  livingPool: V + '39590037/16874393_1440_2560_30fps.mp4',
  livingSky: V + '34874524/14777098_2560_1440_25fps.mp4',
  livingOpen: V + '31617692/13470975_1920_1080_24fps.mp4',
  kitchenIsland: V + '41352477/17729572_1440_2560_30fps.mp4',
  kitchenMarble: V + '38231065/16231773_2560_1440_60fps.mp4',
  kitchenApt: V + '37674129/15971313_1080_1920_60fps.mp4',
  kitchenWhite: V + '29466032/12684261_1920_1080_60fps.mp4',
  bedLake: V + '39576512/16868088_1440_2560_30fps.mp4',
  bedClassic: V + '29466040/12684301_1920_1080_60fps.mp4',
  bath: V + '34955077/14807069_2560_1440_50fps.mp4',
  liftLobby: V + '37410329/15844565_1080_1920_24fps.mp4',
  corridor: V + '31751335/13528197_1920_1080_25fps.mp4',
};
export const HOME_ROOMS = {
  villa: [['Entrance', R.hall], ['Living room', R.livingGarden], ['Pool lounge', R.livingPool], ['Kitchen', R.kitchenIsland], ['Master suite', R.bedLake], ['Bathroom', R.bath]],
  flat: [['Living room', R.livingSky], ['Kitchen', R.kitchenMarble], ['Bedroom', R.bedClassic], ['Bathroom', R.bath]],
  apartment: [['Living room', R.livingOpen], ['Kitchen', R.kitchenApt], ['Bedroom', R.bedLake], ['Bathroom', R.bath]],
};
// The 3D tower tour: building, lift lobby, floor corridor, then the flat room by room.
export const TOUR = [
  { name: 'Lift lobby', text: 'Step out of the lift into a marble lobby shared by only four homes.', clip: R.liftLobby },
  { name: 'Corridor', text: 'A short, quiet corridor to your front door.', clip: R.corridor },
  { name: 'Entrance foyer', text: 'Step through a wide double door into the foyer.', clip: R.hall },
  { name: 'Living room', text: 'Full-height windows, light on two sides and city views.', clip: R.livingSky },
  { name: 'Dining and family', text: 'Open dining that flows into the family lounge.', clip: R.livingOpen },
  { name: 'Kitchen', text: 'Modular kitchen with stone counters and built-in appliances.', clip: R.kitchenWhite },
  { name: 'Master bedroom', text: 'King-size master bedroom with a walk-in wardrobe.', clip: R.bedClassic },
  { name: 'Master bath', text: 'Attached bath with twin basins and warm lighting.', clip: R.bath },
  { name: 'Second bedroom', text: 'A bright second bedroom with a view.', clip: R.bedLake },
  { name: 'Balcony view', text: 'A wide balcony that opens onto the skyline.', clip: R.livingGarden },
];

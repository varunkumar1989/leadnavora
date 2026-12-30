# LeadNavora AI consultant app (demo)

A phone-first app for real estate consultants, for sale and rent leads. Made-up test data only:
no WhatsApp, SMS or call is ever sent. Messages show as previews.

## Screens
- Today: overdue call-backs, calls due today, new Hot leads, visits today, the 9 AM WhatsApp summary
- Leads: Sale / Rent, Hot / Warm / Cold / Pending, search by typing or voice
- Lead page: Call and WhatsApp buttons, "after your call" outcome buttons
  - Not connected / Busy: preview of the WhatsApp (or SMS if no WhatsApp) the customer gets at once, retry reminder in 2 h (sale) or 1 h (rent), last message and Nurture after 3 tries
  - Connected: call back at any time the customer says ("kal shaam 6 baje", "Monday after lunch"), book a visit on any day, or not interested
  - Notes by voice; a note with a time offers a call-back
- Reminders: overdue, today, coming up; Done, +30 min, Move (typed or spoken)
- Visits, Results (pilot numbers), Add lead (speak the details), Demo guide
- Varun (admin view): every consultant's numbers and warning flags

## Run on your laptop (Windows PowerShell)
```
cd $HOME\Projects
# unzip leadnavora-app.zip here, then:
cd leadnavora-app
npm install
npm run dev
```
Open the address it prints. `npm test` runs 21 checks.

## Put it online (only when you decide)
1. Create an empty private GitHub repo `leadnavora-app` and push this folder.
2. Vercel: Add New > Project > import the repo > Deploy.
Voice works on the Vercel version in Chrome on Android.

## What makes it real later
Supabase project (Mumbai) for data and consultant sign-in, WhatsApp Cloud API number and templates,
n8n webhooks for call outcomes and reminders. See the plan doc "LeadNavora AI: broker app plan for sales and rent".

## 2-minute demo script
| Time | Step | What to show |
| --- | --- | --- |
| 0:00 | The problem | Ask how many leads called while they were driving or on a visit and never got a call back |
| 0:15 | A lead arrives | Send the enquiry form on leadnavora.vercel.app with your own number |
| 0:35 | Saved and scored | The new row in the LeadNavora AI Leads sheet, and the hot-lead email alert |
| 0:55 | The day | This app: Today screen, then the 9 AM summary |
| 1:15 | Missed call | Open a lead, Call, "Not connected": the WhatsApp preview and the retry reminder |
| 1:35 | Their time | Connected > Call back later > say "kal shaam 6 baje" |
| 1:50 | Close | Free for one month, 20-minute setup, results shown at the end; ask for an onboarding slot |

## Credits
No photos, video or music are used. Fonts: Cormorant Garamond and Manrope (Google Fonts, Open Font License).

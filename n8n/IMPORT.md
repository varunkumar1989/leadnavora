# Move LeadNavora AI to any n8n account

This folder holds the LeadNavora AI workflows, exported with no credentials in them.

| File | What it does |
|---|---|
| `leadnavora-ai.json` | Main workflow. The website form posts here. Cleans the lead, blocks spam, scores it Hot / Warm / Cold / Pending, keeps repeat enquiries on one row, saves the request and a follow-up date to the Google Sheet, and emails you every Hot lead. WhatsApp, Calendar and Supabase steps are switched off (greyed out). |
| `leadnavora-ai-morning-call-list.json` | Every day at 9 AM, emails you who to call first: Hot leads, follow-ups due and new leads. Nothing goes to buyers. |
| `leadnavora-ai-failure-alert.json` | Emails you when the main workflow fails, so no lead is lost silently. |
| `leadnavora-ai-old-lead-revival.json` | A form where a broker pastes old Excel leads. Each is scored, saved with a drafted follow-up (not sent), and a summary is emailed. |

## Steps (about 15 minutes)

1. **Make the Sheet.** In Google Sheets, create a sheet called `LeadNavora AI Leads` with a tab named `Leads` and this header row:
   `Lead ID, Received At, Source, Name, Phone, Property, Budget (Lakh), Location, Timeline, Score, Status, First Reply Time, Visit Date, Broker Notes, Consent, Consent At, Follow-up Draft, Request, Follow-up Due, Enquiries`
   Copy the sheet's ID from its address (the long part between `/d/` and `/edit`).
2. **Import.** In n8n: Workflows > Add > Import from file. Import all four files.
3. **Credentials.** n8n asks for these on the nodes that need them:
   - Google Sheets (OAuth2): `Save Lead to Sheet`, `Find Existing Lead`, `Read All Leads`, `Read Existing Leads`, `Add Revived Leads to Sheet`
   - Gmail (OAuth2): `Email Broker: Hot Lead`, `Email Me the Call List`, `Email Me the Failure`, `Email Me the Summary`
   - Later, WhatsApp Business Cloud (your own Meta number) and Google Calendar for the greyed-out steps
4. **Point at your Sheet.** In each Google Sheets node, replace `PASTE_YOUR_GOOGLE_SHEET_ID` with your sheet ID (or pick the sheet from the list).
5. **Your email.** In every Gmail node, replace `you@example.com` with your address.
6. **Failure alerts.** Open the main workflow > Settings > Error workflow, and pick `LeadNavora AI · Failure Alert`.
7. **Publish.** Publish the main workflow, the morning call list and the failure alert. Copy the main workflow's Production URL from the `New Lead Received` node. It ends in `/webhook/broker-lead-test`.
8. **Connect the website.** In Vercel: Project > Settings > Environment Variables, add `VITE_WEBHOOK_URL` = that Production URL, then redeploy. Nothing else in the site changes. (Without the variable, the site uses the address in `src/config.js`.)
9. **Test.** Send one enquiry from the site with a 10-digit mobile number. A row should appear in the sheet within seconds, with a score.

## Other settings in one place

| What | Where |
|---|---|
| n8n webhook address | `VITE_WEBHOOK_URL` in Vercel, fallback in `src/config.js` |
| WhatsApp chat button number | `VITE_WHATSAPP` in Vercel, fallback in `src/config.js` |
| Website address (for share previews, after you buy a domain) | `VITE_SITE_URL` in `.env` or Vercel |
| Hot lead rule (budget and timeline) | `Broker Settings` node in the main workflow |

## Keeping this in sync

When the workflow changes in n8n, export it again (Workflow menu > Download), remove any `credentials` blocks, replace the sheet ID and email with the placeholders above, and commit it here with the same file name.

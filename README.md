# LeadNavora AI · luxury demo site

A demo luxury housing site (made-up project "LeadNavora Residences") that shows LeadNavora AI, a real estate lead automation.
Sections: opening film (land to luxury home), villa / flat / apartment walk-throughs, the real estate consultant's story (animated film + live-footage player),
how it works, showroom, plans with EMI calculator, location, enquiry form (posts to the n8n webhook), FAQ, why I built this.

## Run on your laptop (PowerShell)
    cd $HOME\Projects\leadnavora
    npm install
    npm run dev        # opens http://localhost:5173

## Put it online with Vercel
1. Create an empty GitHub repo named leadnavora (private or public).
2. Push this folder to it, or let Claude push it once the repo is shared with the Claude GitHub app.
3. In Vercel: Add New > Project > import the repo > Framework: Vite > Deploy.

Media: free Pexels / Unsplash stock (no credit required), hotlinked. Sources and licences are in CREDITS.md; nothing is credited on the page.

## Workflows (n8n)

The LeadNavora AI n8n workflows are in `n8n/`, with no credentials. To use them in another n8n account, follow `n8n/IMPORT.md`. The site reads the webhook address from `VITE_WEBHOOK_URL`.

## Consultant app (demo)

A phone-first app for real estate consultants, on made-up leads (nothing is sent), lives at `/app/`
(leadnavora.vercel.app/app/). Source is in `consultant-app/`; the built files are in `public/app/`.
To change it: edit `consultant-app/`, run `npm install`, `npm test` and `npm run build` there,
then copy `consultant-app/dist/` into `public/app/`.

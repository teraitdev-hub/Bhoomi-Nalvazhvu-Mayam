# Bhoomi Nalvazhvu Mayam — Web Application

An interactive storytelling web application for **Bhoomi Nalvazhvu Mayam** (Centre for Wellbeing of Humans, Livestock and Soil), an outreach initiative of **Bhoomi Network / KN Ananthasivan Foundation for Education** in Chengam Taluk, Tiruvannamalai District, Tamil Nadu.

## Key Features Implemented
- **100% Concept Note Coverage:** Tiruvannamalai 2018 80-acre dryland revival, 4 Bhoomi centres, 3-pillar outreach objectives, ICMR-NIN (Nov 2026) anaemia/B12/iron data, AMR food-chain impact (MoHFW), Ethno-Veterinary Medicine (EVM), active fieldwork, Parvathi Nagarajan, Padma Shree Dr. Natesan Punniamurthy, Mr. Parthasarathy & field team, and KNA Foundation funding.
- **Cinematic Foreshadowing & Visual Metaphors:**
  - *Three Threads* scroll rail (`Human · Livestock · Soil`) weaving together from prologue to convergence.
  - Interactive *3-Pillar Triad* showing how each pillar bridges the other two.
  - *Flip the Cycle* toggle comparing **The Broken Antibiotic Loop** vs. **The Nalvazhvu Healing Circle**.
- **5-Language Switcher (`src/i18n/`):** Exact order `English → Tamil → Kannada → Telugu → Hindi`, with permanent dual-readable options so users never get trapped.
- **Typography:** `Candara Bold` headings & nav paired with `Open Sans` (+ regional Noto Sans scripts), matching `bhoominetwork.org`.
- **Two-Way Form & Gmail Architecture:** Works with either the built-in Express + Nodemailer backend (`server/index.js`) OR zero-cost Google Sheets + Gmail via `google-apps-script/Code.gs` for free Firebase Spark hosting.

## Local Development
1. Install packages (already done):
   ```bash
   npm install
   ```
2. Run the frontend dev server:
   ```bash
   npm run dev
   ```
3. (Optional) Run the Node/Gmail backend in a second terminal:
   ```bash
   npm run server
   ```
   Copy `.env.example` to `.env` and add your `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `RECEIVER_EMAIL` when ready for live Gmail sending.

## Easy Customization Before Handover
- **Colors & Designer Theme:** Edit `:root` CSS variables at the top of `src/styles/theme.css`.
- **Test Phone, Email, Logo & Real Photos:** Update `src/config/siteConfig.js`.
- **Zero-Cost Firebase Spark + Google Sheets/Gmail:** Deploy `google-apps-script/Code.gs` in the client's Google account and set `VITE_APPS_SCRIPT_URL` in `.env` before building (`npm run build`).

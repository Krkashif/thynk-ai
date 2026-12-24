# Thynk AI

**An AI-powered health companion ecosystem** — a mobile app for patients, a live web portal for doctors, trainers and family, and a startup presentation hub, all synced in real time through Supabase.

Built as a Software Engineering Design Capstone Project (SE 331) at Daffodil International University, with a real gym collaboration in Khulna and future health-sector expansion in mind.

## What is Thynk AI?

Thynk AI helps people track and improve daily health — meals, medicines, walking, vitals and chronic conditions — while their doctor, trainer and family follow progress live and send care recommendations back. An AI assistant (Gemini with Groq failover) answers health questions inside the app.

## Ecosystem

| Part | What it does | Stack |
|---|---|---|
| Mobile app (`com.thynk.ai`) | Patient-facing Android app: bilingual UI, 70+ Bangladeshi food calorie engine, prescription parser, 36 age-bracket chronic-care guides (ages 10–100), 3 themes, animated companions | Vite, JavaScript ES2022, Capacitor |
| Care Web Portal | Doctor / Trainer / Family dashboard: multi-patient view, daily metrics, meals, medicines, vitals, live clinical notes | Vite, `@supabase/supabase-js`, Netlify |
| Startup Presentation Hub | Startup website + interactive presentation embedding the live app and portal | Vite, Netlify |
| Backend | 16 PostgreSQL tables (`tk_` prefix), Row-Level Security, realtime subscriptions, Deno Edge Function for AI chat with JWT verification and daily quota | Supabase, Deno |

## Repository structure

```
thynk-ai/
├── web-portal/        # Care Web Portal source (Vite)
│   ├── index.html
│   └── src/
│       ├── main.js    # portal application
│       ├── styles.css
│       └── config.js  # Supabase connection (fill in your own project)
└── docs/
    ├── ARCHITECTURE.md
    └── DATABASE.md
```

> The Android APK and the built presentation bundle are release artifacts and are not committed to this repository. The mobile app source will be added in a follow-up.

## Running the web portal

```bash
cd web-portal
npm install
# edit src/config.js with your Supabase project URL + publishable key
npm run dev
```

Build for production (Netlify-ready, SPA redirect included in `netlify.toml`):

```bash
npm run build
```

## Security notes

- No service-role keys, passwords or personal data are committed.
- `src/config.js` ships with placeholders. The Supabase publishable (anon) key is browser-safe **only** with Row-Level Security enabled on every table — which is how the production project is configured.
- AI chat runs through a JWT-verified Edge Function with a per-user daily quota; LLM API keys never reach the client.

## Author

**Kashif Rahmotullah Tashin** — Software Engineering student, Daffodil International University. Cybersecurity learner exploring RMF, CTFs and blockchain security.

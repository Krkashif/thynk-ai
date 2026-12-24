# Architecture

## Data flow

1. The patient uses the Android app (Capacitor + Vite) to log meals, medicines, walking, sleep and condition readings.
2. Data is written to Supabase PostgreSQL tables under the `tk_` prefix, protected by Row-Level Security so each user only sees their own rows.
3. The Care Web Portal subscribes to realtime changes (`tk_daily`, `tk_meals`, `tk_med_logs`, `tk_care_recommendations`) so doctors, trainers and family see updates live.
4. Care-team recommendations written in the portal appear back in the patient's app.
5. AI chat requests go to a Deno Edge Function that verifies the user's JWT, enforces a daily quota, and calls Gemini with automatic Groq failover.

## Stack

- **Languages:** JavaScript ES2022, HTML5/SVG, CSS3, SQL, TypeScript, Java/Gradle (Android shell)
- **Frontend:** Vite, Capacitor (`@capacitor/camera`, `@capgo/capacitor-health`)
- **Backend:** Supabase (PostgreSQL, Auth, Realtime, Edge Functions)
- **AI:** Google Gemini + Groq LLMs behind an Edge Function
- **Hosting:** Netlify (web portal + presentation hub, SPA redirects)

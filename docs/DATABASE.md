# Database (Supabase PostgreSQL)

16 tables in total. New mobile + portal data lives under the `tk_` prefix so legacy website tables (`users`, `meal_logs`, `medications`) stay untouched.

Key tables used by the Care Web Portal:

| Table | Purpose |
|---|---|
| `tk_daily` | Daily metrics: steps, sleep, weight, BMI inputs |
| `tk_meals` | Meal logs with calorie values |
| `tk_meds` | Medicine schedules |
| `tk_med_logs` | Medicine taken/missed logs |
| `tk_condition_logs` | Chronic-condition readings (BP, glucose, creatinine, …) |
| `tk_care_recommendations` | Clinical notes from doctor/trainer/family |

Row-Level Security is enabled; family leaderboard RPCs aggregate progress without exposing raw rows.

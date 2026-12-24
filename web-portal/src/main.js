import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js'

const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

const LOGO_SVG = `<svg class="spin-logo" width="26" height="26" viewBox="0 0 48 48" fill="none">${[0,1,2,3,4,5,6,7].map(i=>`<path transform="rotate(${i*45} 24 24)" d="M24 5c3 0 5.5 2 5.5 5 0 2.8-2.2 4.8-4 6.5-1 1-2.5 1-3.5 0-1.5-1.5-3.5-3-3.5-6C18.5 7 21 5 24 5z" fill="#D4F35A" opacity="${i%2?.72:1}"/>`).join('')}</svg>`
const MASCOT_SVG = `<svg class="float-svg" width="128" height="128" viewBox="0 0 120 130"><defs><radialGradient id="mg" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#D9FFEE"/><stop offset="1" stop-color="#34D399"/></radialGradient></defs><g fill="url(#mg)"><circle cx="60" cy="66" r="40"/><circle cx="32" cy="76" r="20"/><circle cx="88" cy="76" r="20"/><circle cx="42" cy="44" r="20"/><circle cx="78" cy="44" r="20"/><circle cx="60" cy="94" r="22"/></g><path d="M42 74q6-9 12 0M66 74q6-9 12 0" fill="none" stroke="#15233b" stroke-width="4" stroke-linecap="round"/><path d="M52 87q8 8 16 0" fill="none" stroke="#15233b" stroke-width="3.6" stroke-linecap="round"/><circle cx="35" cy="84" r="5" fill="#FF8FB1" opacity=".4"/><circle cx="85" cy="84" r="5" fill="#FF8FB1" opacity=".4"/></svg>`

const DEMO_PATIENTS = [
  {
    id: 'p-1', userId: 'THK-2026-001', email: 'family@example.com', avatar: '',
    name: 'Rafi Ahmed', relation: 'Patient 1 · Primary', age: 26, ageBracket: '20–30', bmi: 24.1, weight: 72,
    condition: 'Diabetes Care', status: 'Glucose Watch', statusKind: 'warn', score: 82, points: 1184,
    vitals: { steps: 7420, stepGoal: 8000, distKm: 5.8, activeMin: 75, kcal: 1680, calGoal: 2000, water: 2250, sleepH: 7.25, sleepEff: 85, hr: 68, avgHr: 74, glucose: '7.8 mmol/L', creatinine: '1.0 mg/dL', bp: '122/78' },
    sleepMonthly: [48, 62, 55, 92, 74, 44, 68, 52],
    dotMatrix: [4, 5, 3, 6, 4, 6, 5],
    meds: [
      { name: 'Metformin 500mg', time: '8:00 AM · After meal', status: 'TAKEN' },
      { name: 'Metformin 500mg', time: '8:00 PM · After meal', status: 'DUE' }
    ],
    meals: [
      { t: 'BREAKFAST', n: 'Atta Roti, Vegetables & Boiled Egg', k: 390 },
      { t: 'LUNCH', n: 'Rice, Fish Curry, Dal & Vegetables', k: 680 },
      { t: 'SNACK', n: 'Boiled Egg & Banana', k: 185 }
    ],
    dietPlan: {
      targetKcal: 1900,
      breakfast: '2 Atta Roti + Mixed Veg + 1 Boiled Egg (390 kcal)',
      lunch: '1 Cup Rice + Rui Fish Curry + Masoor Dal + Salad (680 kcal)',
      dinner: '2 Atta Roti + Light Chicken Curry + Greens (520 kcal)',
      snacks: 'Guava / Apple + Unsweetened Tea (180 kcal)',
      avoid: 'Sugary drinks, sweets, deep-fried snacks, late heavy biryani'
    },
    reports: [
      { title: 'HbA1c & Fasting Glucose Panel', date: '2026-12-01', cat: 'Lab Report', summary: 'HbA1c 7.1% · Fasting Glucose 7.8 mmol/L · Stable trend.' },
      { title: 'Annual General Health Check', date: '2026-11-12', cat: 'Diagnosis', summary: 'BMI 24.1 · BP 122/78 mmHg · Mild insulin resistance noted.' }
    ],
    notes: [
      { by: 'Dr. Hasan', role: 'doctor', tag: 'On Track', title: 'Glucose Check', appointment_date: '2026-12-15', med_change: '', at: 'Today · 9:15 AM', text: 'Fasting glucose is steadying nicely. Keep the 15-minute post-lunch walk daily.' }
    ]
  },
  {
    id: 'p-2', userId: 'THK-2026-002', email: 'doctor@example.com', avatar: '',
    name: 'Ayesha Begum', relation: 'Patient 2 · Mother', age: 56, ageBracket: '50–60', bmi: 26.4, weight: 65,
    condition: 'Kidney & Creatinine', status: 'Creatinine Watch', statusKind: 'alert', score: 74, points: 940,
    vitals: { steps: 4850, stepGoal: 5000, distKm: 3.6, activeMin: 48, kcal: 1490, calGoal: 1650, water: 1500, sleepH: 6.8, sleepEff: 79, hr: 76, avgHr: 78, glucose: '6.4 mmol/L', creatinine: '1.65 mg/dL', bp: '134/84' },
    sleepMonthly: [42, 54, 60, 82, 68, 50, 62, 58],
    dotMatrix: [3, 4, 5, 4, 5, 4, 4],
    meds: [
      { name: 'Losartan 50mg', time: '9:00 AM · Morning', status: 'TAKEN' },
      { name: 'Vitamin D3 2000 IU', time: '2:00 PM · After lunch', status: 'TAKEN' }
    ],
    meals: [
      { t: 'BREAKFAST', n: 'Atta Roti, Bhaji & Tea (Low Salt)', k: 340 },
      { t: 'LUNCH', n: 'Rice & Fish Curry (Low Salt)', k: 540 }
    ],
    dietPlan: {
      targetKcal: 1600,
      breakfast: '2 Atta Roti + Low-Salt Bottle Gourd Bhaji + Tea (340 kcal)',
      lunch: '1 Cup Rice + Light Fish Curry (Low Salt) + Cabbage (540 kcal)',
      dinner: '1 Cup Soft Rice + Egg White + Lau Soup (440 kcal)',
      snacks: '1 Apple + Plain Puffed Rice (160 kcal)',
      avoid: 'Added salt, pickles, shutki, dark colas, starfruit, NSAIDs, fluids >1.6L'
    },
    reports: [
      { title: 'Renal Function Test (Creatinine / eGFR)', date: '2026-12-04', cat: 'Lab Report', summary: 'Serum Creatinine 1.65 mg/dL · eGFR 44 · Low-sodium & fluid watch advised.' },
      { title: 'Nephrology Follow-up Prescription', date: '2026-11-28', cat: 'Prescription', summary: 'Continue Losartan 50mg AM + Vitamin D3 2000 IU. Recheck K+ in 4 weeks.' }
    ],
    notes: [
      { by: 'Dr. Farhana', role: 'doctor', tag: 'Strict Care', title: 'Fluid & Salt Limit', appointment_date: '2026-12-18', med_change: 'Continue Losartan 50mg AM', at: 'Yesterday', text: 'Creatinine is 1.65 mg/dL. Keep sodium low, stay within 1.6L daily fluids, and avoid NSAIDs.' }
    ]
  },
  {
    id: 'p-3', userId: 'THK-2026-003', email: 'trainer@example.com', avatar: '',
    name: 'Karim Uddin', relation: 'Patient 3 · Father', age: 62, ageBracket: '60–70', bmi: 25.8, weight: 74,
    condition: 'Heart Care', status: 'Stable', statusKind: 'good', score: 88, points: 1320,
    vitals: { steps: 5600, stepGoal: 5500, distKm: 4.3, activeMin: 56, kcal: 1610, calGoal: 1750, water: 1900, sleepH: 7.5, sleepEff: 88, hr: 62, avgHr: 68, glucose: '5.9 mmol/L', creatinine: '1.1 mg/dL', bp: '124/78' },
    sleepMonthly: [60, 68, 64, 90, 82, 70, 74, 78],
    dotMatrix: [5, 5, 6, 5, 6, 5, 6],
    meds: [
      { name: 'Atorvastatin 20mg', time: '10:00 PM · Night', status: 'DUE' },
      { name: 'Aspirin 75mg', time: '1:30 PM · After lunch', status: 'TAKEN' }
    ],
    meals: [
      { t: 'BREAKFAST', n: 'Khichuri & Fried Egg (Light)', k: 460 },
      { t: 'LUNCH', n: 'Rice, Fish Curry, Dal & Vegetables', k: 680 }
    ],
    dietPlan: {
      targetKcal: 1750,
      breakfast: 'Light Bhuna Khichuri + 1 Boiled Egg (440 kcal)',
      lunch: '1 Cup Rice + Light Fish Curry + Dal + Leafy Greens (660 kcal)',
      dinner: '2 Atta Roti + Grilled Fish + Mixed Veg (480 kcal)',
      snacks: 'Small handful unsalted nuts + Green tea (160 kcal)',
      avoid: 'Fatty red meat, deep-fried snacks, ghee excess, high-salt pickles'
    },
    reports: [
      { title: 'Lipid Profile & Resting ECG', date: '2026-11-20', cat: 'Cardiology', summary: 'Resting HR 62 bpm · Normal sinus rhythm · LDL well controlled on statin.' }
    ],
    notes: []
  }
]

const state = {
  theme: localStorage.getItem('thynk_web_theme') || 'light',
  role: 'doctor',
  nav: 'dashboard', // dashboard | nutrition | reports | messages
  period: 'Today',  // Today | Weekly | Monthly
  user: null,
  demoMode: false,
  patients: structuredClone(DEMO_PATIENTS),
  selectedId: 'p-1',
  search: '',
  addModal: false
}

document.documentElement.dataset.theme = state.theme

function toast(msg) {
  const el = document.getElementById('toast')
  el.textContent = msg
  el.classList.add('on')
  clearTimeout(toast._t)
  toast._t = setTimeout(() => el.classList.remove('on'), 2800)
}

function setTheme(t) {
  state.theme = t
  localStorage.setItem('thynk_web_theme', t)
  document.documentElement.dataset.theme = t
  render()
}

function getSelected() {
  return state.patients.find(p => p.id === state.selectedId) || state.patients[0]
}

async function fetchPatientFromClient(client, user, relationLabel = 'Live Supabase') {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' })
  const [prof, daily, meals, meds, medLogs, condLogs, careRecs] = await Promise.all([
    client.from('tk_profiles').select('*').eq('id', user.id).maybeSingle(),
    client.from('tk_daily').select('*').eq('user_id', user.id).order('day', { ascending: false }).limit(7),
    client.from('tk_meals').select('*').eq('user_id', user.id).order('eaten_at', { ascending: false }).limit(12),
    client.from('tk_meds').select('*').eq('user_id', user.id).eq('active', true),
    client.from('tk_med_logs').select('med_id,status').eq('user_id', user.id).eq('day', today),
    client.from('tk_condition_logs').select('*').eq('user_id', user.id).order('logged_at', { ascending: false }).limit(6),
    client.from('tk_care_recommendations').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(20)
  ])
  const p = prof.data || {}
  const dList = Array.isArray(daily.data) ? daily.data : []
  const d0 = dList[0] || {}
  const h = Number(p.height_cm) || 170, w = Number(p.weight_kg) || 70
  const bmi = Number((w / Math.pow(h / 100, 2)).toFixed(1))
  const age = Number(p.age) || 26
  const lo = Math.max(10, Math.min(90, Math.floor(age / 10) * 10))
  const logs = Array.isArray(medLogs.data) ? medLogs.data : []
  const steps = d0.steps || 0, water = d0.water_ml || 0, kcal = d0.kcal || 0
  const score = Number(d0.score) || Math.min(100, Math.round((steps / 8000) * 50 + (water / 2500) * 50))
  return {
    id: 'live-' + user.id,
    rawUserId: user.id,
    _client: client,
    userId: user.id.slice(0, 8).toUpperCase(),
    email: user.email || '',
    avatar: p.avatar_url || '',
    name: p.display_name || user.email?.split('@')[0] || 'Patient',
    relation: relationLabel,
    age, ageBracket: `${lo}–${lo + 10}`, bmi, weight: w,
    condition: condLogs.data?.[0]?.condition_key?.replace('_', ' ') || 'General Wellness',
    status: 'Live Synced', statusKind: 'good', score, points: score * 12,
    vitals: {
      steps, stepGoal: p.step_goal || 8000,
      distKm: d0.distance_m ? Number((d0.distance_m / 1000).toFixed(1)) : Number((steps * 0.00075).toFixed(1)),
      activeMin: Math.round(steps / 100),
      kcal, calGoal: p.cal_goal || 2000,
      water, sleepH: d0.sleep_min ? Number((d0.sleep_min / 60).toFixed(1)) : 0, sleepEff: d0.sleep_min ? 84 : 0,
      hr: 72, avgHr: 74,
      glucose: condLogs.data?.find(x => x.condition_key === 'diabetes')?.reading_primary ? condLogs.data.find(x => x.condition_key === 'diabetes').reading_primary + ' mmol/L' : 'Not logged',
      creatinine: condLogs.data?.find(x => x.condition_key === 'kidney_creatinine')?.reading_primary ? condLogs.data.find(x => x.condition_key === 'kidney_creatinine').reading_primary + ' mg/dL' : 'Not logged',
      bp: condLogs.data?.find(x => x.condition_key === 'heart')?.reading_primary ? condLogs.data.find(x => x.condition_key === 'heart').reading_primary + ' mmHg' : 'Not logged'
    },
    sleepMonthly: [50, 58, 62, 85, 74, 60, 72, 68],
    dotMatrix: [4, 5, 4, 6, 5, 5, Math.max(1, Math.round(score / 16))],
    meds: (meds.data || []).map(m => ({
      name: m.name + (m.dose ? ' · ' + m.dose : ''),
      time: (m.times || []).join(', ') + ' · ' + (m.with_meal || 'Scheduled'),
      status: logs.find(l => l.med_id === m.id)?.status || 'DUE'
    })),
    meals: (meals.data || []).map(m => ({ t: m.meal_type || 'MEAL', n: m.name, k: m.kcal || 0 })),
    notes: (careRecs?.data || []).map(r => ({
      id: r.id, by: r.author_name || 'Care Team', role: r.author_role || 'doctor',
      tag: r.tag || 'On Track', title: r.title || '',
      appointment_date: r.appointment_date || '', med_change: r.med_change || '',
      at: r.created_at ? new Date(r.created_at).toLocaleString() : 'Live', text: r.message
    }))
  }
}

async function loadLiveUserData(user) {
  try {
    const livePt = await fetchPatientFromClient(sb, user, 'Synced Account')
    const others = state.patients.filter(x => x.id !== livePt.id)
    state.patients = [livePt, ...others]
    state.selectedId = livePt.id
    if (!window._webLiveSub) {
      window._webLiveSub = sb.channel('thynk-web-live-' + user.id)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'tk_daily', filter: `user_id=eq.${user.id}` }, () => loadLiveUserData(user).then(render))
        .on('postgres_changes', { event: '*', schema: 'public', table: 'tk_meals', filter: `user_id=eq.${user.id}` }, () => loadLiveUserData(user).then(render))
        .on('postgres_changes', { event: '*', schema: 'public', table: 'tk_med_logs', filter: `user_id=eq.${user.id}` }, () => loadLiveUserData(user).then(render))
        .on('postgres_changes', { event: '*', schema: 'public', table: 'tk_care_recommendations', filter: `user_id=eq.${user.id}` }, () => loadLiveUserData(user).then(render))
        .subscribe()
    }
    if (!window._webPollTimer) {
      window._webPollTimer = setInterval(() => {
        if (state.user && !document.hidden) loadLiveUserData(state.user).then(render)
      }, 10000)
    }
  } catch (e) { console.warn('Live load error:', e) }
}

function themeButtons() {
  return `<div class="theme-switch">
    <button class="${state.theme === 'light' ? 'on' : ''}" data-theme-set="light">White</button>
    <button class="${state.theme === 'dark' ? 'on' : ''}" data-theme-set="dark">Dark</button>
    <button class="${state.theme === 'colorful' ? 'on' : ''}" data-theme-set="colorful">Extra</button>
  </div>`
}

function renderLogin() {
  return `
  <div class="login-shell">
    <div class="login-card anim">
      <div class="login-hero">
        <div class="row between">
          <div class="brand" style="color:#fff">${LOGO_SVG} Thynk AI</div>
          <span class="pill lime">CARE PORTAL</span>
        </div>
        <div style="margin:24px 0">
          <h1 style="font-size:38px;line-height:1.08;letter-spacing:-.04em">Live life in<br>a better way.</h1>
          <p style="margin-top:12px;opacity:.85;font-size:14px;line-height:1.6;max-width:340px">
            Doctor, Trainer &amp; Family real-time monitoring connected directly to the Thynk AI mobile app and Supabase.
          </p>
        </div>
        <div class="row between" style="align-items:flex-end">
          <div class="stack" style="gap:6px">
            <span class="pill" style="background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.22)"><span class="live-dot"></span> Live Supabase Sync</span>
            <span style="font-size:12px;opacity:.78">White · Dark · Extra Themes</span>
          </div>
          <div>${MASCOT_SVG}</div>
        </div>
      </div>

      <div class="login-form">
        <div class="row between">
          <div><div class="label">Sign in</div><h2 style="font-size:22px;margin-top:2px">Choose your role</h2></div>
          ${themeButtons()}
        </div>
        <div class="role-row">
          <button class="role-btn ${state.role === 'doctor' ? 'on' : ''}" data-role="doctor">🩺 Doctor</button>
          <button class="role-btn ${state.role === 'trainer' ? 'on' : ''}" data-role="trainer">🏃 Trainer</button>
          <button class="role-btn ${state.role === 'family' ? 'on' : ''}" data-role="family">🧑 Patient / Family</button>
        </div>
        <div>
          <label class="label" for="wEmail">Email</label>
          <input class="field" id="wEmail" type="email" placeholder="you@example.com" style="margin-top:5px" />
        </div>
        <div>
          <label class="label" for="wPass">Password</label>
          <input class="field" id="wPass" type="password" placeholder="Password" style="margin-top:5px" />
        </div>
        <button class="btn" id="wLoginBtn" style="width:100%">Sign in with Supabase</button>
        <button class="btn soft" id="wDemoBtn" style="width:100%">Open Multi-Patient Demo Dashboard</button>
        <p class="mute" id="wAuthMsg" style="text-align:center;font-size:12px">Sign in with your Thynk AI account to view live patient &amp; family data.</p>
      </div>
    </div>
  </div>`
}

function renderAddPatientModal() {
  if (!state.addModal) return ''
  return `
  <div class="modal-bg" id="addModalBg">
    <div class="modal stack anim">
      <div class="row between">
        <div><div class="label">Doctor / Trainer Connect</div><h2 style="font-size:20px;margin-top:2px">Add Patient by Email</h2></div>
        <button class="btn soft sm" id="closeAddModal">Close</button>
      </div>
      <p class="mute">Enter the patient's Thynk AI email and password to pull their live profile photo, BMI, meals, walking, medicines, and vitals directly from Supabase.</p>
      <div><label class="label">Patient Email</label><input class="field" id="apEmail" type="email" placeholder="patient@example.com" style="margin-top:5px" /></div>
      <div><label class="label">Patient Password</label><input class="field" id="apPass" type="password" placeholder="Patient password" style="margin-top:5px" /></div>
      <div class="row" style="gap:8px">
        <button class="btn" id="apConnectBtn" style="flex:1">Connect Live Patient</button>
        <button class="btn soft" id="apQuickDemo" style="flex:1">Quick Add Sample</button>
      </div>
      <p class="mute" id="apMsg" style="font-size:12px;text-align:center"></p>
    </div>
  </div>`
}

function renderDashboard() {
  const p = getSelected(), v = p.vitals
  const filtered = state.patients.filter(x => !state.search || x.name.toLowerCase().includes(state.search) || x.condition.toLowerCase().includes(state.search) || x.email.toLowerCase().includes(state.search))
  const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Now']
  const runPct = Math.min(60, Math.max(20, Math.round(v.steps / Math.max(1, v.stepGoal) * 45)))
  const walkPct = Math.min(40, Math.max(15, Math.round(v.activeMin / 2.2)))
  const workPct = Math.max(10, 100 - runPct - walkPct)

  return `
  <div class="frame-wrap">
    <div class="frame">
      <!-- Left Charcoal Sidebar -->
      <aside class="sidebar">
        <div class="brand">${LOGO_SVG} Thynk AI</div>
        <div class="stack" style="gap:4px">
          <button class="nav-pill ${state.nav === 'dashboard' ? 'on' : ''}" data-nav="dashboard"><span>⊞ Dashboard</span><span class="nav-badge">${state.patients.length}</span></button>
          <button class="nav-pill ${state.nav === 'nutrition' ? 'on' : ''}" data-nav="nutrition"><span>🥗 Nutrition &amp; Meals</span></button>
          <button class="nav-pill ${state.nav === 'reports' ? 'on' : ''}" data-nav="reports"><span>📊 Clinical Reports</span><span class="nav-badge">${p.notes.length}</span></button>
          <button class="nav-pill ${state.nav === 'messages' ? 'on' : ''}" data-nav="messages"><span>💬 Recommendations</span></button>
        </div>

        <div class="row between" style="margin-top:6px;padding:0 4px">
          <span class="label" style="color:var(--sidebar-mute)">Patients (${filtered.length})</span>
          <button class="btn lime sm" id="openAddPatient">+ Add</button>
        </div>

        <div class="stack" style="gap:4px;overflow-y:auto;max-height:290px">
          ${filtered.map(pt => `
            <button class="pt-item ${pt.id === p.id ? 'on' : ''}" data-select-pt="${pt.id}">
              <span class="pt-av" style="${pt.avatar ? `background-image:url(${pt.avatar})` : ''}">${pt.avatar ? '' : pt.name[0]}</span>
              <div style="flex:1;min-width:0">
                <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${pt.name}</div>
                <div style="font-size:11px;color:var(--sidebar-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${pt.condition} · BMI ${pt.bmi}</div>
              </div>
            </button>`).join('')}
        </div>

        <div class="promo-card">
          <div style="font-weight:800;font-size:15px">Real-time Care Sync</div>
          <p style="font-size:11.5px;opacity:.8;margin:4px 0 12px;line-height:1.45">Recommendations &amp; medicine updates sync directly to the patient's Android app.</p>
          <button class="btn" id="wOutBtn" style="width:100%;background:#16181D;color:#fff;padding:9px">Sign out</button>
        </div>
      </aside>

      <!-- Main Bento Canvas -->
      <main class="main">
        <header class="topbar anim" style="--d:0">
          <div class="profile-chip">
            <span class="pt-av" style="${p.avatar ? `background-image:url(${p.avatar})` : ''}">${p.avatar ? '' : p.name[0]}</span>
            <div>
              <div style="font-weight:800;font-size:13.5px">${p.name} <span class="pill" style="font-size:10px;padding:2px 7px">ID: ${p.userId}</span></div>
              <div class="mute" style="font-size:11px">${p.email || p.relation} · Age ${p.age} (${p.ageBracket}) · ${p.weight} kg · BMI ${p.bmi}</div>
            </div>
          </div>

          <div class="row" style="flex-wrap:wrap;gap:8px">
            <div class="search-box"><span>🔍</span><input id="pSearch" value="${state.search}" placeholder="Search patient or condition…" /></div>
            ${themeButtons()}
            <div class="seg">
              ${['Today', 'Weekly', 'Monthly'].map(pr => `<button class="${state.period === pr ? 'on' : ''}" data-period="${pr}">${pr}</button>`).join('')}
            </div>
          </div>
        </header>

        <div class="row between anim" style="--d:1;flex-wrap:wrap">
          <div>
            <h1 style="font-size:30px;font-weight:800;letter-spacing:-.04em">${{dashboard:'Health Overview',nutrition:'Nutrition & Diet Plan',reports:'Clinical Reports & History',messages:'Care Team Recommendations'}[state.nav]}</h1>
            <p class="mute">Active focus: <b>${p.condition}</b> · Points: <b>${p.points}</b> · Status: <span class="pill ${p.statusKind}" style="padding:2px 8px">${p.status}</span></p>
          </div>
          <div class="row">
            <button class="btn soft sm" id="exportCsvBtn">Export CSV</button>
            <button class="btn sm" id="printRepBtn">Print / PDF</button>
          </div>
        </div>

        ${state.nav === 'nutrition' ? (() => {
          const dp = p.dietPlan || { targetKcal: v.calGoal, breakfast: '2 Atta Roti + Veg + Boiled Egg', lunch: '1 Cup Rice + Fish Curry + Dal + Veg', dinner: '2 Atta Roti + Chicken + Greens', snacks: 'Fruit + Unsweetened Tea', avoid: 'Sugary drinks, deep-fried snacks' }
          return `
          <section style="display:grid;grid-template-columns:1.15fr 1fr;gap:16px">
            <div class="card anim stack" style="--d:1">
              <div class="row between">
                <div><div class="label">Doctor / Trainer Diet Builder</div><h2 style="font-size:19px;margin-top:2px">Custom Diet Chart for ${p.name}</h2></div>
                <span class="pill lime">Syncs to App</span>
              </div>
              <p class="mute">Create or adjust the patient's daily Bangladeshi/South Asian meal chart. Saving pushes the updated diet plan straight to the patient's Android app.</p>
              <div class="row" style="gap:10px">
                <div style="flex:1"><label class="label">Daily Target (kcal)</label><input class="field" id="dpKcal" type="number" value="${dp.targetKcal}" style="margin-top:4px" /></div>
                <div style="flex:1"><label class="label">Current Eaten Today</label><div class="chat-msg" style="margin-top:4px"><b>${v.kcal} kcal</b> (${Math.max(0, dp.targetKcal - v.kcal)} left)</div></div>
              </div>
              <div><label class="label">Breakfast Plan</label><input class="field" id="dpBf" value="${dp.breakfast}" style="margin-top:4px" /></div>
              <div><label class="label">Lunch Plan</label><input class="field" id="dpLn" value="${dp.lunch}" style="margin-top:4px" /></div>
              <div><label class="label">Dinner Plan</label><input class="field" id="dpDn" value="${dp.dinner}" style="margin-top:4px" /></div>
              <div><label class="label">Snacks &amp; Hydration</label><input class="field" id="dpSn" value="${dp.snacks}" style="margin-top:4px" /></div>
              <div><label class="label">Foods to Limit / Avoid</label><input class="field" id="dpAvoid" value="${dp.avoid}" style="margin-top:4px" /></div>
              <button class="btn" id="saveDietBtn">Assign Diet Plan &amp; Sync to App</button>
            </div>

            <div class="stack" style="gap:16px">
              <div class="card anim" style="--d:2">
                <div class="row between" style="margin-bottom:10px"><b>🍽 Meals Eaten Today</b><span class="pill lime">${v.kcal} kcal</span></div>
                <div class="macro-grid" style="margin-top:0;margin-bottom:12px">
                  <div class="macro-chip"><div class="mute" style="font-size:10px">Protein</div><b>${Math.round(v.kcal * 0.22 / 4)}g</b></div>
                  <div class="macro-chip"><div class="mute" style="font-size:10px">Carbs</div><b>${Math.round(v.kcal * 0.52 / 4)}g</b></div>
                  <div class="macro-chip"><div class="mute" style="font-size:10px">Fat</div><b>${Math.round(v.kcal * 0.26 / 9)}g</b></div>
                </div>
                <div class="stack" style="gap:8px">
                  ${p.meals.length ? p.meals.map(m => `<div class="chat-msg row between"><div class="row"><span class="pill" style="font-size:10px">${m.t}</span><b style="font-size:13px">${m.n}</b></div><b>${m.k} kcal</b></div>`).join('') : '<p class="mute">No meals logged today.</p>'}
                </div>
              </div>
              <div class="card anim" style="--d:3">
                <div class="row between" style="margin-bottom:8px"><b>⚡ Quick Condition Diet Presets</b><span class="pill">1-Click Fill</span></div>
                <div class="stack" style="gap:8px">
                  <button class="btn soft sm" data-dp-preset="diabetes" style="justify-content:flex-start">🩺 Diabetes Low-GI Bangladeshi Chart (1,800 kcal)</button>
                  <button class="btn soft sm" data-dp-preset="kidney" style="justify-content:flex-start">🫘 Kidney / Low-Sodium Creatinine Chart (1,550 kcal)</button>
                  <button class="btn soft sm" data-dp-preset="weight" style="justify-content:flex-start">🏃 Weight Loss High-Protein Chart (1,500 kcal)</button>
                </div>
              </div>
            </div>
          </section>`
        })() : state.nav === 'reports' ? `
          <section style="display:grid;grid-template-columns:1.15fr 1fr;gap:16px">
            <div class="card anim stack" style="--d:1">
              <div class="row between">
                <div><div class="label">Medical History &amp; Lab Vault</div><h2 style="font-size:19px;margin-top:2px">Patient History &amp; Reports (${(p.reports || []).length})</h2></div>
                <span class="pill good">Doctor &amp; Patient Access</span>
              </div>
              <div class="stack" style="gap:8px">
                ${(p.reports || []).length ? (p.reports || []).map(r => `
                  <div class="chat-msg">
                    <div class="row between"><b style="font-size:13.5px">${r.title}</b><span class="pill" style="font-size:10px">${r.cat} · ${r.date}</span></div>
                    <p class="mute" style="margin-top:5px;font-size:12.5px">${r.summary}</p>
                  </div>`).join('') : '<p class="mute">No medical history reports uploaded yet.</p>'}
              </div>
              <div style="border-top:1px solid var(--border);padding-top:12px" class="stack">
                <div class="label">+ Add Medical Report / History Entry</div>
                <div class="row" style="gap:8px">
                  <input class="field" id="repTitle" placeholder="Report title (e.g. Creatinine Lab Test)" style="flex:1" />
                  <select class="field" id="repCat" style="width:auto"><option>Lab Report</option><option>Prescription</option><option>Diagnosis</option><option>Cardiology</option></select>
                </div>
                <div class="row" style="gap:8px">
                  <input class="field" id="repDate" type="date" style="width:auto" />
                  <input class="field" id="repSum" placeholder="Key findings / values (e.g. Creatinine 1.55 mg/dL)" style="flex:1" />
                </div>
                <button class="btn" id="addReportBtn">Save to Medical History</button>
              </div>
            </div>

            <div class="stack" style="gap:16px">
              <div class="card anim stack" style="--d:2">
                <div class="row between"><div><div class="label">Active Prescriptions</div><h2 style="font-size:18px;margin-top:2px">Medicines &amp; Dose Changes</h2></div><span class="pill">${p.meds.length} active</span></div>
                <div class="stack" style="gap:8px">
                  ${p.meds.length ? p.meds.map((m, idx) => `
                    <div class="chat-msg row between">
                      <div><b style="font-size:13px">${m.name}</b><div class="mute" style="font-size:11px">${m.time}</div></div>
                      <div class="row" style="gap:6px"><span class="pill ${m.status === 'TAKEN' ? 'good' : 'warn'}">${m.status}</span><button class="btn soft sm" data-edit-med="${idx}">Change</button></div>
                    </div>`).join('') : '<p class="mute">No active medicines recorded.</p>'}
                </div>
                <div style="border-top:1px solid var(--border);padding-top:10px" class="stack">
                  <div class="label">+ Prescribe / Add Medicine</div>
                  <div class="row" style="gap:8px">
                    <input class="field" id="newMedN" placeholder="Medicine & dose (e.g. Metformin 500mg)" style="flex:1" />
                    <input class="field" id="newMedT" placeholder="8:00 AM · After meal" style="width:165px" />
                  </div>
                  <button class="btn soft" id="addMedWebBtn">Add Medicine &amp; Notify Patient</button>
                </div>
              </div>
              <div class="card anim" style="--d:3">
                <div class="label" style="margin-bottom:8px">Current Lab Markers</div>
                <div class="stack" style="gap:7px">
                  <div class="chat-msg row between"><span class="mute">Blood Glucose</span><b>${v.glucose}</b></div>
                  <div class="chat-msg row between"><span class="mute">Serum Creatinine</span><b>${v.creatinine}</b></div>
                  <div class="chat-msg row between"><span class="mute">Blood Pressure</span><b>${v.bp} mmHg</b></div>
                  <div class="chat-msg row between"><span class="mute">BMI &amp; Weight</span><b>${p.bmi} · ${p.weight} kg</b></div>
                </div>
              </div>
            </div>
          </section>` : state.nav === 'messages' ? `
          <section style="display:grid;grid-template-columns:1.3fr .85fr;gap:16px">
            <div class="card anim stack" style="--d:1">
              <div class="row between">
                <div><div class="label">Live Doctor / Trainer Chat &amp; Guidance</div><h2 style="font-size:19px;margin-top:2px">Recommendations for ${p.name}</h2></div>
                <span class="pill good"><span class="live-dot"></span> Real-Time to App</span>
              </div>
              <div class="chat-box" style="max-height:360px">
                ${p.notes.length ? p.notes.map(n => `
                  <div class="chat-msg">
                    <div class="row between"><b style="font-size:13px">${n.title ? n.title + ' · ' : ''}${n.by}</b><span class="pill ${n.tag === 'Strict Care' ? 'alert' : n.tag === 'On Track' ? 'good' : 'warn'}" style="font-size:10px">${n.tag}</span></div>
                    ${n.appointment_date ? `<div class="mute" style="font-size:11.5px;margin-top:4px"><b>Appointment:</b> ${n.appointment_date}</div>` : ''}
                    ${n.med_change ? `<div class="mute" style="font-size:11.5px;margin-top:2px"><b>Medicine update:</b> ${n.med_change}</div>` : ''}
                    <p style="font-size:13px;line-height:1.55;margin-top:6px">${n.text}</p>
                    <div class="mute" style="font-size:10.5px;margin-top:4px">${n.at}</div>
                  </div>`).join('') : '<p class="mute">No recommendations yet. Send guidance, an appointment date, or a medicine change below.</p>'}
              </div>
              <div class="stack" style="gap:8px;margin-top:auto">
                <div class="row" style="gap:8px;flex-wrap:wrap">
                  <select class="field" id="recTag" style="width:auto;padding:9px 11px;font-size:12.5px">
                    <option value="On Track">On Track</option><option value="Follow-up">Follow-up</option><option value="Appointment">Appointment</option><option value="Medication">Med Change</option><option value="Diet Plan">Diet Plan</option><option value="Strict Care">Strict Care</option>
                  </select>
                  <input class="field" id="recAppt" type="date" style="width:auto;padding:8px 10px;font-size:12.5px" />
                  <input class="field" id="recMed" placeholder="Medicine change (opt.)" style="flex:1;padding:9px 11px;font-size:12.5px" />
                </div>
                <div class="row" style="gap:8px">
                  <input class="field" id="recTxt" placeholder="Write clinical or coaching guidance for ${p.name}…" style="flex:1" />
                  <button class="btn" id="sendRecBtn">Send Live</button>
                </div>
              </div>
            </div>
            <div class="card anim stack" style="--d:2">
              <div class="label">Upcoming Appointments &amp; Medicine Updates</div>
              ${p.notes.filter(n => n.appointment_date || n.med_change).length ? p.notes.filter(n => n.appointment_date || n.med_change).map(n => `
                <div class="chat-msg">
                  <b>${n.appointment_date ? '📅 ' + n.appointment_date : '💊 Medicine Update'}</b>
                  ${n.med_change ? `<div style="font-size:12.5px;margin-top:4px">${n.med_change}</div>` : ''}
                  <div class="mute" style="font-size:11.5px;margin-top:3px">${n.text}</div>
                </div>`).join('') : '<p class="mute">No upcoming appointments scheduled yet. Pick a date in the composer to schedule one.</p>'}
            </div>
          </section>` : `
        <!-- Flux/Nixtio 3-Column Bento Grid -->
        <section class="bento">
          <!-- Column 1: Energy Used / Calories Bubble Card -->
          <div class="card anim" style="--d:1;display:flex;flex-direction:column;justify-content:space-between">
            <div class="row between">
              <div class="row" style="gap:7px"><b>⚡ Energy &amp; Calories</b></div>
              <span class="pill lime">${Math.max(0, v.calGoal - v.kcal)} kcal left</span>
            </div>
            <div style="margin-top:8px"><span style="font-size:32px;font-weight:800;letter-spacing:-.04em">${v.kcal.toLocaleString()}</span> <span class="mute">of ${v.calGoal.toLocaleString()} kcal target</span></div>
            <div class="bubble-stage">
              <div class="ebub lg">${v.kcal}<small>Eaten kcal</small></div>
              <div class="ebub md">${v.water}<small>Water ml</small></div>
              <div class="ebub sm">${p.score}<small>Score</small></div>
            </div>
            <div class="macro-grid">
              <div class="macro-chip"><div class="mute" style="font-size:10.5px">Protein</div><b style="font-size:14px">${Math.round(v.kcal * 0.22 / 4)}g</b></div>
              <div class="macro-chip"><div class="mute" style="font-size:10.5px">Carbs</div><b style="font-size:14px">${Math.round(v.kcal * 0.52 / 4)}g</b></div>
              <div class="macro-chip"><div class="mute" style="font-size:10.5px">Fat</div><b style="font-size:14px">${Math.round(v.kcal * 0.26 / 9)}g</b></div>
            </div>
            <div class="stack" style="gap:9px;margin-top:12px">
              <div><div class="row between" style="font-size:12px"><b>${runPct}%</b><span class="mute">Walking Goal</span></div><div class="pbar" style="margin-top:4px"><i style="width:${runPct}%;background:var(--lav)"></i></div></div>
              <div><div class="row between" style="font-size:12px"><b>${Math.min(100, Math.round(v.kcal / Math.max(1, v.calGoal) * 100))}%</b><span class="mute">Daily Calorie Intake</span></div><div class="pbar" style="margin-top:4px"><i style="width:${Math.min(100, Math.round(v.kcal / Math.max(1, v.calGoal) * 100))}%;background:var(--a1)"></i></div></div>
              <div><div class="row between" style="font-size:12px"><b>${walkPct}%</b><span class="mute">Hydration</span></div><div class="pbar" style="margin-top:4px"><i style="width:${walkPct}%;background:var(--lime)"></i></div></div>
            </div>
          </div>

          <!-- Column 2: Heart Rate + Activity + Sleep Analysis Dark Card -->
          <div class="stack" style="gap:16px">
            <div class="row" style="gap:14px">
              <div class="card anim" style="--d:2;flex:1">
                <div class="mute">♡ Heart Rate</div>
                <div style="font-size:30px;font-weight:800;margin:8px 0 4px">${v.hr} <span class="mute" style="font-size:13px">bpm</span></div>
                <div class="mute" style="font-size:11.5px">Avg ${v.avgHr} bpm · BP ${v.bp}</div>
              </div>
              <div class="card anim" style="--d:2;flex:1">
                <div class="mute">🏃 Activity</div>
                <div style="font-size:30px;font-weight:800;margin:8px 0 4px">${v.distKm} <span class="mute" style="font-size:13px">km</span></div>
                <div class="mute" style="font-size:11.5px">${v.steps.toLocaleString()} steps · ${v.activeMin} min</div>
              </div>
            </div>

            <!-- Dark Contrasting Sleep Analysis Card -->
            <div class="card dark-card anim" style="--d:3;flex:1">
              <div class="row between">
                <b>☾ Sleep Analysis</b>
                <span class="pill" style="background:rgba(255,255,255,.10);color:#fff;border-color:rgba(255,255,255,.16)">${state.period}</span>
              </div>
              <div class="row" style="gap:24px;margin-top:14px">
                <div><div style="font-size:24px;font-weight:800"><span style="color:var(--lime)">|</span> ${v.sleepEff || 84}%</div><div class="mute" style="font-size:11px">Sleep Efficiency</div></div>
                <div><div style="font-size:24px;font-weight:800"><span style="color:var(--lav)">|</span> ${v.sleepH || '—'}h</div><div class="mute" style="font-size:11px">Sleep Duration</div></div>
              </div>
              <div class="sleep-bars">
                ${p.sleepMonthly.map((h, i) => `
                  <div class="sbar-col">
                    <div class="sbar ${i === 3 ? 'lime' : i === 4 ? 'lav' : ''}" style="height:${h}px;animation-delay:${i * 45}ms"></div>
                    <span class="mute" style="font-size:10.5px">${months[i]}</span>
                  </div>`).join('')}
              </div>
            </div>
          </div>

          <!-- Column 3: Wellness Index Dot Matrix + Clinical Markers -->
          <div class="stack" style="gap:16px">
            <div class="card anim" style="--d:2">
              <div class="row between">
                <b>% Wellness Index</b>
                <span class="pill lime">+10%</span>
              </div>
              <div style="font-size:34px;font-weight:800;margin-top:6px">${p.score}<span class="mute" style="font-size:16px"> %</span></div>
              <div class="dot-matrix">
                ${p.dotMatrix.map((cnt, ci) => `
                  <div class="dot-col">
                    ${[1,2,3,4,5,6].map(r => `<span class="dot ${r <= cnt ? (ci === 5 ? 'hi' : 'on') : ''}"></span>`).join('')}
                  </div>`).join('')}
              </div>
            </div>

            <div class="card anim" style="--d:3;flex:1">
              <div class="row between" style="margin-bottom:10px"><b>🩺 Body Profile &amp; Clinical Vitals</b><span class="pill lime">Age ${p.age} (${p.ageBracket})</span></div>
              <div class="macro-grid" style="margin-top:0;margin-bottom:10px">
                <div class="macro-chip"><div class="mute" style="font-size:10px">Height</div><b style="font-size:14px">${p.height || 170} cm</b></div>
                <div class="macro-chip"><div class="mute" style="font-size:10px">Weight</div><b style="font-size:14px">${p.weight} kg</b></div>
                <div class="macro-chip"><div class="mute" style="font-size:10px">BMI</div><b style="font-size:14px">${p.bmi}</b></div>
              </div>
              <div style="margin-bottom:12px">
                <div class="row between" style="font-size:11px"><span class="mute">BMI Scale (${p.bmi < 18.5 ? 'Underweight' : p.bmi < 25 ? 'Healthy Range' : p.bmi < 30 ? 'Overweight' : 'Higher Range'})</span><b>${p.bmi}</b></div>
                <div class="bmi-track"><span class="bmi-pin" style="left:${Math.min(96, Math.max(4, ((p.bmi - 14) / 24) * 100))}%"></span></div>
              </div>
              <div class="stack" style="gap:7px">
                <div class="chat-msg row between"><span class="mute">Blood Glucose</span><b>${v.glucose}</b></div>
                <div class="chat-msg row between"><span class="mute">Serum Creatinine</span><b>${v.creatinine}</b></div>
                <div class="chat-msg row between"><span class="mute">Blood Pressure</span><b>${v.bp} mmHg</b></div>
              </div>
            </div>
          </div>
        </section>

        <!-- Bottom Row: Meals & Medicines + Doctor/Trainer Recommendation Chat Box -->
        <section style="display:grid;grid-template-columns:1fr 1.15fr;gap:16px">
          <div class="stack" style="gap:16px">
            <div class="card anim" style="--d:3">
              <div class="row between" style="margin-bottom:10px"><b>🍽 Meals Eaten Today</b><span class="pill">${p.meals.length} logged</span></div>
              <div class="stack" style="gap:7px">
                ${p.meals.length ? p.meals.map(m => `<div class="chat-msg row between"><div class="row"><span class="pill" style="font-size:10px">${m.t}</span><b style="font-size:13px">${m.n}</b></div><b>${m.k} kcal</b></div>`).join('') : '<p class="mute">No meals logged today.</p>'}
              </div>
            </div>
            <div class="card anim" style="--d:4">
              <div class="row between" style="margin-bottom:10px"><b>💊 Scheduled Medicines</b><span class="pill">${p.meds.length} active</span></div>
              <div class="stack" style="gap:7px">
                ${p.meds.length ? p.meds.map(m => `<div class="chat-msg row between"><div><b style="font-size:13px">${m.name}</b><div class="mute" style="font-size:11px">${m.time}</div></div><span class="pill ${m.status === 'TAKEN' ? 'good' : 'warn'}">${m.status}</span></div>`).join('') : '<p class="mute">No medicines scheduled.</p>'}
              </div>
            </div>
          </div>

          <!-- Doctor / Trainer Recommendation Chat & Medicine/Appointment Composer -->
          <div class="card anim" style="--d:4;display:flex;flex-direction:column;gap:12px">
            <div class="row between">
              <div><div class="label">Doctor / Trainer Recommendation Chat</div><h2 style="font-size:18px;margin-top:2px">Guidance for ${p.name}</h2></div>
              <span class="pill good"><span class="live-dot"></span> Live to App</span>
            </div>
            <div class="chat-box">
              ${p.notes.length ? p.notes.map(n => `
                <div class="chat-msg">
                  <div class="row between"><b style="font-size:12.5px">${n.title ? n.title + ' · ' : ''}${n.by}</b><span class="pill ${n.tag === 'Strict Care' ? 'alert' : n.tag === 'On Track' ? 'good' : 'warn'}" style="font-size:10px">${n.tag}</span></div>
                  ${n.appointment_date ? `<div class="mute" style="font-size:11.5px;margin-top:4px"><b>Appointment:</b> ${n.appointment_date}</div>` : ''}
                  ${n.med_change ? `<div class="mute" style="font-size:11.5px;margin-top:2px"><b>Medicine update:</b> ${n.med_change}</div>` : ''}
                  <p style="font-size:13px;line-height:1.5;margin-top:5px">${n.text}</p>
                  <div class="mute" style="font-size:10.5px;margin-top:4px">${n.at}</div>
                </div>`).join('') : '<p class="mute">No recommendations sent yet. Send a message, appointment date, or medicine update below.</p>'}
            </div>
            <div class="stack" style="gap:8px;margin-top:auto">
              <div class="row" style="gap:8px">
                <select class="field" id="recTag" style="width:auto;padding:9px 11px;font-size:12.5px">
                  <option value="On Track">On Track</option>
                  <option value="Follow-up">Follow-up</option>
                  <option value="Appointment">Appointment</option>
                  <option value="Medication">Med Change</option>
                  <option value="Strict Care">Strict Care</option>
                </select>
                <input class="field" id="recAppt" type="date" title="Optional Appointment Date" style="width:auto;padding:8px 10px;font-size:12.5px" />
                <input class="field" id="recMed" placeholder="Medicine change (opt.)" style="flex:1;padding:9px 11px;font-size:12.5px" />
              </div>
              <div class="row" style="gap:8px">
                <input class="field" id="recTxt" placeholder="Type recommendation for ${p.name} (appears on Home & My Plan)…" style="flex:1" />
                <button class="btn" id="sendRecBtn">Send</button>
              </div>
            </div>
          </div>
        </section>`}
      </main>
    </div>
  </div>
  ${renderAddPatientModal()}`
}

function render() {
  const root = document.getElementById('app')
  root.innerHTML = (state.user || state.demoMode) ? renderDashboard() : renderLogin()

  root.querySelectorAll('[data-theme-set]').forEach(b => b.onclick = () => setTheme(b.dataset.themeSet))
  root.querySelectorAll('[data-role]').forEach(b => b.onclick = () => { state.role = b.dataset.role; render() })
  root.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => { state.nav = b.dataset.nav; render() })
  root.querySelectorAll('[data-period]').forEach(b => b.onclick = () => { state.period = b.dataset.period; render() })
  root.querySelectorAll('[data-select-pt]').forEach(b => b.onclick = () => { state.selectedId = b.dataset.selectPt; render() })

  const demoBtn = document.getElementById('wDemoBtn')
  if (demoBtn) demoBtn.onclick = () => { state.demoMode = true; render(); toast('Multi-patient Care Portal ready') }

  const loginBtn = document.getElementById('wLoginBtn')
  if (loginBtn) {
    const doSignIn = async () => {
      const email = document.getElementById('wEmail')?.value.trim(), password = document.getElementById('wPass')?.value
      const m = document.getElementById('wAuthMsg')
      if (!email || !password) { if (m) m.textContent = 'Enter your email and password.'; return }
      loginBtn.disabled = true; if (m) m.textContent = 'Signing in to Supabase…'
      try {
        const { data, error } = await sb.auth.signInWithPassword({ email, password })
        if (error) throw error
        state.user = data.user
        await loadLiveUserData(data.user)
        render(); toast('Signed in · Live Supabase connected')
      } catch (e) { if (m) m.textContent = e?.message || 'Sign in failed' }
      finally { loginBtn.disabled = false }
    }
    loginBtn.onclick = doSignIn
    document.getElementById('wPass')?.addEventListener('keydown', e => { if (e.key === 'Enter') doSignIn() })
  }

  const outBtn = document.getElementById('wOutBtn')
  if (outBtn) outBtn.onclick = async () => {
    try { await sb.auth.signOut() } catch {}
    state.user = null; state.demoMode = false; state.patients = structuredClone(DEMO_PATIENTS); state.selectedId = 'p-1'; render()
  }

  const openAdd = document.getElementById('openAddPatient')
  if (openAdd) openAdd.onclick = () => { state.addModal = true; render() }
  const closeAdd = document.getElementById('closeAddModal')
  if (closeAdd) closeAdd.onclick = () => { state.addModal = false; render() }

  const apConnect = document.getElementById('apConnectBtn')
  if (apConnect) apConnect.onclick = async () => {
    const email = document.getElementById('apEmail')?.value.trim(), password = document.getElementById('apPass')?.value
    const m = document.getElementById('apMsg')
    if (!email || !password) { if (m) m.textContent = 'Enter patient email and password.'; return }
    apConnect.disabled = true; if (m) m.textContent = 'Connecting patient via Supabase…'
    try {
      const tempSb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false } })
      const { data, error } = await tempSb.auth.signInWithPassword({ email, password })
      if (error) throw error
      const livePt = await fetchPatientFromClient(tempSb, data.user, 'Connected Patient')
      state.patients = [livePt, ...state.patients.filter(x => x.id !== livePt.id)]
      state.selectedId = livePt.id
      state.addModal = false
      render(); toast('Patient ' + livePt.name + ' connected live!')
    } catch (e) { if (m) m.textContent = e?.message || 'Could not connect patient' }
    finally { apConnect.disabled = false }
  }

  const apDemo = document.getElementById('apQuickDemo')
  if (apDemo) apDemo.onclick = () => {
    const idx = state.patients.length + 1
    const pt = { ...structuredClone(DEMO_PATIENTS[0]), id: 'p-' + Date.now(), userId: 'THK-2026-00' + idx, name: `Patient ${idx} · New Member`, relation: 'Added by Doctor', notes: [] }
    state.patients.unshift(pt); state.selectedId = pt.id; state.addModal = false; render(); toast('Sample patient added')
  }

  const searchIn = document.getElementById('pSearch')
  if (searchIn) searchIn.oninput = e => { state.search = e.target.value.toLowerCase(); render(); document.getElementById('pSearch')?.focus() }

  const sendRec = document.getElementById('sendRecBtn')
  if (sendRec) sendRec.onclick = async () => {
    const txt = document.getElementById('recTxt')?.value.trim()
    const tag = document.getElementById('recTag')?.value || 'On Track'
    const appointment_date = document.getElementById('recAppt')?.value || ''
    const med_change = document.getElementById('recMed')?.value.trim() || ''
    if (!txt) return toast('Type a recommendation message first')
    const p = getSelected()
    const author = state.role === 'doctor' ? 'Doctor (You)' : state.role === 'trainer' ? 'Fitness Coach (You)' : 'Family Caregiver (You)'
    p.notes.unshift({ by: author, role: state.role, tag, title: '', appointment_date, med_change, at: 'Just now', text: txt })
    const targetUid = p.rawUserId || state.user?.id
    const writer = p._client || sb
    let syncedCloud = false
    if (writer && targetUid) {
      try {
        const { error } = await writer.from('tk_care_recommendations').insert({
          user_id: targetUid, author_name: author, author_role: state.role,
          tag, appointment_date: appointment_date || null, med_change: med_change || null, message: txt
        })
        if (error) throw error
        syncedCloud = true
      } catch (e) {
        console.warn('Cloud rec error:', e?.message)
        toast('Saved locally — run SQL migration in Supabase to enable cloud sync (' + (e?.message || 'table missing') + ')')
      }
    }
    render(); if (syncedCloud) toast('Synced live to ' + p.name + "'s app!")
    else if (!targetUid) toast('Demo note added (sign in with Supabase for live app sync)')
  }

  const csvBtn = document.getElementById('exportCsvBtn')
  if (csvBtn) csvBtn.onclick = () => {
    const p = getSelected(), v = p.vitals
    const csv = `Patient,ID,Age,BMI,Weight_kg,Condition,Steps,Calories,Water_ml,Sleep_h,HR_bpm,Glucose,Creatinine,BP\n"${p.name}","${p.userId}",${p.age},${p.bmi},${p.weight},"${p.condition}",${v.steps},${v.kcal},${v.water},${v.sleepH},${v.hr},"${v.glucose}","${v.creatinine}","${v.bp}"`
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = `thynk-${p.userId}.csv`; a.click(); toast('CSV exported')
  }
  const printBtn = document.getElementById('printRepBtn')
  if (printBtn) printBtn.onclick = () => window.print()

  // Nutrition Diet Plan Builder handlers
  const saveDiet = document.getElementById('saveDietBtn')
  if (saveDiet) saveDiet.onclick = async () => {
    const p = getSelected()
    p.dietPlan = {
      targetKcal: Number(document.getElementById('dpKcal')?.value) || p.vitals.calGoal,
      breakfast: document.getElementById('dpBf')?.value.trim() || '',
      lunch: document.getElementById('dpLn')?.value.trim() || '',
      dinner: document.getElementById('dpDn')?.value.trim() || '',
      snacks: document.getElementById('dpSn')?.value.trim() || '',
      avoid: document.getElementById('dpAvoid')?.value.trim() || ''
    }
    p.vitals.calGoal = p.dietPlan.targetKcal
    const msg = `Diet Plan (${p.dietPlan.targetKcal} kcal): BF: ${p.dietPlan.breakfast} | Lunch: ${p.dietPlan.lunch} | Dinner: ${p.dietPlan.dinner}. Limit: ${p.dietPlan.avoid}`
    p.notes.unshift({ by: state.role === 'doctor' ? 'Doctor (You)' : 'Trainer (You)', role: state.role, tag: 'Diet Plan', title: 'Assigned Diet Chart', appointment_date: '', med_change: '', at: 'Just now', text: msg })
    const targetUid = p.rawUserId || state.user?.id
    const writer = p._client || sb
    if (writer && targetUid) {
      try { await writer.from('tk_care_recommendations').insert({ user_id: targetUid, author_name: state.role === 'doctor' ? 'Doctor' : 'Trainer', author_role: state.role, tag: 'Diet Plan', title: 'Assigned Diet Chart', message: msg }) } catch {}
    }
    render(); toast('Diet Plan assigned & synced to ' + p.name + '!')
  }
  root.querySelectorAll('[data-dp-preset]').forEach(b => b.onclick = () => {
    const p = getSelected(), k = b.dataset.dpPreset
    const presets = {
      diabetes: { targetKcal: 1800, breakfast: '2 Atta Roti + Mixed Veg + 1 Boiled Egg', lunch: '1 Cup Rice + Rui Fish Curry + Dal + Cucumber Salad', dinner: '2 Atta Roti + Light Chicken Curry + Greens', snacks: 'Guava + Unsweetened Tea', avoid: 'Sugary tea, sweets, white-rice excess, fried snacks' },
      kidney: { targetKcal: 1550, breakfast: '2 Atta Roti + Low-Salt Lau Bhaji + Tea', lunch: '1 Cup Rice + Light Fish (Low Salt) + Cabbage', dinner: '1 Cup Soft Rice + Egg White + Bottle Gourd Soup', snacks: '1 Apple + Plain Muri', avoid: 'Salt, pickles, shutki, colas, starfruit, NSAIDs, fluids >1.6L' },
      weight: { targetKcal: 1500, breakfast: '2 Boiled Eggs + 2 Atta Roti + Veg', lunch: '1 Small Cup Rice + Grilled Chicken/Fish + Dal + Salad', dinner: 'Vegetable Soup + Light Fish Curry + Greens', snacks: 'Banana or Handful Roasted Chana', avoid: 'Biryani, oil-heavy curries, sugary drinks, late dinners' }
    }
    p.dietPlan = presets[k]; render(); toast('Preset loaded — tap Assign Diet Plan to save!')
  })

  // Clinical Reports & Medicine Manager handlers
  const addRep = document.getElementById('addReportBtn')
  if (addRep) addRep.onclick = () => {
    const title = document.getElementById('repTitle')?.value.trim(), sum = document.getElementById('repSum')?.value.trim()
    const cat = document.getElementById('repCat')?.value || 'Lab Report', date = document.getElementById('repDate')?.value || new Date().toISOString().slice(0, 10)
    if (!title || !sum) return toast('Enter report title and key findings')
    const p = getSelected(); p.reports = p.reports || []
    p.reports.unshift({ title, cat, date, summary: sum })
    render(); toast('Medical report added to ' + p.name + "'s history")
  }
  const addMedW = document.getElementById('addMedWebBtn')
  if (addMedW) addMedW.onclick = async () => {
    const name = document.getElementById('newMedN')?.value.trim(), time = document.getElementById('newMedT')?.value.trim() || '8:00 AM · After meal'
    if (!name) return toast('Enter medicine name & dose')
    const p = getSelected(); p.meds.push({ name, time, status: 'DUE' })
    p.notes.unshift({ by: state.role === 'doctor' ? 'Doctor (You)' : 'Care Team', role: state.role, tag: 'Medication', title: 'New Medicine Added', appointment_date: '', med_change: `${name} (${time})`, at: 'Just now', text: `Added ${name} scheduled at ${time}.` })
    const targetUid = p.rawUserId || state.user?.id
    const writer = p._client || sb
    if (writer && targetUid) {
      try { await writer.from('tk_care_recommendations').insert({ user_id: targetUid, author_name: 'Doctor', author_role: state.role, tag: 'Medication', title: 'Medicine Update', med_change: `${name} (${time})`, message: `Added ${name} (${time}).` }) } catch {}
    }
    render(); toast(name + ' added & synced!')
  }
  root.querySelectorAll('[data-edit-med]').forEach(b => b.onclick = () => {
    const p = getSelected(), idx = Number(b.dataset.editMed), m = p.meds[idx]
    if (!m) return
    const updated = window.prompt('Update medicine dose / schedule for ' + m.name + ':', m.name + ' · ' + m.time)
    if (!updated) return
    m.name = updated.split('·')[0].trim(); m.time = updated.split('·').slice(1).join('·').trim() || m.time
    p.notes.unshift({ by: state.role === 'doctor' ? 'Doctor (You)' : 'Care Team', role: state.role, tag: 'Medication', title: 'Medicine Changed', appointment_date: '', med_change: updated, at: 'Just now', text: 'Updated prescription schedule: ' + updated })
    render(); toast('Medicine change recorded & synced!')
  })
}

sb.auth.getSession().then(async ({ data }) => {
  if (data.session?.user) { state.user = data.session.user; await loadLiveUserData(data.session.user) }
  render()
})

// Pointer-reactive spotlight glow on every card (touch & hover light!)
document.addEventListener('pointermove', e => {
  const card = e.target.closest?.('.card')
  if (!card) return
  const r = card.getBoundingClientRect()
  card.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%')
  card.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%')
})
document.addEventListener('pointerdown', e => {
  const card = e.target.closest?.('.card')
  if (!card) return
  card.classList.add('lit')
  setTimeout(() => card.classList.remove('lit'), 420)
})

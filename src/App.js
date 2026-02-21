import { useState, useEffect, useRef, useCallback } from "react";

// ─── TOAST SYSTEM ────────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([]);
  const add = useCallback((msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

function ToastContainer({ toasts }) {
  return (
    <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 9999, display: "flex", flexDirection: "column", gap: 10 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "12px 18px", borderRadius: 10,
          background: t.type === "success" ? "linear-gradient(135deg,#0F4C2A,#16A34A)" :
            t.type === "error" ? "linear-gradient(135deg,#7F1D1D,#DC2626)" :
              "linear-gradient(135deg,#1e3a5f,#1A4A8A)",
          color: "white", fontSize: 13, fontWeight: 600,
          boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
          animation: "slideUp 0.3s cubic-bezier(.34,1.56,.64,1)",
          backdropFilter: "blur(10px)", minWidth: 260,
        }}>
          <span>{t.type === "success" ? "✓" : t.type === "error" ? "✗" : "ℹ"}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── COUNT-UP HOOK ────────────────────────────────────────────────────────────
function useCountUp(target, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setVal(Math.floor(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return val;
}

// ─── SKELETON ────────────────────────────────────────────────────────────────
function Skeleton({ w = "100%", h = 16, radius = 6, style = {} }) {
  return <div style={{ width: w, height: h, borderRadius: radius, background: "linear-gradient(90deg,#e8eef5 25%,#f4f7fb 50%,#e8eef5 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite", ...style }} />;
}

function PageSkeleton() {
  return (
    <div style={{ padding: 28 }}>
      <Skeleton h={32} w="45%" style={{ marginBottom: 8 }} />
      <Skeleton h={16} w="30%" style={{ marginBottom: 32 }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {[0,1,2,3].map(i => <Skeleton key={i} h={110} radius={14} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Skeleton h={280} radius={14} />
        <Skeleton h={280} radius={14} />
      </div>
    </div>
  );
}

// ─── RADIAL RING ─────────────────────────────────────────────────────────────
function RadialRing({ value, size = 64, stroke = 5, color = "#D4A017", bg = "#1e2d45", label }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 13, fontWeight: 800, color: "#fff" }}>{value}%</span>
        {label && <span style={{ fontSize: 8, color: "#8899aa", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</span>}
      </div>
    </div>
  );
}

// ─── REVENUE MINI-CHART ───────────────────────────────────────────────────────
function MiniBarChart({ data, color = "#D4A017" }) {
  const max = Math.max(...data.map(d => d.val));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 60 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{
            width: "100%", borderRadius: "4px 4px 0 0",
            height: `${(d.val / max) * 52}px`,
            background: `linear-gradient(180deg,${color},${color}88)`,
            transition: "height 0.8s cubic-bezier(.4,0,.2,1)",
            animationDelay: `${i * 0.05}s`,
          }} />
          <span style={{ fontSize: 9, color: "#667", fontWeight: 600 }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── HEATMAP ─────────────────────────────────────────────────────────────────
function EngagementHeatmap() {
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const hours = ["8","10","12","14","16","18","20"];
  const data = hours.map(() => days.map(() => Math.floor(Math.random() * 100)));
  const getColor = v => {
    if (v < 20) return "rgba(26,74,138,0.1)";
    if (v < 40) return "rgba(26,74,138,0.3)";
    if (v < 60) return "rgba(26,74,138,0.55)";
    if (v < 80) return "rgba(212,160,23,0.6)";
    return "rgba(212,160,23,0.95)";
  };
  return (
    <div>
      <div style={{ display: "flex", gap: 2, marginBottom: 4, paddingLeft: 32 }}>
        {days.map(d => <div key={d} style={{ flex: 1, textAlign: "center", fontSize: 10, color: "#667", fontWeight: 600 }}>{d}</div>)}
      </div>
      {data.map((row, hi) => (
        <div key={hi} style={{ display: "flex", gap: 2, marginBottom: 2, alignItems: "center" }}>
          <div style={{ width: 28, fontSize: 9, color: "#667", textAlign: "right", paddingRight: 4 }}>{hours[hi]}h</div>
          {row.map((v, di) => (
            <div key={di} title={`${v} sessions`} style={{
              flex: 1, height: 18, borderRadius: 3,
              background: getColor(v),
              cursor: "default",
              transition: "transform 0.1s",
            }} />
          ))}
        </div>
      ))}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, justifyContent: "flex-end" }}>
        <span style={{ fontSize: 10, color: "#667" }}>Low</span>
        {["0.1","0.3","0.55","0.7","0.95"].map((o, i) => (
          <div key={i} style={{ width: 14, height: 10, borderRadius: 2, background: i < 3 ? `rgba(26,74,138,${o})` : `rgba(212,160,23,${o})` }} />
        ))}
        <span style={{ fontSize: 10, color: "#667" }}>High</span>
      </div>
    </div>
  );
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const mcqData = [
  {
    id: 10, level: "100L", subject: "Basic Sciences", topic: "Cell Biology",
    difficulty: "easy", time: 45,
    scenario: "A first-year pharmacy student is studying the structure of the human cell. Which organelle is primarily responsible for the synthesis of proteins that are destined for secretion outside the cell?",
    options: ["A. Mitochondria","B. Nucleus","C. Rough Endoplasmic Reticulum","D. Smooth Endoplasmic Reticulum","E. Lysosome"],
    correct: "C",
    rationale: "The Rough Endoplasmic Reticulum (RER) is studded with ribosomes and is the primary site for synthesis of proteins destined for secretion, membrane insertion, or organelle targeting. These proteins enter the ER lumen co-translationally and are processed through the Golgi apparatus before secretion.",
    moa: "Ribosomes on the RER translate mRNA into polypeptides. Signal peptides on the nascent chain direct the ribosome to the ER membrane. The polypeptide is co-translationally inserted into the ER lumen where initial folding and glycosylation occur.",
    guideline: "Basic Cell Biology — Pharm.D Year 1 Foundational Sciences Curriculum",
    interaction: "Not applicable at this level. Focus on understanding organelle functions as the basis for later drug mechanism studies."
  },
  {
    id: 11, level: "100L", subject: "Basic Sciences", topic: "Biochemistry",
    difficulty: "easy", time: 50,
    scenario: "A 100L pharmacy student is asked to explain enzyme kinetics. Which statement correctly describes the Michaelis-Menten constant (Km)?",
    options: ["A. The maximum rate of enzyme reaction","B. The substrate concentration at which reaction rate is 50% of Vmax","C. The product concentration at equilibrium","D. The enzyme concentration needed for full activity","E. The inhibitor concentration that halves enzyme activity"],
    correct: "B",
    rationale: "Km (Michaelis constant) is defined as the substrate concentration [S] at which the reaction velocity is exactly half of Vmax. A low Km means the enzyme has high affinity for the substrate (reaches half-maximum velocity at low substrate concentrations). This concept is foundational for understanding drug-receptor and drug-enzyme interactions.",
    moa: "The Michaelis-Menten equation: v = (Vmax × [S]) / (Km + [S]). At [S] = Km, the equation simplifies to v = Vmax/2. Km is a measure of enzyme-substrate affinity — the lower the Km, the higher the affinity.",
    guideline: "Biochemistry & Enzyme Kinetics — Pharm.D 100L Foundational Curriculum (Stryer's Biochemistry, 9th Ed.)",
    interaction: "Competitive inhibitors increase apparent Km. Non-competitive inhibitors decrease Vmax without affecting Km. Understanding this distinction is critical for later pharmacology studies."
  },
  {
    id: 12, level: "100L", subject: "Anatomy & Physiology", topic: "Cardiovascular System",
    difficulty: "easy", time: 45,
    scenario: "During a 100L anatomy lecture, students are asked about cardiac conduction. Which structure is correctly identified as the primary pacemaker of the heart under normal physiological conditions?",
    options: ["A. Atrioventricular (AV) node","B. Bundle of His","C. Sinoatrial (SA) node","D. Purkinje fibres","E. Left bundle branch"],
    correct: "C",
    rationale: "The Sinoatrial (SA) node, located in the right atrium near the superior vena cava, is the heart's primary pacemaker. It spontaneously depolarizes at 60-100 times per minute, setting the heart rate. If the SA node fails, the AV node takes over at 40-60 bpm, and Purkinje fibres at 20-40 bpm (idioventricular rhythm).",
    moa: "SA node cells have unstable resting membrane potentials (funny current, If) driven by HCN channels allowing Na⁺ influx during diastole. This slow depolarization reaches threshold, triggering an action potential dominated by L-type Ca²⁺ channels (unlike Na⁺ channels in working myocardium).",
    guideline: "Anatomy & Physiology of the Heart — Pharm.D 100L | Guyton & Hall Medical Physiology, 14th Ed.",
    interaction: "Beta-blockers reduce SA node firing rate by blocking sympathetic stimulation. Calcium channel blockers (verapamil, diltiazem) slow conduction at the AV node — clinically important for rate control in atrial fibrillation."
  },
  {
    id: 1, level: "400L", subject: "Clinical Pharmacy", topic: "Heart Failure",
    difficulty: "hard", time: 90,
    scenario: "A 62-year-old male with HFrEF (EF 30%) presents with worsening dyspnea and bilateral leg edema. Current medications: furosemide 40mg OD, enalapril 5mg BD. BP: 105/65 mmHg, HR: 88 bpm, eGFR: 55 mL/min/1.73m². Which pharmacotherapy adjustment is most appropriate?",
    options: ["A. Increase furosemide to 80mg OD","B. Add carvedilol 3.125mg BD and uptitrate","C. Switch enalapril to sacubitril/valsartan","D. Add spironolactone 25mg OD","E. Add digoxin 0.125mg OD"],
    correct: "B",
    rationale: "Beta-blockers (carvedilol, bisoprolol, metoprolol succinate) are guideline-directed therapy for HFrEF that reduce mortality. The patient's BP allows careful initiation. Sacubitril/valsartan requires stable ACEi therapy first and BP ≥ 100 mmHg consistently.",
    moa: "Carvedilol is a non-selective β-blocker with α1-blocking activity. It reduces sympathetic overdrive, decreasing cardiac remodeling and improving EF over weeks-months.",
    guideline: "ACC/AHA 2022 Heart Failure Guidelines — Class I recommendation for beta-blocker use in HFrEF",
    interaction: "Monitor for bradycardia and hypotension when combining with ACEi. Check for AV block before initiation."
  },
  {
    id: 2, level: "500L", subject: "Pharmacology", topic: "Antimicrobials",
    difficulty: "hard", time: 120,
    scenario: "A 45-year-old diabetic female with right foot ulcer (Wagner Grade 3). Culture reveals MRSA with MIC to vancomycin of 2 mg/L. Creatinine clearance: 40 mL/min. What is the most appropriate vancomycin dosing strategy?",
    options: ["A. Vancomycin 1g IV Q12H with trough monitoring","B. AUC-guided dosing targeting AUC/MIC 400-600","C. Switch to linezolid 600mg BD","D. Vancomycin 500mg IV Q6H","E. Daptomycin 4mg/kg/day"],
    correct: "B",
    rationale: "ASHP/IDSA 2020 guidelines recommend AUC-guided monitoring over trough-only. Target AUC/MIC 400-600 for serious MRSA infections. With CrCl 40 mL/min, renal dose adjustment is essential. AUC monitoring significantly reduces nephrotoxicity risk.",
    moa: "Vancomycin inhibits cell wall synthesis by binding D-Ala-D-Ala terminus. It is time-dependent with AUC/MIC as the PK/PD index for MRSA bacteremia.",
    guideline: "ASHP/IDSA/SIDP 2020 Vancomycin Therapeutic Monitoring Consensus Guidelines",
    interaction: "Nephrotoxicity risk increases significantly with concurrent aminoglycosides, NSAIDs, and loop diuretics. Monitor SCr every 48-72h."
  },
  {
    id: 3, level: "300L", subject: "Pharmacology", topic: "Diabetes",
    difficulty: "medium", time: 75,
    scenario: "Newly diagnosed T2DM patient (HbA1c 9.2%, BMI 34 kg/m², eGFR 75 mL/min) with established cardiovascular disease. Which initial pharmacotherapy provides the greatest cardiorenal benefit?",
    options: ["A. Metformin + Glibenclamide","B. Metformin + SGLT2 inhibitor","C. Insulin + Metformin","D. Metformin + DPP-4 inhibitor","E. Metformin monotherapy"],
    correct: "B",
    rationale: "SGLT2 inhibitors (empagliflozin, dapagliflozin) have demonstrated cardiovascular mortality reduction (EMPA-REG OUTCOME, DECLARE-TIMI 58) and renoprotective effects. They are first-line alongside metformin per ADA 2024 guidelines in patients with established CVD.",
    moa: "SGLT2 inhibitors block sodium-glucose cotransporter 2 in the proximal tubule, causing glucosuria. Additional mechanisms include hemodynamic effects (reduced preload/afterload) and ketone body metabolism shifts.",
    guideline: "ADA Standards of Care 2024 — Section 9: Cardiovascular Disease and Risk Management",
    interaction: "Risk of urinary tract infections and genital mycotic infections. Withhold 48-72h before major surgery (risk of euglycemic DKA)."
  }
];

const casesData = [
  {
    id: 10, title: "Introduction to Drug Administration Routes", system: "Foundational Pharmacy", level: "100L",
    difficulty: "moderate", time: 20, locked: false,
    icon: "💉",
    subjective: "A 22-year-old male pharmacy student volunteer is participating in a 100L clinical skills workshop. The workshop requires the student to identify the most appropriate route of drug administration for a patient with severe nausea and vomiting who cannot tolerate oral medications. The patient has no IV access currently established.",
    objective: "Student is observing a simulation patient: Conscious, alert | Cannot swallow without vomiting | No peripheral IV access | No signs of anaphylaxis or emergency | Medication needed: Metoclopramide (antiemetic)",
    assessment: "The challenge is selecting an appropriate alternative route of administration when the oral route is not feasible. The student must consider: bioavailability, onset of action, patient acceptability, and available formulations of the drug.",
    plan: "Recommended route: Intramuscular (IM) injection of Metoclopramide 10mg IM. Rationale: IM route bypasses the GI tract, provides reliable absorption, and has an onset of 10-15 minutes. Rectal suppository (PR) is an alternative if IM is not acceptable to the patient. Once vomiting is controlled and IV access established, consider IV route for faster action.",
    outcome: "Expected: Resolution of nausea within 15-30 minutes. Reassess oral tolerance after 1 hour. Switch to oral metoclopramide 10mg TDS once oral route is re-established. Educate patient on the importance of medication adherence.",
    monitoring: "Symptom response at 30 minutes | Assess for extrapyramidal side effects (akathisia, dystonia) — particularly in young patients | Monitor oral intake recovery | Reassess need for antiemetic at 4-6 hours"
  },
  {
    id: 11, title: "Basic Pharmacokinetics — Paracetamol Overdose", system: "Foundational Pharmacy", level: "100L",
    difficulty: "moderate", time: 25, locked: false,
    icon: "⚗️",
    subjective: "A 100L practical session case: 19-year-old female presents to A&E after reportedly ingesting 20 tablets of paracetamol 500mg (total: 10g) approximately 3 hours ago. She is alert and orientated. Reports abdominal discomfort. No other medications. No significant past medical history.",
    objective: "BP: 118/74 mmHg | HR: 88 bpm | Temp: 37.2°C | Paracetamol level (3h post-ingestion): 180 mg/L | LFTs: Normal at presentation | INR: 1.0 | Renal function: Normal | GCS: 15/15",
    assessment: "Significant paracetamol overdose (10g ingested). Blood level (180 mg/L at 3h) is above the treatment nomogram threshold — N-acetylcysteine (NAC) is indicated. Risk of hepatotoxicity due to accumulation of toxic metabolite NAPQI when glutathione stores are depleted. Phase I metabolism (CYP2E1, CYP3A4) produces NAPQI which is normally conjugated by glutathione.",
    plan: "N-acetylcysteine (NAC) IV: Loading dose 150mg/kg in 200mL 5% glucose over 60 minutes. Then 50mg/kg in 500mL over 4 hours. Then 100mg/kg in 1L over 16 hours. Activated charcoal may be considered if < 1 hour post-ingestion. Ensure adequate hydration. Recheck paracetamol level, LFTs, INR at completion of NAC.",
    outcome: "NAC replenishes glutathione stores, preventing NAPQI accumulation and hepatocellular damage. If treated promptly (< 8 hours), prognosis is excellent. Delayed treatment (> 15 hours) significantly increases risk of acute liver failure.",
    monitoring: "LFTs, INR, creatinine at 24h and 48h | Paracetamol level at end of NAC infusion | Monitor for NAC infusion reactions (flushing, urticaria — manage by slowing infusion rate) | Psychiatric assessment before discharge"
  },
  {
    id: 1, title: "Diabetic Foot Infection", system: "Infectious Disease", level: "500L",
    difficulty: "complex", time: 35, locked: false,
    icon: "🦠",
    subjective: "55-year-old male, T2DM × 15 years, presents with right foot wound × 2 weeks. Reports increasing pain, redness, and swelling with fever (38.8°C). Non-adherent to medications. Smokes 10 cigarettes/day. Current meds: Metformin 500mg BD, Glibenclamide 5mg OD.",
    objective: "BP: 148/90 mmHg | HR: 96 bpm | Temp: 38.8°C | RBS: 18.2 mmol/L | WBC: 14.2 × 10⁹/L | CRP: 82 mg/L | ESR: 78 mm/hr | eGFR: 62 mL/min | HbA1c: 10.4% | Wound: 3cm × 4cm ulcer with purulent discharge, erythema extending 3cm, Wagner Grade 3.",
    assessment: "Moderate-to-severe diabetic foot infection (Wagner Grade 3) with systemic signs of infection. Poorly controlled T2DM (HbA1c 10.4%). Likely polymicrobial infection — Gram-positive (Staph aureus, Streptococcus) + Gram-negative organisms. Possible osteomyelitis requires investigation (MRI foot / plain X-ray).",
    plan: "Empiric IV antibiotics: Piperacillin-tazobactam 4.5g IV Q8H (covers polymicrobial + Pseudomonas). Wound swab for C&S. MRI foot for osteomyelitis. Glycaemic optimisation: Stop glibenclamide → Start insulin (Actrapid + Insulatard). Wound care: Daily saline wash, debridement, offloading. Vascular assessment: ABI + Doppler ultrasound.",
    outcome: "Monitor WBC, CRP, ESR at 48-72h. Blood glucose QID. Wound healing assessment at 1 week. De-escalate antibiotics when C&S results available. Reassess for surgical debridement if no clinical improvement at 72h.",
    monitoring: "Daily: Blood glucose, wound appearance, temperature, WBC | Every 48-72h: Renal function | Weekly: HbA1c trend, CRP, ESR | At discharge: Foot care education, podiatry referral"
  },
  {
    id: 2, title: "Acute Heart Failure Exacerbation", system: "Cardiovascular", level: "400L",
    difficulty: "advanced", time: 40, locked: false,
    icon: "❤️",
    subjective: "68-year-old female with known HFrEF (EF 25%) and hypertension. 5-day history of worsening dyspnea on exertion, orthopnea (3 pillows), and bilateral leg swelling. Weight gain of 4kg in 1 week. Compliance issues — ran out of furosemide 3 days ago.",
    objective: "BP: 158/95 mmHg | HR: 102 bpm | RR: 24/min | SpO2: 91% on RA | JVP elevated at 5cm | Bibasal crackles | 3+ pitting edema to knees | CXR: Cardiomegaly, pulmonary oedema | BNP: 1,450 pg/mL | Na: 132 mmol/L | K: 3.2 mmol/L | eGFR: 48 mL/min",
    assessment: "Acute decompensated heart failure (ADHF) secondary to medication non-adherence. Reduced EF (HFrEF). Dilutional hyponatremia (Na 132). Hypokalemia requiring correction — risk of arrhythmia.",
    plan: "IV furosemide 80mg stat then 40mg BD (target UO > 0.5 mL/kg/hr). Oxygen to maintain SpO2 > 94%. Fluid restriction: < 1.5L/day. KCl 40mEq in 1L NS over 4hrs (K correction). Resume ramipril 5mg OD when BP stabilizes. Hold beta-blocker until euvolemic. Consider SGLT2i post-discharge.",
    outcome: "Reassess fluid status at 6h and 24h. Target 1-2kg weight loss daily. Discharge on optimised GDMT: ACEi + BB + MRA + SGLT2i. Patient education on daily weight monitoring.",
    monitoring: "Urine output hourly | Daily weight | Daily electrolytes (Na, K, Mg) | BNP at discharge | eGFR every 48h | Daily clinical assessment"
  },
  {
    id: 3, title: "HIV-TB Co-infection Management", system: "Infectious Disease", level: "600L",
    difficulty: "advanced", time: 50, locked: true,
    icon: "🔬",
    subjective: "Premium case — unlock with Standard or Premium plan.",
    objective: "", assessment: "", plan: "", outcome: "", monitoring: ""
  }
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800;900&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');

*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

:root {
  --navy: #07111f;
  --navy2: #0d1e33;
  --navy3: #112844;
  --blue: #1A4A8A;
  --blue2: #1d5299;
  --teal: #0E7490;
  --gold: #D4A017;
  --gold2: #e8b420;
  --gold-glow: rgba(212,160,23,0.35);
  --white: #f8fafd;
  --fg: #0e1b2c;
  --muted: #64748b;
  --border: #e2e8f0;
  --card-bg: #ffffff;
  --success: #16A34A;
  --danger: #dc2626;
  --warn: #d97706;
  --sidebar-w: 256px;
}

html { font-family: 'DM Sans', sans-serif; font-size: 14px; }
body { background: var(--white); color: var(--fg); }

/* ── SCROLLBAR ── */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }

/* ── NOISE TEXTURE ── */
.noise::after {
  content:'';
  position:absolute; inset:0; pointer-events:none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
  opacity: 0.5;
}

@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
@keyframes slideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn  { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
@keyframes popIn   { from{opacity:0;transform:scale(0.92)} to{opacity:1;transform:scale(1)} }
@keyframes shake   { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)} }
@keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:0.55} }
@keyframes dotPulse { 0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,0.5)} 70%{box-shadow:0 0 0 5px rgba(34,197,94,0)} }
@keyframes spin    { to{transform:rotate(360deg)} }

/* ── LAYOUT ── */
.shell { display:flex; height:100vh; overflow:hidden; background:var(--white); }

/* ── SIDEBAR ── */
.sidebar {
  width: var(--sidebar-w);
  min-width: var(--sidebar-w);
  background: linear-gradient(170deg, var(--navy) 0%, var(--navy2) 60%, var(--navy3) 100%);
  display: flex; flex-direction: column;
  position: relative; overflow: hidden;
  transition: width 0.3s cubic-bezier(.4,0,.2,1), min-width 0.3s;
  z-index: 20;
}

.sidebar.collapsed { width: 64px; min-width: 64px; }

.sidebar-glow {
  position:absolute; top:-80px; left:-80px;
  width:240px; height:240px; border-radius:50%;
  background: radial-gradient(circle, rgba(212,160,23,0.12) 0%, transparent 70%);
  pointer-events:none;
}

.sidebar-logo {
  padding: 22px 18px 18px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  display:flex; align-items:center; gap:10px;
  overflow:hidden; white-space:nowrap;
}

.logo-mark {
  width:36px; height:36px; min-width:36px; border-radius:10px;
  background: linear-gradient(135deg, var(--gold), var(--gold2));
  display:flex; align-items:center; justify-content:center;
  font-family:'Playfair Display',serif; font-size:17px; font-weight:900;
  color:var(--navy); letter-spacing:-1px; flex-shrink:0;
  box-shadow: 0 4px 16px rgba(212,160,23,0.4);
}

.logo-text { overflow:hidden; }
.logo-name { font-family:'Playfair Display',serif; font-size:12.5px; font-weight:800; color:#fff; letter-spacing:-0.2px; line-height:1.3; }
.logo-sub  { font-size:9px; letter-spacing:2px; text-transform:uppercase; color:rgba(255,255,255,0.3); margin-top:1px; }

.sidebar-section { padding: 18px 10px 6px; }
.section-label {
  font-size:8.5px; letter-spacing:2px; text-transform:uppercase;
  color:rgba(255,255,255,0.25); padding:0 8px; margin-bottom:6px;
  white-space:nowrap; overflow:hidden;
}

.nav-item {
  display:flex; align-items:center; gap:10px;
  padding:9px 10px; border-radius:9px; cursor:pointer;
  color:rgba(255,255,255,0.52); font-size:12.5px; font-weight:500;
  transition:all 0.18s; border:none; background:none;
  width:100%; text-align:left; font-family:'DM Sans',sans-serif;
  white-space:nowrap; overflow:hidden; margin-bottom:1px;
  position:relative;
}

.nav-item:hover { background:rgba(255,255,255,0.07); color:rgba(255,255,255,0.88); }

.nav-item.active {
  background: rgba(212,160,23,0.12);
  color: #fff;
  box-shadow: inset 2px 0 0 var(--gold), 0 0 20px rgba(212,160,23,0.08);
}
.nav-item.active .nav-icon { color: var(--gold); }

.nav-icon { font-size:15px; min-width:20px; text-align:center; }

.sidebar-sub-section { padding:0 18px 18px; margin-top:auto; }

.sub-label { font-size:8.5px; letter-spacing:2px; text-transform:uppercase; color:rgba(255,255,255,0.25); margin-bottom:8px; }

.sub-bar-track { background:rgba(255,255,255,0.08); border-radius:100px; height:4px; }
.sub-bar-fill  { height:4px; border-radius:100px; background:linear-gradient(90deg,var(--gold),var(--gold2)); transition:width 1s ease; }

.sidebar-user {
  padding:14px 12px;
  border-top:1px solid rgba(255,255,255,0.06);
  display:flex; align-items:center; gap:10px;
  overflow:hidden;
}
.user-avatar {
  width:34px; height:34px; min-width:34px; border-radius:50%;
  background: linear-gradient(135deg, var(--blue), var(--teal));
  display:flex; align-items:center; justify-content:center;
  font-size:12px; font-weight:800; color:#fff;
  position:relative; flex-shrink:0;
}
.online-dot {
  width:9px; height:9px; border-radius:50%; background:#22c55e;
  border:2px solid var(--navy);
  position:absolute; bottom:0; right:0;
  animation: dotPulse 2s infinite;
}
.user-name  { font-size:12.5px; color:#fff; font-weight:700; white-space:nowrap; }
.user-level { font-size:10.5px; color:rgba(255,255,255,0.38); margin-top:1px; white-space:nowrap; }

.collapse-btn {
  position:absolute; top:50%; right:-12px; transform:translateY(-50%);
  width:24px; height:24px; border-radius:50%; background:var(--white);
  border:1.5px solid var(--border); cursor:pointer;
  display:flex; align-items:center; justify-content:center;
  font-size:11px; box-shadow:0 2px 8px rgba(0,0,0,0.1);
  transition:all 0.2s; z-index:30;
  color:var(--muted);
}
.collapse-btn:hover { background:var(--gold); color:#fff; border-color:var(--gold); }

/* ── MAIN ── */
.main { flex:1; display:flex; flex-direction:column; overflow:hidden; }

.topbar {
  background:rgba(248,250,253,0.92); backdrop-filter:blur(12px);
  padding:0 28px; height:60px; border-bottom:1px solid var(--border);
  display:flex; align-items:center; justify-content:space-between;
  position:sticky; top:0; z-index:10;
}
.topbar-title { font-family:'Playfair Display',serif; font-size:19px; font-weight:800; color:var(--navy); }
.topbar-right { display:flex; align-items:center; gap:10px; }

.plan-badge {
  background:linear-gradient(135deg,var(--gold),var(--gold2));
  color:var(--navy); font-size:10px; font-weight:800;
  padding:4px 10px; border-radius:100px; letter-spacing:0.5px;
  box-shadow:0 2px 10px rgba(212,160,23,0.35);
}

.icon-btn {
  width:36px; height:36px; border-radius:9px;
  background:var(--white); border:1.5px solid var(--border);
  display:flex; align-items:center; justify-content:center;
  cursor:pointer; font-size:15px; transition:all 0.15s; position:relative;
}
.icon-btn:hover { border-color:var(--gold); background:#fff9eb; }

.notif-dot {
  width:7px; height:7px; border-radius:50%; background:var(--danger);
  border:1.5px solid var(--white);
  position:absolute; top:5px; right:5px;
}

.content { flex:1; overflow-y:auto; }

/* ── PAGE ── */
.page { padding:28px; animation: fadeIn 0.28s ease; }

/* ── CARDS ── */
.card {
  background:var(--card-bg); border-radius:14px;
  border:1px solid var(--border);
  box-shadow:0 1px 4px rgba(0,0,0,0.04);
  overflow:hidden;
}
.card:hover { box-shadow:0 4px 20px rgba(0,0,0,0.07); }

.card-head {
  padding:15px 20px; border-bottom:1px solid #f1f5f9;
  display:flex; align-items:center; justify-content:space-between;
}
.card-title { font-size:13.5px; font-weight:700; color:var(--navy); }
.card-body  { padding:20px; }

/* ── STAT CARDS ── */
.stats-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:22px; }

.stat-card {
  background:var(--card-bg); border-radius:14px;
  border:1px solid var(--border);
  padding:20px; position:relative; overflow:hidden;
  transition:transform 0.2s, box-shadow 0.2s;
}
.stat-card:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(0,0,0,0.09); }

.stat-card::before {
  content:''; position:absolute; top:0; left:0; right:0; height:3px;
}
.stat-card.s0::before { background:linear-gradient(90deg,var(--blue),var(--teal)); }
.stat-card.s1::before { background:linear-gradient(90deg,var(--gold),var(--gold2)); }
.stat-card.s2::before { background:linear-gradient(90deg,var(--success),#4ade80); }
.stat-card.s3::before { background:linear-gradient(90deg,var(--teal),#22d3ee); }

.stat-icon-wrap {
  width:40px; height:40px; border-radius:10px;
  display:flex; align-items:center; justify-content:center;
  font-size:18px; margin-bottom:14px;
}
.si0 { background:linear-gradient(135deg,#dbeafe,#eff6ff); }
.si1 { background:linear-gradient(135deg,#fef3c7,#fffbeb); }
.si2 { background:linear-gradient(135deg,#dcfce7,#f0fdf4); }
.si3 { background:linear-gradient(135deg,#cffafe,#ecfeff); }

.stat-val   { font-family:'Playfair Display',serif; font-size:30px; font-weight:800; color:var(--navy); line-height:1; }
.stat-label { font-size:11.5px; color:var(--muted); margin-top:5px; font-weight:500; }

/* ── PROGRESS ── */
.prog-track { background:#e8eef5; border-radius:100px; height:5px; overflow:hidden; margin-top:5px; }
.prog-fill  { height:100%; border-radius:100px; transition:width 1.2s cubic-bezier(.4,0,.2,1); }

/* ── GRIDS ── */
.g2 { display:grid; grid-template-columns:1fr 1fr; gap:18px; margin-bottom:18px; }
.g3 { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }

/* ── ACTIVITY FEED ── */
.feed-item {
  display:flex; gap:12px; padding:11px 0;
  border-bottom:1px solid #f1f5f9;
}
.feed-item:last-child { border-bottom:none; }
.feed-dot {
  width:8px; height:8px; min-width:8px; border-radius:50%;
  margin-top:5px;
}
.feed-text  { font-size:12.5px; color:var(--fg); line-height:1.5; }
.feed-time  { font-size:11px; color:var(--muted); margin-top:2px; }

/* ── TIP BANNER ── */
.tip-banner {
  border-radius:12px; padding:16px 20px;
  background:linear-gradient(135deg,#0d1e33,#1A4A8A);
  color:#fff; position:relative; overflow:hidden;
  margin-bottom:18px;
}
.tip-banner::before {
  content:''; position:absolute; right:-40px; top:-40px;
  width:140px; height:140px; border-radius:50%;
  background:rgba(212,160,23,0.12);
}
.tip-label { font-size:9.5px; letter-spacing:2px; text-transform:uppercase; color:var(--gold); font-weight:700; margin-bottom:5px; }
.tip-text  { font-size:13px; line-height:1.6; color:rgba(255,255,255,0.88); }

/* ── QUICK MODULES ── */
.mod-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; }
.mod-card {
  padding:16px 12px; border-radius:11px; cursor:pointer;
  border:1.5px solid transparent; transition:all 0.18s;
  display:flex; flex-direction:column; align-items:center; gap:8px;
  text-align:center;
}
.mod-card:hover { border-color:var(--gold); transform:translateY(-2px); box-shadow:0 6px 20px rgba(212,160,23,0.15); }
.mod-icon  { font-size:24px; }
.mod-label { font-size:11px; font-weight:700; color:var(--navy); }
.mc0 { background:linear-gradient(135deg,#eff6ff,#dbeafe); }
.mc1 { background:linear-gradient(135deg,#fffbeb,#fef3c7); }
.mc2 { background:linear-gradient(135deg,#ecfeff,#cffafe); }
.mc3 { background:linear-gradient(135deg,#f0fdf4,#dcfce7); }

/* ── SUBJECT ROWS ── */
.subj-row { display:flex; align-items:center; gap:10px; margin-bottom:14px; }
.subj-name { font-size:12px; font-weight:600; color:var(--navy); min-width:130px; }
.subj-pct  { font-size:12px; font-weight:800; color:var(--blue); min-width:38px; text-align:right; }

/* ── FILTERS ── */
.filter-row { display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap; align-items:center; }
.filt {
  padding:7px 13px; border:1.5px solid var(--border);
  border-radius:8px; font-size:12px; font-family:'DM Sans',sans-serif;
  color:var(--fg); background:#fff; cursor:pointer; outline:none;
  transition:border-color 0.15s;
}
.filt:focus { border-color:var(--blue); }

/* ── MCQ ── */
.q-card { background:#fff; border-radius:14px; border:1px solid var(--border); margin-bottom:18px; overflow:hidden; }

.q-head {
  background:linear-gradient(135deg,var(--navy),#1d3f6e);
  padding:16px 20px; color:#fff;
}
.q-meta   { font-size:10px; color:rgba(255,255,255,0.5); margin-bottom:4px; letter-spacing:0.5px; text-transform:uppercase; }
.q-title  { font-size:15px; font-weight:700; font-family:'Playfair Display',serif; }
.q-tags   { display:flex; gap:6px; margin-top:8px; flex-wrap:wrap; align-items:center; }
.q-tag    { background:rgba(255,255,255,0.12); padding:3px 9px; border-radius:100px; font-size:10px; font-weight:600; }
.q-tag.gold { background:rgba(212,160,23,0.35); color:var(--gold2); }

.diff-dot {
  width:9px; height:9px; border-radius:50%;
  display:inline-block; margin-right:4px;
}

.q-body { padding:20px; }

.scenario-box {
  font-size:13px; line-height:1.75; color:#374151;
  background:#f8fafc; padding:16px; border-radius:10px;
  border-left:3px solid var(--blue); margin-bottom:16px;
  font-style:italic;
}

.timer-row { display:flex; align-items:center; gap:8px; margin-bottom:14px; }
.timer-badge {
  display:flex; align-items:center; gap:5px;
  background:#fef3c7; border:1px solid #fcd34d;
  padding:4px 10px; border-radius:100px; font-size:11px;
  font-weight:700; color:#92400e;
}
.timer-warn { color:var(--danger); animation:pulse 1s infinite; }

.streak { display:flex; align-items:center; gap:5px; margin-left:auto; font-size:12px; font-weight:700; color:var(--warn); }

.opt-btn {
  display:flex; align-items:flex-start; gap:10px;
  padding:11px 14px; border:1.5px solid #e5e9ef;
  border-radius:9px; margin-bottom:7px; cursor:pointer;
  transition:all 0.16s; background:#fff; width:100%;
  text-align:left; font-family:'DM Sans',sans-serif;
  font-size:12.5px; color:#374151;
}
.opt-btn:hover { border-color:var(--blue); background:#eff6ff; }
.opt-btn.selected { border-color:var(--blue); background:#eff6ff; }
.opt-btn.correct  { border-color:var(--success); background:#f0fdf4; animation:popIn 0.3s ease; }
.opt-btn.incorrect{ border-color:var(--danger);  background:#fef2f2; animation:shake 0.4s ease; }

.opt-letter {
  width:24px; height:24px; min-width:24px;
  border-radius:50%; background:#e8eef5;
  display:flex; align-items:center; justify-content:center;
  font-size:11px; font-weight:800; color:var(--navy);
  transition:all 0.2s;
}
.opt-letter.c { background:var(--success); color:#fff; }
.opt-letter.w { background:var(--danger);  color:#fff; }

.submit-btn {
  background:linear-gradient(135deg,var(--blue),var(--teal));
  color:#fff; padding:11px 26px; border:none; border-radius:9px;
  font-size:13px; font-weight:700; cursor:pointer;
  font-family:'DM Sans',sans-serif; transition:opacity 0.2s;
  margin-top:10px; box-shadow:0 4px 14px rgba(26,74,138,0.35);
}
.submit-btn:hover { opacity:0.9; }
.submit-btn:disabled { opacity:0.45; cursor:not-allowed; }

.rationale-box {
  background:#f8fafc; border:1px solid #e2e8f0;
  border-radius:11px; padding:18px; margin-top:14px;
  animation:fadeIn 0.3s ease;
}
.rat-label { font-size:9.5px; font-weight:800; text-transform:uppercase; letter-spacing:1.2px; color:var(--muted); margin-bottom:5px; }
.rat-text  { font-size:12.5px; line-height:1.7; color:#374151; }
.guide-pill {
  display:inline-block; background:linear-gradient(135deg,var(--blue),var(--teal));
  color:#fff; padding:4px 12px; border-radius:100px;
  font-size:10.5px; font-weight:700; margin-top:4px;
}

/* ── CASES ── */
.case-card {
  background:#fff; border-radius:14px;
  border:1px solid var(--border); padding:18px 20px;
  margin-bottom:14px; cursor:pointer; transition:all 0.18s;
  display:flex; gap:16px; align-items:flex-start;
}
.case-card:hover { border-color:var(--gold); box-shadow:0 6px 24px rgba(212,160,23,0.14); transform:translateX(4px); }
.case-card.locked { opacity:0.65; cursor:not-allowed; }
.case-icon-wrap {
  width:48px; height:48px; min-width:48px; border-radius:11px;
  background:linear-gradient(135deg,var(--blue),var(--teal));
  display:flex; align-items:center; justify-content:center; font-size:22px;
}
.case-system { font-size:10.5px; color:var(--muted); font-weight:700; text-transform:uppercase; letter-spacing:1px; }
.case-title  { font-size:15px; font-weight:700; color:var(--navy); margin:4px 0; font-family:'Playfair Display',serif; }
.case-meta   { display:flex; gap:8px; margin-top:8px; flex-wrap:wrap; align-items:center; }

.soapo-tabs { display:flex; gap:4px; flex-wrap:wrap; margin-bottom:16px; }
.tab-btn {
  padding:7px 14px; border:none; border-radius:7px;
  font-size:11.5px; font-weight:700; cursor:pointer;
  font-family:'DM Sans',sans-serif; transition:all 0.18s;
  background:#e8eef5; color:var(--muted);
}
.tab-btn:hover { background:#d1dce8; color:var(--navy); }
.tab-btn.active { background:var(--blue); color:#fff; box-shadow:0 3px 10px rgba(26,74,138,0.3); }

.soapo-content {
  background:#f8fafc; border-radius:10px; padding:18px;
  font-size:13px; line-height:1.78; color:#374151;
  border-left:3px solid var(--blue); min-height:120px;
  animation:fadeIn 0.2s ease;
}

.locked-case-overlay {
  display:flex; flex-direction:column; align-items:center;
  justify-content:center; gap:12px; padding:48px;
  text-align:center;
}

/* ── SOAPO BUILDER ── */
.field-wrap { margin-bottom:16px; }
.field-label-row { display:flex; align-items:center; gap:8px; margin-bottom:5px; }
.field-lbl {
  font-size:10.5px; font-weight:800; text-transform:uppercase;
  letter-spacing:1.2px; color:var(--blue);
}
.field-badge {
  background:var(--blue); color:#fff; font-size:9px;
  padding:2px 7px; border-radius:100px; font-weight:800;
}
.wc { font-size:10px; color:var(--muted); margin-left:auto; }

.field-ta {
  width:100%; min-height:90px; padding:11px 14px;
  border:1.5px solid var(--border); border-radius:9px;
  font-size:13px; font-family:'DM Sans',sans-serif;
  color:var(--fg); resize:vertical; outline:none;
  transition:border-color 0.15s; line-height:1.65;
}
.field-ta:focus { border-color:var(--blue); box-shadow:0 0 0 3px rgba(26,74,138,0.08); }

.suggest-box {
  background:linear-gradient(135deg,#f0f7ff,#e8f4ff);
  border:1px solid #bfdbfe; border-radius:8px;
  padding:9px 12px; font-size:11.5px; color:#1e40af;
  margin-top:6px; line-height:1.5;
}
.suggest-icon { margin-right:5px; }

.completeness-bar {
  background:#e8eef5; border-radius:100px; height:6px;
  overflow:hidden; margin-bottom:16px;
}
.completeness-fill {
  height:100%; border-radius:100px;
  background:linear-gradient(90deg,var(--blue),var(--teal));
  transition:width 0.4s ease;
}
.complete-label { font-size:11px; color:var(--muted); margin-bottom:5px; font-weight:600; }

.autosave { font-size:10.5px; color:var(--success); display:flex; align-items:center; gap:4px; }
.autosave.saving { color:var(--warn); }

/* ── DRUG CHECKER ── */
.drug-inp {
  width:100%; padding:11px 14px;
  border:1.5px solid var(--border); border-radius:9px;
  font-size:13.5px; font-family:'DM Sans',sans-serif;
  outline:none; margin-bottom:11px; transition:border-color 0.15s;
}
.drug-inp:focus { border-color:var(--blue); }

.sev-bar {
  padding:11px 16px; color:#fff; font-size:12.5px; font-weight:700;
  display:flex; align-items:center; gap:8px;
}
.sev-bar.major    { background:linear-gradient(135deg,#7f1d1d,var(--danger)); }
.sev-bar.moderate { background:linear-gradient(135deg,#78350f,#d97706); }
.sev-bar.minor    { background:linear-gradient(135deg,#14532d,var(--success)); }

/* ── MATERIALS ── */
.mat-item {
  display:flex; align-items:center; gap:12px;
  padding:13px 16px; border:1.5px solid var(--border);
  border-radius:10px; background:#fff; margin-bottom:9px;
  transition:all 0.18s;
}
.mat-item:hover { border-color:var(--gold); box-shadow:0 4px 14px rgba(212,160,23,0.12); }
.mat-icon-wrap {
  width:40px; height:40px; border-radius:9px;
  background:linear-gradient(135deg,#fef3c7,#fde68a);
  display:flex; align-items:center; justify-content:center; font-size:18px;
}
.mat-name { font-size:13.5px; font-weight:700; color:var(--navy); }
.mat-sub  { font-size:11px; color:var(--muted); margin-top:2px; }
.dl-btn {
  margin-left:auto; padding:6px 14px;
  background:#eff6ff; border:1.5px solid #bfdbfe;
  border-radius:7px; font-size:11.5px; font-weight:700;
  color:var(--blue); cursor:pointer; font-family:'DM Sans',sans-serif;
  transition:all 0.18s;
}
.dl-btn:hover { background:var(--blue); color:#fff; border-color:var(--blue); }

/* ── BOOKING ── */
.form-grp  { margin-bottom:14px; }
.form-lbl  { font-size:12px; font-weight:700; color:var(--navy); margin-bottom:5px; display:block; }
.form-sel, .form-inp {
  width:100%; padding:10px 13px;
  border:1.5px solid var(--border); border-radius:9px;
  font-size:13px; font-family:'DM Sans',sans-serif;
  outline:none; background:#fff; transition:border-color 0.15s;
}
.form-sel:focus, .form-inp:focus { border-color:var(--blue); }

.wa-btn {
  display:flex; align-items:center; justify-content:center; gap:8px;
  padding:13px 24px; background:#25D366; color:#fff;
  border:none; border-radius:9px; font-size:14px; font-weight:800;
  cursor:pointer; font-family:'DM Sans',sans-serif;
  transition:opacity 0.18s; width:100%; margin-top:6px;
  box-shadow:0 4px 14px rgba(37,211,102,0.35);
}
.wa-btn:hover { opacity:0.9; }

/* ── ADMIN ── */
.admin-stat {
  display:flex; align-items:center; gap:12px;
  padding:15px; background:#fff; border-radius:12px;
  border:1.5px solid var(--border);
  transition:box-shadow 0.18s;
}
.admin-stat:hover { box-shadow:0 4px 16px rgba(0,0,0,0.07); }
.admin-stat-val { font-size:24px; font-weight:800; color:var(--navy); font-family:'Playfair Display',serif; }
.admin-stat-lbl { font-size:11px; color:var(--muted); margin-top:1px; }

.review-item {
  padding:15px; background:#fff; border:1.5px solid var(--border);
  border-radius:11px; margin-bottom:10px; transition:border-color 0.18s;
}
.review-item:hover { border-color:#d1d9e6; }
.rev-head { display:flex; justify-content:space-between; margin-bottom:8px; }
.rev-student { font-weight:700; color:var(--navy); font-size:13.5px; }
.rev-case    { font-size:11.5px; color:var(--muted); }
.rev-actions { display:flex; gap:7px; margin-top:10px; }
.btn-a { padding:6px 14px; background:var(--success); color:#fff; border:none; border-radius:7px; font-size:11.5px; font-weight:700; cursor:pointer; font-family:'DM Sans',sans-serif; }
.btn-r { padding:6px 14px; background:var(--danger);  color:#fff; border:none; border-radius:7px; font-size:11.5px; font-weight:700; cursor:pointer; font-family:'DM Sans',sans-serif; }
.btn-c { padding:6px 14px; background:#e8eef5; color:var(--navy); border:none; border-radius:7px; font-size:11.5px; font-weight:700; cursor:pointer; font-family:'DM Sans',sans-serif; }

/* ── FLOATING ACTION BTN ── */
.fab {
  position:fixed; bottom:32px; right:32px;
  width:52px; height:52px; border-radius:50%;
  background:linear-gradient(135deg,var(--gold),var(--gold2));
  border:none; cursor:pointer; font-size:22px;
  display:flex; align-items:center; justify-content:center;
  box-shadow:0 6px 24px rgba(212,160,23,0.5);
  transition:all 0.2s; z-index:100;
}
.fab:hover { transform:scale(1.1) rotate(45deg); box-shadow:0 8px 28px rgba(212,160,23,0.6); }

.fab-menu {
  position:fixed; bottom:96px; right:32px; z-index:100;
  display:flex; flex-direction:column; gap:8px;
  animation:slideUp 0.2s cubic-bezier(.34,1.56,.64,1);
}
.fab-item {
  display:flex; align-items:center; gap:10px;
  background:#fff; border:1.5px solid var(--border);
  border-radius:10px; padding:9px 14px; cursor:pointer;
  font-size:12px; font-weight:700; color:var(--navy);
  box-shadow:0 4px 16px rgba(0,0,0,0.1); white-space:nowrap;
  transition:all 0.15s;
}
.fab-item:hover { border-color:var(--gold); background:#fffbeb; }

/* ── PILLS ── */
.pill { display:inline-block; padding:3px 9px; border-radius:100px; font-size:10.5px; font-weight:700; }
.pill-b { background:#dbeafe; color:#1e40af; }
.pill-g { background:#dcfce7; color:#15803d; }
.pill-y { background:#fef3c7; color:#92400e; }
.pill-r { background:#fee2e2; color:#b91c1c; }
.pill-p { background:#ede9fe; color:#6d28d9; }

/* ── BACK BTN ── */
.back-btn {
  display:flex; align-items:center; gap:5px;
  background:none; border:none; cursor:pointer;
  font-size:12.5px; color:var(--blue); font-weight:700;
  font-family:'DM Sans',sans-serif; padding:0; margin-bottom:18px;
  transition:gap 0.15s;
}
.back-btn:hover { gap:8px; }

/* ── SECTION HEADER ── */
.s-head { margin-bottom:22px; }
.s-title { font-family:'Playfair Display',serif; font-size:26px; color:var(--navy); font-weight:800; }
.s-sub   { font-size:12.5px; color:var(--muted); margin-top:3px; }

/* ── EMPTY ── */
.empty { text-align:center; padding:48px; color:var(--muted); }
.empty-ico { font-size:48px; margin-bottom:12px; }

/* ── REVENUE SECTION ── */
.rev-section { margin-bottom:20px; }
.rev-total { font-family:'Playfair Display',serif; font-size:32px; font-weight:900; color:var(--navy); }
.rev-sub { font-size:11px; color:var(--muted); margin-top:2px; }
.rev-change { font-size:11.5px; font-weight:700; color:var(--success); }

/* ── ANALYTICS PAGE SPECIFIC ── */
.rings-row { display:flex; gap:20px; flex-wrap:wrap; margin-bottom:4px; }
.ring-wrap { display:flex; flex-direction:column; align-items:center; gap:5px; }
.ring-label { font-size:10px; color:var(--muted); font-weight:600; text-align:center; max-width:60px; }
`;

// ─── PAGES ────────────────────────────────────────────────────────────────────

function DashboardPage({ setPage }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 400); }, []);

  const c0 = useCountUp(loaded ? 124 : 0);
  const c1 = useCountUp(loaded ? 8 : 0);
  const c2 = useCountUp(loaded ? 5 : 0);
  const c3 = loaded ? 76 : 0;

  const subjects = [
    { name: "Clinical Pharmacy", score: 82, color: "linear-gradient(90deg,#1A4A8A,#0E7490)" },
    { name: "Pharmacology", score: 74, color: "linear-gradient(90deg,#0E7490,#22d3ee)" },
    { name: "Microbiology", score: 68, color: "linear-gradient(90deg,#D4A017,#e8b420)" },
    { name: "Pathophysiology", score: 91, color: "linear-gradient(90deg,#16A34A,#4ade80)" },
    { name: "Pharmaceutics", score: 55, color: "linear-gradient(90deg,#dc2626,#f87171)" },
  ];

  const activity = [
    { dot: "#16A34A", text: "Submitted SOAPO for Diabetic Foot Infection case", time: "2h ago" },
    { dot: "#1A4A8A", text: "Completed 12 MCQs in Pharmacology — scored 83%", time: "5h ago" },
    { dot: "#D4A017", text: "Booked session with Dr. (Pharm) Israel Tetteh: Antimicrobials", time: "Yesterday" },
    { dot: "#0E7490", text: "Downloaded ADA Diabetes Standards 2024 guideline", time: "Yesterday" },
    { dot: "#dc2626", text: "Missed review: Heart Failure Exacerbation SOAPO", time: "2 days ago" },
  ];

  if (!loaded) return <PageSkeleton />;

  return (
    <div className="page">
      <div className="s-head">
        <div className="s-title">Welcome back, Ama 👋</div>
        <div className="s-sub">Here's your academic snapshot — keep pushing forward.</div>
      </div>

      <div style={{ background: "linear-gradient(135deg,#07111f,#0d1e33)", borderRadius: 14, padding: "16px 22px", marginBottom: 18, display: "flex", alignItems: "center", gap: 16, border: "1px solid rgba(212,160,23,0.25)", boxShadow: "0 4px 24px rgba(0,0,0,0.18)" }}>
        <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg,#D4A017,#e8b420)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 900, color: "#07111f", flexShrink: 0, boxShadow: "0 4px 16px rgba(212,160,23,0.4)" }}>IT</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 3 }}>Platform Founder & Lead Clinical Tutor</div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 800, color: "#fff", lineHeight: 1.2 }}>Dr. (Pharm) Israel Awuely Tetteh</div>
          <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.5)", marginTop: 3 }}>Rx Questioning Beckoning · Pharm.D Academic Platform</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end" }}>
          <span style={{ background: "rgba(212,160,23,0.2)", border: "1px solid rgba(212,160,23,0.4)", color: "#D4A017", padding: "3px 10px", borderRadius: 100, fontSize: 10, fontWeight: 800, letterSpacing: 0.5 }}>● ONLINE</span>
          <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.35)" }}>Available for sessions</span>
        </div>
      </div>

      <div className="tip-banner">
        <div className="tip-label">🔬 Clinical & Academic Tip of the Day</div>
        <div className="tip-text">
          <strong>100L:</strong> The Km value in enzyme kinetics equals the substrate concentration at 50% Vmax — a low Km means high enzyme-substrate affinity. Master this now; it's the foundation of drug receptor theory in 200L Pharmacology. &nbsp;|&nbsp;
          <strong>400L+:</strong> In HFrEF, always titrate beta-blockers to the maximum tolerated dose. Mortality benefit correlates with dose uptitration, not just symptom control (ACC/AHA 2022).
        </div>
      </div>

      <div className="stats-grid">
        {[
          { icon: "📝", val: c0, suffix: "", label: "MCQs Attempted", cls: "s0", icls: "si0" },
          { icon: "🧪", val: c1, suffix: "", label: "Cases Completed", cls: "s1", icls: "si1" },
          { icon: "📋", val: c2, suffix: "", label: "SOAPOs Submitted", cls: "s2", icls: "si2" },
          { icon: "📈", val: c3, suffix: "%", label: "Avg Performance", cls: "s3", icls: "si3" },
        ].map((s, i) => (
          <div key={i} className={`stat-card ${s.cls}`}>
            <div className={`stat-icon-wrap ${s.icls}`}>{s.icon}</div>
            <div className="stat-val">{s.val}{s.suffix}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="g2">
        <div className="card">
          <div className="card-head">
            <span className="card-title">📊 Subject Performance</span>
            <span className="pill pill-b">This Month</span>
          </div>
          <div className="card-body">
            {subjects.map((s, i) => (
              <div key={i} className="subj-row">
                <span className="subj-name">{s.name}</span>
                <div style={{ flex: 1 }}>
                  <div className="prog-track">
                    <div className="prog-fill" style={{ width: `${s.score}%`, background: s.color }} />
                  </div>
                </div>
                <span className="subj-pct">{s.score}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <span className="card-title">⚡ Quick Access</span>
          </div>
          <div className="card-body">
            <div className="mod-grid">
              {[
                { icon: "📝", label: "Question Bank", page: "mcq", cls: "mc0" },
                { icon: "🧪", label: "Clinical Cases", page: "cases", cls: "mc1" },
                { icon: "📋", label: "SOAPO Builder", page: "soapo", cls: "mc2" },
                { icon: "💊", label: "Drug Checker", page: "drugs", cls: "mc3" },
                { icon: "📚", label: "Study Materials", page: "materials", cls: "mc0" },
                { icon: "📅", label: "Book Session", page: "booking", cls: "mc1" },
              ].map((m, i) => (
                <div key={i} className={`mod-card ${m.cls}`} onClick={() => setPage(m.page)}>
                  <div className="mod-icon">{m.icon}</div>
                  <div className="mod-label">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="g2">
        <div className="card">
          <div className="card-head">
            <span className="card-title">📋 Recent Activity</span>
          </div>
          <div className="card-body">
            {activity.map((a, i) => (
              <div key={i} className="feed-item">
                <div className="feed-dot" style={{ background: a.dot }} />
                <div>
                  <div className="feed-text">{a.text}</div>
                  <div className="feed-time">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <span className="card-title">📅 Upcoming Sessions</span>
            <span className="pill pill-g">2 Confirmed</span>
          </div>
          <div className="card-body">
            {[
              { topic: "Antimicrobial Pharmacotherapy", tutor: "Dr. (Pharm) Israel Tetteh", date: "Feb 22", time: "3:00 PM" },
              { topic: "SOAPO Review — Heart Failure", tutor: "Dr. (Pharm) Israel Tetteh", date: "Feb 25", time: "10:00 AM" },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: i === 0 ? "1px solid #f1f5f9" : "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg,#eff6ff,#dbeafe)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📅</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)" }}>{s.topic}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>with {s.tutor} · {s.date} at {s.time}</div>
                </div>
                <span className="pill pill-g">Confirmed</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MCQPage({ toast }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [streak, setStreak] = useState(4);
  const [timers, setTimers] = useState({});
  const [level, setLevel] = useState("All");
  const [subj, setSubj] = useState("All");

  useEffect(() => {
    const ids = mcqData.map(q => q.id);
    setTimers(Object.fromEntries(ids.map(id => [id, mcqData.find(q => q.id === id).time])));
    const interval = setInterval(() => {
      setTimers(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(k => { if (next[k] > 0 && !submitted[k]) next[k]--; });
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const filtered = mcqData.filter(q =>
    (level === "All" || q.level === level) && (subj === "All" || q.subject === subj)
  );

  const handleSubmit = (q) => {
    if (!answers[q.id]) return;
    setSubmitted(s => ({ ...s, [q.id]: true }));
    const correct = answers[q.id].charAt(0) === q.correct;
    if (correct) { setStreak(s => s + 1); toast("✓ Correct! Great clinical reasoning.", "success"); }
    else { setStreak(0); toast("Incorrect — review the rationale carefully.", "error"); }
  };

  const diffColor = (d) => d === "easy" ? "#16A34A" : d === "medium" ? "#d97706" : "#dc2626";

  const getStatus = (q, opt) => {
    if (!submitted[q.id]) return answers[q.id] === opt ? "selected" : "";
    const letter = opt.charAt(0);
    if (letter === q.correct) return "correct";
    if (answers[q.id]?.charAt(0) === letter) return "incorrect";
    return "";
  };

  return (
    <div className="page">
      <div className="s-head">
        <div className="s-title">📝 Question Bank</div>
        <div className="s-sub">{mcqData.length} clinical MCQs with full pharmacotherapy rationales</div>
      </div>
      <div className="filter-row">
        <select className="filt" value={level} onChange={e => setLevel(e.target.value)}>
          <option>All</option><option>100L</option><option>200L</option><option>300L</option><option>400L</option><option>500L</option><option>600L</option>
        </select>
        <select className="filt" value={subj} onChange={e => setSubj(e.target.value)}>
          <option>All</option><option>Clinical Pharmacy</option><option>Pharmacology</option><option>Microbiology</option>
        </select>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 700, color: "#d97706" }}>
          🔥 Streak: <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, color: "#d97706" }}>{streak}</span>
        </div>
      </div>

      {filtered.map((q, qi) => (
        <div key={q.id} className="q-card">
          <div className="q-head">
            <div className="q-meta">Question {qi + 1} of {filtered.length}</div>
            <div className="q-title">{q.topic}</div>
            <div className="q-tags">
              <span className="q-tag">{q.level}</span>
              <span className="q-tag">{q.subject}</span>
              <span className="q-tag" style={{ display: "flex", alignItems: "center" }}>
                <span className="diff-dot" style={{ background: diffColor(q.difficulty) }} />
                {q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1)}
              </span>
              {submitted[q.id] && (
                <span className="q-tag gold">{answers[q.id]?.charAt(0) === q.correct ? "✓ Correct" : "✗ Incorrect"}</span>
              )}
            </div>
          </div>
          <div className="q-body">
            <div className="timer-row">
              <div className={`timer-badge ${timers[q.id] < 20 ? "timer-warn" : ""}`}>
                ⏱ {fmt(timers[q.id] || 0)}
              </div>
            </div>
            <div className="scenario-box">{q.scenario}</div>
            {q.options.map((opt, oi) => {
              const st = getStatus(q, opt);
              return (
                <button key={oi} className={`opt-btn ${st}`}
                  onClick={() => { if (!submitted[q.id]) setAnswers(a => ({ ...a, [q.id]: opt })); }}>
                  <div className={`opt-letter ${st === "correct" ? "c" : st === "incorrect" ? "w" : ""}`}>
                    {opt.charAt(0)}
                  </div>
                  <span>{opt.substring(3)}</span>
                </button>
              );
            })}
            {!submitted[q.id] && (
              <button className="submit-btn" onClick={() => handleSubmit(q)} disabled={!answers[q.id]}>
                Submit Answer
              </button>
            )}
            {submitted[q.id] && (
              <div className="rationale-box">
                {[
                  ["📖 Rationale", q.rationale],
                  ["⚗️ Mechanism of Action", q.moa],
                  ["⚠️ Drug Interaction Alert", q.interaction],
                ].map(([label, text], i) => (
                  <div key={i} style={{ marginBottom: 12 }}>
                    <div className="rat-label">{label}</div>
                    <div className="rat-text">{text}</div>
                  </div>
                ))}
                <div className="rat-label">📘 Guideline Reference</div>
                <span className="guide-pill">{q.guideline}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function CasesPage({ toast }) {
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState("subjective");
  const tabs = ["subjective", "objective", "assessment", "plan", "outcome", "monitoring"];

  const diffBadge = (d) => {
    const map = { complex: "pill-r", advanced: "pill-p", moderate: "pill-y" };
    return map[d] || "pill-b";
  };

  if (sel) {
    const c = sel;
    if (c.locked) return (
      <div className="page">
        <button className="back-btn" onClick={() => setSel(null)}>← Back to Cases</button>
        <div className="card"><div className="locked-case-overlay">
          <div style={{ fontSize: 56 }}>🔒</div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: "var(--navy)", fontWeight: 700 }}>Premium Case</div>
          <div style={{ fontSize: 13.5, color: "var(--muted)", maxWidth: 320, lineHeight: 1.6 }}>This case is available on the Standard or Premium plan. Upgrade to access full SOAPO analysis, tutor review, and clinical insights.</div>
          <button className="submit-btn" style={{ marginTop: 8 }}>Upgrade Plan →</button>
        </div></div>
      </div>
    );

    return (
      <div className="page">
        <button className="back-btn" onClick={() => { setSel(null); setTab("subjective"); }}>← Back to Cases</button>
        <div className="s-head">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <span style={{ fontSize: 28 }}>{c.icon}</span>
            <div>
              <div style={{ fontSize: 10.5, color: "var(--muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{c.system} · {c.level}</div>
              <div className="s-title" style={{ marginTop: 2 }}>{c.title}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className={`pill ${diffBadge(c.difficulty)}`}>{c.difficulty}</span>
            <span className="pill pill-b">⏱ {c.time} min</span>
            <span className="pill pill-g">SOAPO Available</span>
          </div>
        </div>
        <div className="card">
          <div className="card-head"><span className="card-title">📄 SOAPO Case Analysis</span></div>
          <div className="card-body">
            <div className="soapo-tabs">
              {tabs.map(t => (
                <button key={t} className={`tab-btn ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
            <div className="soapo-content">{c[tab] || "Content not available."}</div>
            <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
              <button className="submit-btn" onClick={() => toast("SOAPO submitted for review!", "success")}>📤 Submit My SOAPO</button>
              <button className="submit-btn" style={{ background: "var(--gray, #6b7280)" }}>📄 Export PDF</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="s-head">
        <div className="s-title">🧪 Clinical Case Vault</div>
        <div className="s-sub">{casesData.length} detailed cases — SOAPO framework with tutor review</div>
      </div>
      {casesData.map(c => (
        <div key={c.id} className={`case-card ${c.locked ? "locked" : ""}`} onClick={() => setSel(c)}>
          <div className="case-icon-wrap">{c.icon}</div>
          <div style={{ flex: 1 }}>
            <div className="case-system">{c.system}</div>
            <div className="case-title">{c.title}</div>
            <div className="case-meta">
              <span className="pill pill-b">{c.level}</span>
              <span className={`pill ${diffBadge(c.difficulty)}`}>{c.difficulty}</span>
              <span className="pill pill-y">⏱ {c.time} min</span>
              {c.locked ? <span className="pill pill-r">🔒 Premium</span> : <span className="pill pill-g">✓ Full SOAPO</span>}
            </div>
          </div>
          <div style={{ fontSize: 18, color: "var(--gold)" }}>→</div>
        </div>
      ))}
    </div>
  );
}

function SOAPOPage({ toast }) {
  const fields = [
    { key: "subjective", badge: "S", label: "Subjective", placeholder: "Patient history, chief complaint, HPC, medications, allergies, social history...", suggest: "💡 Include HPI using SOCRATES: Site, Onset, Character, Radiation, Associations, Time, Exacerbating/relieving factors, Severity." },
    { key: "objective", badge: "O", label: "Objective", placeholder: "Vital signs, lab results, imaging, physical exam findings...", suggest: "💡 Report abnormal labs with reference ranges. Flag values requiring urgent attention (e.g. K⁺ < 3.0 mmol/L, eGFR < 30 mL/min)." },
    { key: "assessment", badge: "A", label: "Assessment", placeholder: "Clinical diagnosis, drug-related problems, therapeutic goals...", suggest: "💡 Identify and classify Drug-Related Problems (DRPs): untreated indication, wrong drug, dose too high/low, ADR, non-adherence." },
    { key: "plan", badge: "P", label: "Plan", placeholder: "Pharmacotherapy recommendations, dosing, non-drug interventions...", suggest: "💡 For each drug: state indication, dose, route, frequency, duration, and monitoring. Reference current guidelines (IDSA, ACC/AHA, ADA)." },
    { key: "outcome", badge: "O₂", label: "Outcome & Monitoring", placeholder: "Expected outcomes, monitoring parameters, follow-up plan, patient education...", suggest: "💡 Define therapeutic endpoints: clinical (symptoms), lab (HbA1c < 7%), safety (SCr stable). Set a clear follow-up timeline." },
  ];

  const [vals, setVals] = useState(Object.fromEntries(fields.map(f => [f.key, ""])));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const totalWords = Object.values(vals).join(" ").split(/\s+/).filter(Boolean).length;
  const totalChars = Object.values(vals).join("").length;
  const completeness = Math.min(100, Math.round((fields.filter(f => vals[f.key].trim().length > 30).length / fields.length) * 100));

  const handleChange = (key, val) => {
    setVals(prev => ({ ...prev, [key]: val }));
    setSaving(true); setSaved(false);
    clearTimeout(window.__soaptimer);
    window.__soaptimer = setTimeout(() => { setSaving(false); setSaved(true); }, 1200);
  };

  if (submitted) return (
    <div className="page">
      <div className="card" style={{ maxWidth: 500, margin: "0 auto" }}>
        <div className="card-body" style={{ textAlign: "center", padding: 56 }}>
          <div style={{ fontSize: 64 }}>✅</div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, color: "var(--navy)", marginTop: 16, fontWeight: 800 }}>SOAPO Submitted!</div>
          <div style={{ color: "var(--muted)", fontSize: 13.5, marginTop: 10, lineHeight: 1.65 }}>Your pharmaceutical care plan has been sent to your tutor. Expect feedback within 24-48 hours via WhatsApp.</div>
          <button className="submit-btn" style={{ marginTop: 28 }} onClick={() => { setSubmitted(false); setVals(Object.fromEntries(fields.map(f => [f.key, ""]))); setSaved(false); }}>
            Start New SOAPO
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="s-head" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <div className="s-title">📋 SOAPO Builder</div>
          <div className="s-sub">Build your pharmaceutical care plan — structured clinical reasoning</div>
        </div>
        <div style={{ textAlign: "right" }}>
          {saving && <div className="autosave saving">⏳ Saving...</div>}
          {saved && !saving && <div className="autosave">✓ Auto-saved</div>}
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>{totalWords} words · {totalChars} chars</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-body" style={{ paddingBottom: 14 }}>
          <div className="complete-label">Completeness — {completeness}%</div>
          <div className="completeness-bar">
            <div className="completeness-fill" style={{ width: `${completeness}%` }} />
          </div>
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 5 }}>
            {completeness < 100 ? `Complete ${fields.filter(f => vals[f.key].trim().length <= 30).map(f => f.label).join(", ")} to reach 100%` : "All sections complete — ready to submit!"}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          {fields.map(f => {
            const wc = vals[f.key].split(/\s+/).filter(Boolean).length;
            return (
              <div key={f.key} className="field-wrap">
                <div className="field-label-row">
                  <span className="field-badge">{f.badge}</span>
                  <span className="field-lbl">{f.label}</span>
                  <span className="wc">{wc} words</span>
                </div>
                <textarea className="field-ta" placeholder={f.placeholder}
                  value={vals[f.key]} onChange={e => handleChange(f.key, e.target.value)} />
                {vals[f.key].trim().length < 10 && (
                  <div className="suggest-box"><span className="suggest-icon">🤖</span>{f.suggest}</div>
                )}
              </div>
            );
          })}
          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <button className="submit-btn" onClick={() => { toast("SOAPO submitted for tutor review!", "success"); setSubmitted(true); }}>
              📤 Submit for Tutor Review
            </button>
            <button className="submit-btn" style={{ background: "#64748b" }} onClick={() => toast("Exporting PDF...", "info")}>
              📄 Export PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DrugsPage({ toast }) {
  const [drugs, setDrugs] = useState(["", "", ""]);
  const [result, setResult] = useState(null);

  const mockDB = {
    warfarin: {
      severity: "major",
      pairs: [{
        pair: "Warfarin + Aspirin",
        mechanism: "Additive antiplatelet/anticoagulant effects. Aspirin irreversibly inhibits platelet COX-1, while warfarin inhibits vitamin K-dependent clotting factors (II, VII, IX, X). Dual suppression of haemostasis increases bleeding risk significantly.",
        risk: "Major bleeding risk: gastrointestinal (4-6× increased), intracranial haemorrhage. Risk correlates with aspirin dose.",
        management: "Avoid combination unless benefit clearly outweighs risk (e.g. mechanical heart valve). If required: monitor INR 2-3 weekly, use lowest aspirin dose (75mg), add PPI (omeprazole 20mg OD), educate patient on bleeding signs."
      }]
    },
    metformin: {
      severity: "moderate",
      pairs: [{
        pair: "Metformin + IV Contrast Media",
        mechanism: "IV iodinated contrast can transiently impair renal function, reducing metformin clearance and causing accumulation. Excess metformin inhibits hepatic gluconeogenesis and mitochondrial respiratory chain, leading to lactic acid accumulation.",
        risk: "Risk of lactic acidosis — rare but potentially fatal (mortality 30-50%). Risk is highest in patients with pre-existing renal impairment.",
        management: "Hold metformin 48h before IV contrast administration. Resume only after reassessment of renal function (SCr, eGFR stable). Ensure adequate hydration peri-procedure."
      }]
    },
    furosemide: {
      severity: "moderate",
      pairs: [{
        pair: "Furosemide + Gentamicin",
        mechanism: "Both drugs are independently ototoxic and nephrotoxic. Furosemide reduces endocochlear potential and increases perilymphatic gentamicin levels, potentiating cochlear hair cell destruction.",
        risk: "Increased risk of permanent sensorineural hearing loss and nephrotoxicity. Risk is highest with high-dose furosemide and prolonged gentamicin therapy.",
        management: "Avoid concurrent use where possible. If required: monitor audiometry, renal function every 48h, aim for once-daily gentamicin dosing. Ensure adequate hydration."
      }]
    }
  };

  const check = () => {
    const d = drugs.map(x => x.toLowerCase().trim()).filter(Boolean);
    const match = d.find(drug => mockDB[drug]);
    if (match) { setResult(mockDB[match]); toast("Interaction check complete", "info"); }
    else if (d.length > 0) {
      setResult({ severity: "minor", pairs: [{ pair: d.join(" + "), mechanism: "No clinically significant pharmacokinetic or pharmacodynamic interaction identified in our current database.", risk: "Low risk based on available pharmacological evidence. Monitor as clinically appropriate.", management: "Continue current regimen with standard monitoring. Re-check if patient status changes or new medications are added." }] });
      toast("No major interaction found", "success");
    }
  };

  return (
    <div className="page">
      <div className="s-head">
        <div className="s-title">💊 Drug Interaction Checker</div>
        <div className="s-sub">Enter up to 3 medications — try: warfarin, metformin, furosemide</div>
      </div>
      <div className="card" style={{ marginBottom: 20, maxWidth: 520 }}>
        <div className="card-body">
          {drugs.map((d, i) => (
            <input key={i} className="drug-inp" placeholder={`Drug ${i + 1} (e.g. warfarin, furosemide)`}
              value={d} onChange={e => setDrugs(p => { const n = [...p]; n[i] = e.target.value; return n; })} />
          ))}
          <button className="submit-btn" style={{ width: "100%" }} onClick={check}>Check Interactions</button>
        </div>
      </div>
      {result && result.pairs.map((p, i) => (
        <div key={i} className="card" style={{ marginBottom: 14, animation: "popIn 0.3s ease" }}>
          <div className={`sev-bar ${result.severity}`}>
            {result.severity === "major" ? "🔴" : result.severity === "moderate" ? "🟡" : "🟢"}
            &nbsp;{result.severity.toUpperCase()} INTERACTION — {p.pair}
          </div>
          <div style={{ padding: "16px 20px" }}>
            {[["🔬 Mechanism", p.mechanism], ["⚠️ Clinical Risk", p.risk], ["✅ Management Strategy", p.management]].map(([lbl, txt], j) => (
              <div key={j} style={{ marginBottom: 12 }}>
                <div className="rat-label">{lbl}</div>
                <div className="rat-text">{txt}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MaterialsPage({ toast }) {
  const mats = [
    { id: 9,  title: "Cell Biology & Organelle Functions", subject: "Basic Sciences — 100L", size: "1.2 MB", icon: "🔬" },
    { id: 10, title: "Enzyme Kinetics & Michaelis-Menten", subject: "Biochemistry — 100L", size: "0.8 MB", icon: "⚗️" },
    { id: 11, title: "Cardiovascular Anatomy & Physiology", subject: "Anatomy & Physiology — 100L", size: "2.0 MB", icon: "❤️" },
    { id: 12, title: "Routes of Drug Administration Guide", subject: "Pharmaceutical Sciences — 100L", size: "1.1 MB", icon: "💉" },
    { id: 13, title: "Introduction to Pharmacokinetics (ADME)", subject: "Pharmacokinetics — 100L", size: "1.6 MB", icon: "📐" },
    { id: 1, title: "Antimicrobial Spectrum Chart 2024", subject: "Microbiology", size: "2.4 MB", icon: "🦠" },
    { id: 2, title: "Heart Failure GDMT Algorithm", subject: "Clinical Pharmacy", size: "1.8 MB", icon: "❤️" },
    { id: 3, title: "ADA Diabetes Standards 2024", subject: "Pharmacotherapy", size: "3.2 MB", icon: "⚗️" },
    { id: 4, title: "SOAPO Framework Template", subject: "Clinical Pharmacy", size: "0.9 MB", icon: "📋" },
    { id: 5, title: "Vancomycin AUC Dosing Guide", subject: "Pharmacokinetics", size: "1.5 MB", icon: "💊" },
    { id: 6, title: "Renal Dosing Adjustment Tables", subject: "Pharmacotherapy", size: "2.1 MB", icon: "🫁" },
    { id: 7, title: "Pathophysiology Flowcharts", subject: "Pathophysiology", size: "4.2 MB", icon: "🧬" },
    { id: 8, title: "IDSA Pneumonia Guidelines", subject: "Infectious Disease", size: "2.8 MB", icon: "🫁" },
  ];
  return (
    <div className="page">
      <div className="s-head">
        <div className="s-title">📚 Study Materials</div>
        <div className="s-sub">Download lecture notes, algorithms, and clinical guidelines</div>
      </div>
      <div className="filter-row">
        <select className="filt"><option>All Subjects</option><option>Basic Sciences (100L)</option><option>Anatomy & Physiology (100L)</option><option>Pharmacology</option><option>Clinical Pharmacy</option><option>Microbiology</option></select>
        <select className="filt"><option>All Types</option><option>PDF</option><option>Algorithm</option><option>Guideline</option></select>
      </div>
      {mats.map(m => (
        <div key={m.id} className="mat-item">
          <div className="mat-icon-wrap">{m.icon}</div>
          <div>
            <div className="mat-name">{m.title}</div>
            <div className="mat-sub">{m.subject} · PDF · {m.size}</div>
          </div>
          <button className="dl-btn" onClick={() => toast(`Downloading ${m.title}...`, "info")}>⬇ Download</button>
        </div>
      ))}
    </div>
  );
}

function BookingPage({ toast }) {
  const [form, setForm] = useState({ topic: "", tutor: "", date: "", time: "" });
  const [booked, setBooked] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <div className="page">
      <div className="s-head">
        <div className="s-title">📅 Book a Session</div>
        <div className="s-sub">Schedule 1-on-1 mentorship with our clinical tutors</div>
      </div>
      <div className="card" style={{ maxWidth: 540 }}>
        <div className="card-head"><span className="card-title">Session Details</span></div>
        <div className="card-body">
          {booked ? (
            <div style={{ textAlign: "center", padding: "28px 0" }}>
              <div style={{ fontSize: 56 }}>🎉</div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: "var(--navy)", marginTop: 14, fontWeight: 800 }}>Session Booked!</div>
              <div style={{ color: "var(--muted)", fontSize: 13, margin: "10px 0 24px", lineHeight: 1.65 }}>A WhatsApp confirmation has been sent. Your tutor will confirm the session within 1 hour.</div>
              <button className="submit-btn" onClick={() => setBooked(false)}>Book Another Session</button>
            </div>
          ) : (
            <>
              {[
                { k: "topic", label: "📋 Session Topic", opts: ["Heart Failure Pharmacotherapy", "Antimicrobial Stewardship & Dosing", "OSCE Preparation", "SOAPO Case Review", "Clinical Reasoning", "Drug Interaction Management", "Pharmacokinetics"] },
                { k: "tutor", label: "🧑‍⚕️ Select Tutor", opts: ["Dr. (Pharm) Israel Awuely Tetteh — Platform Lead", "Dr. Mensah — Clinical Pharmacotherapy", "Dr. Adjei — OSCE & Clinical Skills"] },
                { k: "time", label: "⏰ Preferred Time", opts: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "7:00 PM"] },
              ].map(({ k, label, opts }) => (
                <div key={k} className="form-grp">
                  <label className="form-lbl">{label}</label>
                  <select className="form-sel" value={form[k]} onChange={e => set(k, e.target.value)}>
                    <option value="">— Select —</option>
                    {opts.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
              <div className="form-grp">
                <label className="form-lbl">📅 Preferred Date</label>
                <input type="date" className="form-inp" value={form.date} onChange={e => set("date", e.target.value)} />
              </div>
              <button className="wa-btn" onClick={() => { toast("WhatsApp confirmation sent!", "success"); setBooked(true); }}>
                📲 Confirm via WhatsApp
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function AnalyticsPage() {
  const subjects = [
    { name: "Clinical Pharmacy", score: 82, color: "linear-gradient(90deg,#1A4A8A,#0E7490)", ring: "#1A4A8A" },
    { name: "Pharmacology", score: 74, color: "linear-gradient(90deg,#0E7490,#22d3ee)", ring: "#0E7490" },
    { name: "Microbiology", score: 68, color: "linear-gradient(90deg,#D4A017,#e8b420)", ring: "#D4A017" },
    { name: "Pathophysiology", score: 91, color: "linear-gradient(90deg,#16A34A,#4ade80)", ring: "#16A34A" },
    { name: "Pharmaceutics", score: 55, color: "linear-gradient(90deg,#dc2626,#f87171)", ring: "#dc2626" },
  ];
  const weakTopics = ["Antimicrobial Dosing Calculations", "Vancomycin AUC/MIC Monitoring", "Renal Dosing Adjustments", "Heart Failure GDMT Uptitration"];

  return (
    <div className="page">
      <div className="s-head">
        <div className="s-title">📈 Performance Analytics</div>
        <div className="s-sub">Your academic progress across all learning modules</div>
      </div>

      <div className="g3" style={{ marginBottom: 20 }}>
        {[
          { icon: "📝", val: "124", label: "MCQs Attempted" },
          { icon: "🎯", val: "76%", label: "Average Score" },
          { icon: "🧪", val: "8", label: "Cases Completed" },
        ].map((s, i) => (
          <div key={i} className="admin-stat">
            <div style={{ fontSize: 28 }}>{s.icon}</div>
            <div>
              <div className="admin-stat-val">{s.val}</div>
              <div className="admin-stat-lbl">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 18 }}>
        <div className="card-head"><span className="card-title">🎯 Subject Radial Overview</span></div>
        <div className="card-body">
          <div className="rings-row">
            {subjects.map((s, i) => (
              <div key={i} className="ring-wrap">
                <RadialRing value={s.score} color={s.ring} />
                <div className="ring-label">{s.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="g2">
        <div className="card">
          <div className="card-head"><span className="card-title">📊 Subject Scores</span></div>
          <div className="card-body">
            {subjects.map((s, i) => (
              <div key={i} className="subj-row">
                <span className="subj-name">{s.name}</span>
                <div style={{ flex: 1 }}>
                  <div className="prog-track">
                    <div className="prog-fill" style={{ width: `${s.score}%`, background: s.color }} />
                  </div>
                </div>
                <span className="subj-pct">{s.score}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head"><span className="card-title">⚠️ Areas Needing Revision</span></div>
          <div className="card-body">
            {weakTopics.map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: i < weakTopics.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>⚠️</div>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--navy)", flex: 1 }}>{t}</span>
                <span className="pill pill-r">Revise</span>
              </div>
            ))}
            <div style={{ marginTop: 16, padding: "12px 14px", background: "#eff6ff", borderRadius: 9 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "var(--blue)", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>🎯 Recommended</div>
              <div style={{ fontSize: 12.5, color: "#374151", lineHeight: 1.6 }}>Complete 10 MCQs on Vancomycin monitoring, then review the ASHP/IDSA 2020 Vancomycin Guidelines before your next session.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminPage({ toast }) {
  const [tab, setTab] = useState("overview");
  const [fabOpen, setFabOpen] = useState(false);

  const revenueData = [
    { label: "Sep", val: 1200 }, { label: "Oct", val: 1850 }, { label: "Nov", val: 2100 },
    { label: "Dec", val: 1780 }, { label: "Jan", val: 2460 }, { label: "Feb", val: 2890 },
  ];

  const pending = [
    { student: "Kwame Asante", level: "500L", case: "Heart Failure SOAPO", time: "2h ago" },
    { student: "Ama Boateng", level: "400L", case: "Diabetic Foot Infection", time: "5h ago" },
    { student: "Kofi Mensah", level: "600L", case: "Pneumonia Management", time: "1d ago" },
  ];

  return (
    <div className="page" style={{ paddingBottom: 100 }}>
      <div className="s-head" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div className="s-title">⚙️ Admin Panel</div>
        <span className="pill pill-y">Admin Access</span>
      </div>

      <div className="filter-row">
        {["overview", "soapo-reviews", "upload-mcq", "upload-case"].map(t => (
          <button key={t} className={`tab-btn ${tab === t ? "active" : ""}`} style={{ fontSize: 12 }} onClick={() => setTab(t)}>
            {t.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
            {[
              { icon: "👨‍🎓", val: "247", label: "Total Students" },
              { icon: "💳", val: "189", label: "Active Plans" },
              { icon: "📋", val: "12", label: "Pending Reviews" },
              { icon: "📅", val: "8", label: "Sessions Today" },
            ].map((s, i) => (
              <div key={i} className="admin-stat">
                <div style={{ fontSize: 26 }}>{s.icon}</div>
                <div><div className="admin-stat-val">{s.val}</div><div className="admin-stat-lbl">{s.label}</div></div>
              </div>
            ))}
          </div>

          <div className="g2">
            <div className="card">
              <div className="card-head">
                <span className="card-title">💰 Revenue — Last 6 Months</span>
                <span className="rev-change">↑ 17.5%</span>
              </div>
              <div className="card-body">
                <div className="rev-total">GH₵ 12,280</div>
                <div className="rev-sub" style={{ marginBottom: 18 }}>Total revenue · Feb 2026</div>
                <MiniBarChart data={revenueData} color="#D4A017" />
              </div>
            </div>

            <div className="card">
              <div className="card-head"><span className="card-title">🔥 Student Engagement Heatmap</span></div>
              <div className="card-body"><EngagementHeatmap /></div>
            </div>
          </div>

          <div className="card" style={{ marginTop: 18 }}>
            <div className="card-head">
              <span className="card-title">📋 Pending SOAPO Reviews</span>
              <span className="pill pill-r">12 pending</span>
            </div>
            <div className="card-body">
              {pending.map((r, i) => (
                <div key={i} className="review-item">
                  <div className="rev-head">
                    <div><div className="rev-student">{r.student}</div><div className="rev-case">{r.case} · {r.level} · {r.time}</div></div>
                    <span className="pill pill-y">Pending</span>
                  </div>
                  <div className="rev-actions">
                    <button className="btn-a" onClick={() => toast(`Approved ${r.student}'s SOAPO`, "success")}>✓ Approve</button>
                    <button className="btn-c" onClick={() => toast("Comment mode opened", "info")}>💬 Comment</button>
                    <button className="btn-r" onClick={() => toast(`Rejected — revision requested`, "error")}>✗ Request Revision</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === "soapo-reviews" && (
        <div className="card">
          <div className="card-head"><span className="card-title">📋 Full SOAPO Review Queue</span></div>
          <div className="card-body">
            {pending.map((r, i) => (
              <div key={i} className="review-item">
                <div className="rev-head">
                  <div><div className="rev-student">{r.student}</div><div className="rev-case">{r.case} · {r.level} · {r.time}</div></div>
                  <span className="pill pill-y">Awaiting Review</span>
                </div>
                <textarea className="field-ta" style={{ minHeight: 70, marginTop: 10 }} placeholder="Enter tutor feedback, score (/20), and therapeutic suggestions..." />
                <div className="rev-actions">
                  <button className="btn-a" onClick={() => toast("Feedback sent to student!", "success")}>✓ Send Feedback</button>
                  <button className="btn-r">✗ Request Revision</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "upload-mcq" && (
        <div className="card">
          <div className="card-head"><span className="card-title">📝 Upload New MCQ</span></div>
          <div className="card-body">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 14 }}>
              {[["Academic Level", ["100L","200L","300L","400L","500L","600L"]], ["Subject", ["Basic Sciences","Anatomy & Physiology","Clinical Pharmacy","Pharmacology","Microbiology","Pharmaceutics"]], ["Difficulty", ["Easy","Moderate","Hard"]]].map(([l, opts], i) => (
                <div key={i} className="form-grp">
                  <label className="form-lbl">{l}</label>
                  <select className="form-sel"><option>Select...</option>{opts.map(o => <option key={o}>{o}</option>)}</select>
                </div>
              ))}
            </div>
            {[["Clinical Scenario", 100, "Full patient case — include demographics, vitals, labs, and question stem..."], ["Option A", 50, ""], ["Option B", 50, ""], ["Option C", 50, ""], ["Option D", 50, ""], ["Correct Answer", 40, "A / B / C / D / E"], ["Rationale", 90, "Explain why the correct answer is best, with clinical reasoning..."], ["MOA", 70, "Mechanism of action of the key drug..."], ["Guideline Reference", 50, "e.g. ACC/AHA 2022 Heart Failure Guidelines"]].map(([lbl, h, ph], i) => (
              <div key={i} className="field-wrap">
                <div className="field-label-row"><span className="field-lbl">{lbl}</span></div>
                <textarea className="field-ta" style={{ minHeight: h }} placeholder={ph} />
              </div>
            ))}
            <button className="submit-btn" onClick={() => toast("MCQ published to Question Bank!", "success")}>📤 Publish MCQ</button>
          </div>
        </div>
      )}

      {tab === "upload-case" && (
        <div className="card">
          <div className="card-head"><span className="card-title">🧪 Upload Clinical Case</span></div>
          <div className="card-body">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
              {[["Case Title", "input", "e.g. Acute Exacerbation of COPD"], ["System", "select", ["Foundational Pharmacy","Cardiovascular","Endocrine","Infectious Disease","Renal","Respiratory"]], ["Level", "select", ["100L","200L","300L","400L","500L","600L"]], ["Difficulty", "select", ["Moderate","Complex","Advanced"]]].map(([l, type, val], i) => (
                <div key={i} className="form-grp">
                  <label className="form-lbl">{l}</label>
                  {type === "input" ? <input className="form-inp" placeholder={val} /> : (
                    <select className="form-sel"><option>Select...</option>{val.map(o => <option key={o}>{o}</option>)}</select>
                  )}
                </div>
              ))}
            </div>
            {["Subjective","Objective","Assessment","Plan","Outcome","Monitoring Parameters"].map((f, i) => (
              <div key={i} className="field-wrap">
                <div className="field-label-row"><span className="field-lbl">{f}</span></div>
                <textarea className="field-ta" placeholder={`Enter ${f.toLowerCase()} details...`} />
              </div>
            ))}
            <button className="submit-btn" onClick={() => toast("Clinical case published!", "success")}>📤 Publish Case</button>
          </div>
        </div>
      )}

      {/* FAB */}
      {fabOpen && (
        <div className="fab-menu">
          {[["📝", "Upload MCQ", "upload-mcq"], ["🧪", "Upload Case", "upload-case"], ["📚", "Upload Material", null]].map(([icon, label, t]) => (
            <div key={label} className="fab-item" onClick={() => { if (t) setTab(t); setFabOpen(false); toast(`Switched to ${label}`, "info"); }}>
              <span>{icon}</span>{label}
            </div>
          ))}
        </div>
      )}
      <button className="fab" onClick={() => setFabOpen(o => !o)} title="Quick Upload">
        {fabOpen ? "×" : "+"}
      </button>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
const navItems = [
  { id: "dashboard", icon: "📊", label: "Dashboard", section: "Overview" },
  { id: "mcq", icon: "📝", label: "Question Bank", section: "Learning" },
  { id: "cases", icon: "🧪", label: "Clinical Cases", section: "Learning" },
  { id: "soapo", icon: "📋", label: "SOAPO Builder", section: "Learning" },
  { id: "drugs", icon: "💊", label: "Drug Interactions", section: "Learning" },
  { id: "materials", icon: "📚", label: "Study Materials", section: "Learning" },
  { id: "booking", icon: "📅", label: "Book Session", section: "Mentorship" },
  { id: "analytics", icon: "📈", label: "My Analytics", section: "Performance" },
  { id: "admin", icon: "⚙️", label: "Admin Panel", section: "Admin" },
];

const titles = { dashboard:"Dashboard", mcq:"Question Bank", cases:"Clinical Cases", soapo:"SOAPO Builder", drugs:"Drug Interactions", materials:"Study Materials", booking:"Book a Session", analytics:"My Analytics", admin:"Admin Panel" };

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const { toasts, add: toast } = useToast();

  const sections = navItems.reduce((acc, n) => {
    if (!acc[n.section]) acc[n.section] = [];
    acc[n.section].push(n);
    return acc;
  }, {});

  const renderPage = () => {
    const props = { setPage, toast };
    switch (page) {
      case "dashboard": return <DashboardPage {...props} />;
      case "mcq": return <MCQPage {...props} />;
      case "cases": return <CasesPage {...props} />;
      case "soapo": return <SOAPOPage {...props} />;
      case "drugs": return <DrugsPage {...props} />;
      case "materials": return <MaterialsPage {...props} />;
      case "booking": return <BookingPage {...props} />;
      case "analytics": return <AnalyticsPage {...props} />;
      case "admin": return <AdminPage {...props} />;
      default: return <DashboardPage {...props} />;
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="shell">
        {/* SIDEBAR */}
        <div className={`sidebar noise ${collapsed ? "collapsed" : ""}`}>
          <div className="sidebar-glow" />

          <div className="sidebar-logo">
            <div className="logo-mark">Rx</div>
            {!collapsed && (
              <div className="logo-text">
                <div className="logo-name">Rx Questioning Beckoning</div>
                <div className="logo-sub">Pharm.D Platform</div>
              </div>
            )}
          </div>

          {!collapsed && (
            <div style={{ padding: "10px 18px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: 14 }}>
              <div style={{ fontSize: 8.5, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: 5 }}>Led By</div>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: "var(--gold)", fontFamily: "'Playfair Display',serif", lineHeight: 1.3 }}>Dr. (Pharm) Israel Awuely Tetteh</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.38)", marginTop: 2 }}>Founder & Lead Clinical Tutor</div>
            </div>
          )}

          {Object.entries(sections).map(([section, items]) => (
            <div key={section} className="sidebar-section">
              {!collapsed && <div className="section-label">{section}</div>}
              {items.map(item => (
                <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)} title={collapsed ? item.label : ""}>
                  <span className="nav-icon">{item.icon}</span>
                  {!collapsed && item.label}
                </button>
              ))}
            </div>
          ))}

          <div style={{ flex: 1 }} />

          {!collapsed && (
            <div style={{ padding: "0 18px 14px" }}>
              <div className="sub-label">Subscription</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>Premium Plan</span>
                <span style={{ fontSize: 10, color: "var(--gold)", fontWeight: 700 }}>14d left</span>
              </div>
              <div className="sub-bar-track">
                <div className="sub-bar-fill" style={{ width: "28%" }} />
              </div>
            </div>
          )}

          <div className="sidebar-user">
            <div className="user-avatar">
              IT
              <div className="online-dot" />
            </div>
            {!collapsed && (
              <div>
                <div className="user-name">Dr. Israel A. Tetteh</div>
                <div className="user-level">Pharm.D · Platform Lead</div>
              </div>
            )}
          </div>

          <button className="collapse-btn" onClick={() => setCollapsed(c => !c)}>
            {collapsed ? "›" : "‹"}
          </button>
        </div>

        {/* MAIN */}
        <div className="main">
          <div className="topbar">
            <div className="topbar-title">{titles[page]}</div>
            <div className="topbar-right">
              <span className="plan-badge">⭐ PREMIUM</span>
              <button className="icon-btn" onClick={() => toast("No new notifications", "info")}>
                🔔
                <span className="notif-dot" />
              </button>
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,var(--blue),var(--teal))", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 800 }}>IT</div>
            </div>
          </div>
          <div className="content">{renderPage()}</div>
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </>
  );
}

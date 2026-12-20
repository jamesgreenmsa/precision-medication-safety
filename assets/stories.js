/* Patient stories. Every patient and every value in this file is invented for illustration. */
(function(){
const h = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const list = a => `<ul class="bul">${a.map(x => `<li>${h(x)}</li>`).join("")}</ul>`;
const refs = a => `<ol class="refs">${a.map(x => `<li>${h(x)}</li>`).join("")}</ol>`;
const stats = (items, band) => `<div class="stats n${items.length}">${items.map(s => `<div class="stat"><div class="num">${h(s.n)}</div><p>${h(s.t)}</p></div>`).join("")}</div>${band ? `<p class="band">${h(band)}</p>` : ""}`;
const lit = (known, gap, rf) => `<div class="lit"><div class="card"><span class="tag">What is known</span>${list(known)}</div><div class="card dark"><span class="tag">The gap</span><p>${h(gap)}</p></div></div>${refs(rf)}`;
const cards = (items, cls) => `<div class="grid ${cls || ""}">${items.map(c => `<div class="card">${c.tag ? `<span class="pill ${c.pc || ""}">${h(c.tag)}</span>` : ""}<h4>${h(c.h)}</h4><p>${h(c.t)}</p>${c.e ? `<p class="muted">${h(c.e)}</p>` : ""}</div>`).join("")}</div>`;
const flow = (items, band) => `<ol class="flow">${items.map((c, i) => `<li><span class="idx">${i + 1}</span><b>${h(c.h)}</b><p>${h(c.t)}</p></li>`).join("")}</ol>${band ? `<p class="band">${h(band)}</p>` : ""}`;
const table = (head, rows, note) => `<div class="tbl"><table><thead><tr>${head.map(x => `<th>${h(x)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${h(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${note ? `<p class="band">${h(note)}</p>` : ""}`;
const S = (id, title, sub, body) => `<article class="slide" id="${id}"><h3>${h(title)}</h3>${sub ? `<p class="sub">${h(sub)}</p>` : ""}${body}</article>`;

const SC = [
{
  id: "refeeding", spoke: "Refeeding", tab: "Refeeding", title: "A low phosphate before the feeding order",
  patient: "Mr. A, 58. In intensive care after weeks of poor intake. Kidney function is reduced.",
  color: "#2F7F79", days: 6,
  primary: { name: "Phosphate (mg/dL)", min: 1, max: 4, pts: [[0,3.4],[1,3.1],[2,2.0],[3,1.7],[4,2.1],[5,2.9],[6,3.2]], line: { v: 2.5, label: "Lower limit 2.5" } },
  secondary: { name: "Creatinine (mg/dL)", min: 0, max: 3, pts: [[0,1.9],[1,2.0],[2,2.2],[3,2.3],[4,2.2],[5,2.0],[6,1.9]] },
  lanes: [ { n: "IV dextrose", s: 1, e: 6, c: "amber" }, { n: "Formal nutrition", s: 3, e: 6, c: "teal" }, { n: "Phosphate replacement", s: 3, e: 5, c: "muted" } ],
  flagDay: 2,
  steps: [
    { day: 0, cap: "Admission, intensive care", say: "He has barely eaten for three weeks.", props: [],
      sees: "A timeline opens for Mr. A: labs, drugs and kidney function on one clock. Creatinine is 1.9, so kidney function is reduced.",
      noise: "Nothing to flag yet." },
    { day: 1, cap: "Dextrose drip starts for glucose control", say: "No nutrition order yet. Just the drip.", props: ["iv"],
      sees: "Dextrose is real calorie exposure, even though no one has ordered nutrition.",
      noise: "A screen that watches nutrition orders sees nothing so far." },
    { day: 2, cap: "Morning labs", say: "Phosphate is 2.0. That is low.", props: ["iv","alarm"], flag: true,
      sees: "Phosphate is below the lower limit about a day after calories began, and a day before any feeding order.",
      noise: "It could be refeeding physiology, kidney function or dialysis. No dialysis has started and creatinine is steady, so the timeline favors calories as the starting point." },
    { day: 3, cap: "Formal nutrition ordered", say: "Starting feeds now. Phosphate is 1.7.", props: ["iv"],
      sees: "An alert that waits for the nutrition order would fire only now, a day after the first signal.",
      noise: "Repeated low value alerts get ignored, so the early flag carries its reason with it." },
    { day: 5, cap: "Replacement given, labs recover", say: "Phosphate is back to 2.9.", props: ["note"],
      sees: "The pattern is documented with its timing, so the team can review it.",
      noise: "This is a laboratory abnormality. The system does not call it refeeding syndrome." }
  ],
  note: [
    { at: 2, k: "A low value, and the point is its timing: it came before formal nutrition.", t: "Phosphate 2.0 mg/dL on Day 2, below the lower limit.", s: "Lab, Day 2" },
    { at: 2, k: "Calories started on Day 1 but nutrition was ordered Day 3, so an order based screen would miss it.", t: "IV dextrose began Day 1. Formal nutrition was ordered Day 3.", s: "MAR Day 1, Order Day 3" },
    { at: 2, k: "Kidney context is read with the lab, not ignored.", t: "Creatinine 2.2 mg/dL on Day 2, steady from 1.9 on admission. No kidney replacement therapy recorded.", s: "Lab Days 0 and 2" },
    { at: 4, k: "States its own limit: a lab finding, not a diagnosis.", t: "This is a laboratory finding. Refeeding syndrome is not diagnosed here.", s: "" }
  ],
  cert: "Certainty: moderate. Timing fits, other causes are not excluded.",
  why: "Definitions of refeeding disagree, and low values often arrive early. A single timeline shows when calories really started and what the kidney was doing at the time."
},
{
  id: "kidney", spoke: "Kidney injury", tab: "Kidney injury", title: "An injury in the labs that the summary leaves out",
  patient: "Ms. B, 71. After abdominal surgery, in the surgical intensive care unit.",
  color: "#B5533C", days: 10,
  primary: { name: "Creatinine (mg/dL)", min: 0, max: 3.5, pts: [[0,0.9],[1,1.0],[2,1.4],[3,2.1],[4,2.8],[5,2.4],[6,1.9],[7,1.5],[8,1.3],[9,1.3],[10,1.3]], line: { v: 0.9, label: "Baseline 0.9" } },
  secondary: null,
  lanes: [ { n: "Piperacillin tazobactam", s: 0, e: 6, c: "teal" }, { n: "Vancomycin", s: 0, e: 6, c: "amber" } ],
  flagDay: 4,
  steps: [
    { day: 0, cap: "After surgery", say: "Baseline creatinine is 0.9.", props: [],
      sees: "The baseline is set from her own earlier results.",
      noise: "Nothing to flag yet." },
    { day: 2, cap: "Rounds, second morning", say: "Creatinine is up to 1.4. Two antibiotics are running.", props: ["iv"],
      sees: "A rise of 0.5 within two days meets the rise criterion for stage 1 injury.",
      noise: "A small rise can be a real injury or a change in how creatinine is handled. The system keeps both open." },
    { day: 4, cap: "Peak, nephrology consulted", say: "It is 2.8. I am calling nephrology.", props: ["alarm"], flag: true,
      sees: "Creatinine is about three times baseline, which meets the stage 3 criterion.",
      noise: "Urine output and other kidney measures help separate injury from altered creatinine handling. No cause is assigned." },
    { day: 7, cap: "Recovering", say: "Down to 1.5. Heading the right way.", props: [],
      sees: "She is recovering but not yet back to baseline.",
      noise: "Recovery on the timeline matters as much as the peak." },
    { day: 10, cap: "Discharge summary drafted", say: "The summary says nothing about her kidneys.", props: ["note"],
      sees: "The record shows stage 3 injury. The draft discharge summary does not mention it.",
      noise: "Missing documentation does not prove the injury was missed, so this is offered as a draft for the clinician." }
  ],
  note: [
    { at: 2, k: "A trend over days, not one value.", t: "Creatinine 0.9 on Day 0, 1.4 on Day 2 and 2.8 on Day 4.", s: "Lab Days 0, 2, 4" },
    { at: 2, k: "Meets the stage 3 creatinine criterion, with the numbers shown.", t: "Peak is 3.1 times baseline, meeting the KDIGO stage 3 creatinine criterion.", s: "Lab Day 4" },
    { at: 2, k: "A specialist saw it, yet the summary can still leave it out.", t: "Nephrology consulted Day 4.", s: "Consult Day 4" },
    { at: 4, k: "Recovery is shown, so the note says resolving.", t: "Creatinine 1.3 at discharge on Day 10.", s: "Lab Day 10" },
    { at: 4, k: "A suggestion only. The clinician decides.", t: "Suggested for the discharge summary: acute kidney injury, stage 3, resolving. Follow up kidney function after discharge.", s: "Clinician decides" }
  ],
  cert: "Certainty: high on the creatinine criterion. Cause is not assigned.",
  why: "Injury that appears in the labs but not in the summary is easy to lose at the next visit. A drafted line, linked to its sources, gives the clinician something to confirm instead of something to remember."
},
{
  id: "cognition", spoke: "Cognitive impairment", tab: "Cognitive change", title: "New confusion, and a dose that no longer fits",
  patient: "Mr. C, 79. Chronic kidney disease and chronic low back pain. Takes gabapentin every day.",
  color: "#5B6B6D", days: 8,
  primary: { name: "Creatinine (mg/dL)", min: 1, max: 3.5, pts: [[0,1.7],[1,1.7],[2,1.9],[3,2.2],[4,2.5],[5,2.5],[6,2.4],[7,2.1],[8,1.9]], line: { v: 1.7, label: "Usual 1.7" } },
  secondary: null,
  lanes: [ { n: "Gabapentin 900 mg a day", s: 0, e: 8, c: "rust" }, { n: "Antibiotic for pneumonia", s: 1, e: 6, c: "teal" }, { n: "Haloperidol", s: 5, e: 6, c: "amber" } ],
  flagDay: 4,
  steps: [
    { day: 0, cap: "Clinic visit", say: "Stable on the same dose for months.", props: ["pills"],
      sees: "Kidney function is about 40 and the dose has matched it for months.",
      noise: "Nothing to flag yet." },
    { day: 2, cap: "Admitted with pneumonia", say: "Creatinine is creeping up.", props: ["iv"],
      sees: "The gabapentin dose has not changed while kidney function begins to fall.",
      noise: "Acute illness moves creatinine on its own, so the system watches the trend, not one value." },
    { day: 4, cap: "Night shift, ward", say: "He is confused tonight, and he fell.", props: ["alarm"], flag: true,
      sees: "Kidney function is now about 25. The dose is above the labeled range for that band, and the confusion began as clearance fell.",
      noise: "Delirium from infection is just as plausible, and mild cognitive change may already have been there. The system lays out the timeline and states how unsure it is." },
    { day: 5, cap: "Family at the bedside", say: "He has seen things for a year, and has good days and bad days.", props: ["iv"],
      sees: "Condition aware check: the history of hallucinations and fluctuating attention fits several explanations. A Lewy body spectrum condition is not diagnosed in the record. Sensitivity to antipsychotics is a documented hazard there, and haloperidol was given overnight.",
      noise: "An undiagnosed condition can look like a drug signal, so the system asks which explanation fits before it flags." },
    { day: 8, cap: "Dose matched to kidney function", say: "Clearer this morning.", props: ["note"],
      sees: "The timeline, the dose and the history now sit in one draft for review.",
      noise: "Improvement after a dose change supports the signal but does not prove it." }
  ],
  note: [
    { at: 2, k: "The dose stayed constant while kidney function fell. That is the mismatch.", t: "Gabapentin 900 mg per day unchanged from Day 0 to Day 4. Creatinine rose from 1.7 to 2.5 over that time.", s: "Rx, Lab Days 0 to 4" },
    { at: 2, k: "The confusion appears as clearance fell.", t: "New confusion and a fall documented on Day 4.", s: "Nursing note Day 4" },
    { at: 3, k: "A second concern: an antipsychotic given where Lewy body disease is possible.", t: "Haloperidol given Day 5. Collateral history of hallucinations and fluctuating attention recorded Day 5. Antipsychotic sensitivity is a documented hazard when Lewy body disease is possible.", s: "MAR Day 5, Note Day 5, consensus criteria, Beers criteria" },
    { at: 4, k: "Asks for review and does not diagnose.", t: "Not a diagnosis. Suggest clinician review of the gabapentin dose against kidney function, and of antipsychotic use.", s: "" }
  ],
  cert: "Certainty: low to moderate. Several explanations remain open.",
  why: "Cognitive decline is seen through noisy sources. Kidney function, drugs and timing change both what is happening and what the record shows, so each has to be read against the others."
},
{
  id: "substance", spoke: "Drug safety", tab: "Medication safety and substance use", title: "Drowsy on three drugs, and why that is not a simple story",
  patient: "Mr. D, 46. Takes methadone for opioid use disorder. Admitted with a leg fracture.",
  color: "#7A5C2E", days: 6,
  primary: { name: "Creatinine (mg/dL)", min: 0.5, max: 3, pts: [[0,1.0],[1,1.1],[2,1.6],[3,2.1],[4,1.8],[5,1.4],[6,1.2]], line: { v: 1.0, label: "Baseline 1.0" } },
  secondary: null,
  lanes: [ { n: "Methadone, maintenance", s: 0, e: 6, c: "teal" }, { n: "Morphine as needed", s: 1, e: 3, c: "rust" }, { n: "Gabapentin", s: 2, e: 4, c: "amber" } ],
  flagDay: 3,
  steps: [
    { day: 0, cap: "Admission", say: "My clinic gives me methadone every morning.", props: [],
      sees: "The clinic call confirms the dose. The problem list does not mention opioid use disorder.",
      noise: "Substance use is often undercoded, so the system reads treatment from medications and calls, not only from diagnoses." },
    { day: 1, cap: "Pain control", say: "Morphine as needed, please.", props: ["iv"],
      sees: "Morphine and its metabolites depend on the kidney. Kidney function is still near baseline.",
      noise: "Nothing to flag yet." },
    { day: 2, cap: "Nerve pain added", say: "Starting gabapentin too.", props: ["pills"],
      sees: "A second kidney cleared, sedating drug starts while creatinine climbs to 1.6.",
      noise: "Each drug alone is common and expected." },
    { day: 3, cap: "Early morning", say: "He is hard to wake and breathing slowly. Naloxone given.", props: ["alarm"], flag: true,
      sees: "Drowsiness, slow breathing and falling kidney function line up with stacked kidney cleared drugs on top of methadone.",
      noise: "Withdrawal, intoxication from outside use and delirium look different on the timeline. Withdrawal would follow a missed dose, and the doses were confirmed and given. Outside use cannot be known." },
    { day: 6, cap: "Doses adjusted", say: "Awake and talking. Thanks for catching that.", props: ["note"],
      sees: "Morphine stopped, gabapentin reduced, kidney function recovering, and mental status clear.",
      noise: "The aim is to find the signal in the noise of substance use. It does not blame any one drug." }
  ],
  note: [
    { at: 0, k: "Opioid use disorder is missing from the problem list, so treatment is read from medications.", t: "Methadone maintenance dose confirmed with the clinic on Day 0. Opioid use disorder is not on the problem list.", s: "Note Day 0" },
    { at: 3, k: "Two kidney cleared drugs stack while creatinine doubles.", t: "Morphine as needed from Day 1 and gabapentin from Day 2. Creatinine 1.0 on Day 0 and 2.1 on Day 3.", s: "MAR Days 1 and 2, Lab Days 0 and 3" },
    { at: 3, k: "The event: slow breathing, and naloxone given.", t: "Drowsiness, reduced breathing rate and naloxone given on Day 3.", s: "Nursing note, MAR Day 3" },
    { at: 3, k: "Argues against withdrawal. Outside use stays unknown.", t: "Methadone doses were given on schedule from Day 0 to Day 3, which argues against withdrawal. Outside use is unknown.", s: "MAR Days 0 to 3" },
    { at: 4, k: "Flags the risk and blames no single drug.", t: "Flags interaction risk for review. It makes no statement about opioids and memory or dementia.", s: "" }
  ],
  cert: "Certainty: moderate. The timing fits, and outside use cannot be ruled out.",
  why: "Treatment, withdrawal and undercoding all change what a lab or a note means. Reading kidney function and drug timing together keeps the real interaction visible without blaming the person."
},
{
  id: "ibogaine", spoke: "Drug safety", tab: "Trial screening", title: "Two ordinary prescriptions, one restricted list",
  patient: "Mr. R, 41, a veteran. Takes buprenorphine for opioid use disorder. Asks to join an ibogaine trial.",
  color: "#8A4B3A", days: 6,
  primary: { name: "QTc (ms)", min: 400, max: 480, pts: [[0,432],[1,434],[2,438],[3,452],[4,452],[5,451],[6,450]], line: { v: 450, label: "Illustrative reference 450" } },
  secondary: null,
  lanes: [ { n: "Buprenorphine, maintenance", s: 0, e: 6, c: "teal" }, { n: "Bupropion", s: 0, e: 6, c: "amber" }, { n: "Paroxetine", s: 2, e: 6, c: "rust" } ],
  flagDay: 3,
  steps: [
    { day: 0, cap: "Referral", say: "I served, and I want to try the ibogaine program.", props: [],
      sees: "The trial screening form lists his medicines by class. Bupropion sits under antidepressants and buprenorphine under opioid treatment.",
      noise: "Substance use and PTSD are often undercoded, so the system reads treatment from medications as well as diagnoses." },
    { day: 1, cap: "Medication history", say: "I take bupropion for my mood.", props: ["pills"],
      sees: "Bupropion is a strong CYP2D6 inhibitor. Ibogaine is cleared by that enzyme, and ibogaine carries cardiac risk.",
      noise: "One common drug is expected. The question is the whole list, not one name." },
    { day: 2, cap: "A second prescriber", say: "My other doctor started paroxetine for sleep and anxiety.", props: ["pills"],
      sees: "A second strong inhibitor starts. Two inhibitors together are a larger burden than either alone.",
      noise: "Each prescription makes sense on its own. Nobody was comparing the list with the trial's restricted medications." },
    { day: 3, cap: "Screening ECG", say: "They did a heart tracing today.", props: ["alarm"], flag: true,
      sees: "QTc is 452 ms, up from 432 on Day 0, with two strong inhibitors active.",
      noise: "QTc moves with heart rate, timing and electrolytes, and one reading is not a diagnosis. His genotype is unknown, and medicines can make a normal metabolizer act like a slow one." },
    { day: 6, cap: "Trial team review", say: "They want to talk about my medicines before anything else.", props: ["note"],
      sees: "The draft note lists the inhibitors with dates and sources for the trial team. Any change to treatment is a clinician decision.",
      noise: "The aim is to find who needs a medication plan before enrollment. It is not to turn anyone away." }
  ],
  note: [
    { at: 0, k: "An ordinary list. The diagnoses are missing, so the medicines tell the story.", t: "Buprenorphine maintenance and bupropion are on the medication list at referral. Opioid use disorder and PTSD are not on the problem list.", s: "Referral form, Note Day 0" },
    { at: 1, k: "The first strong inhibitor.", t: "Bupropion, a strong CYP2D6 inhibitor, is active on Day 1.", s: "Medication history Day 1" },
    { at: 2, k: "A second inhibitor. Two together are a larger burden.", t: "Paroxetine, a second strong CYP2D6 inhibitor, started on Day 2.", s: "Prescriptions Day 2" },
    { at: 3, k: "The heart tracing moves as the inhibitors stack.", t: "QTc 432 ms on Day 0 and 452 ms on Day 3, with two strong inhibitors active.", s: "ECG Days 0 and 3" },
    { at: 3, k: "Exposure can mimic a slow metabolizer, so genes alone would miss it.", t: "Genotype is not available. Inhibitor exposure can make a normal metabolizer behave like a slow one.", s: "" },
    { at: 4, k: "Prompts trial team review. It does not decide eligibility.", t: "Flags the medication list for trial team review. It does not diagnose and does not decide eligibility.", s: "" }
  ],
  cert: "Certainty: moderate. The exposure is documented, and the ECG reading alone does not settle risk.",
  why: "A medication list reads as a set of ordinary prescriptions until the trial's own restrictions are laid over it. Following exposure over time, together with the heart tracing, shows who needs a plan before enrollment and leaves the decision with the clinician."
}
];

const NS = "http://www.w3.org/2000/svg";
const $ = (s, r = document) => r.querySelector(s);
const colorOf = k => ({ amber: "var(--amber)", teal: "var(--teal)", rust: "var(--rust)", muted: "var(--muted)" }[k]);

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

function sceneSVG(sc, st) {
  const p = st.props || [];
  const alarm = p.includes("alarm");
  let o = `<svg viewBox="0 0 380 220" role="img" aria-label="Illustration: ${esc(st.cap)}">`;
  o += `<rect width="380" height="220" fill="var(--room)"/><rect y="176" width="380" height="44" fill="var(--floor)"/>`;
  o += `<rect x="112" y="22" width="112" height="62" rx="6" fill="#0E2224" stroke="${alarm ? "var(--amber)" : "var(--teal)"}" stroke-width="3"${alarm ? ' class="blink"' : ""}/>`;
  const wave = alarm ? "M122 56 L140 56 L146 36 L154 74 L162 48 L172 56 L214 56" : "M122 56 L142 56 L148 46 L154 64 L160 56 L214 56";
  o += `<path d="${wave}" fill="none" stroke="${alarm ? "var(--amber)" : "#7FD6CC"}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  o += `<rect x="70" y="146" width="200" height="16" rx="4" fill="var(--surface)" stroke="var(--line)"/>`;
  o += `<rect x="64" y="108" width="10" height="64" rx="3" fill="var(--muted)"/><rect x="266" y="150" width="8" height="26" fill="var(--muted)"/>`;
  o += `<circle cx="100" cy="128" r="15" fill="var(--figure)"/>`;
  o += `<rect x="116" y="122" width="146" height="26" rx="12" fill="${sc.color}"/>`;
  o += `<rect x="12" y="150" width="46" height="26" rx="3" fill="var(--surface)" stroke="var(--line)"/>`;
  if (p.includes("pills")) o += `<rect x="22" y="136" width="14" height="14" rx="3" fill="var(--amber)"/><rect x="40" y="142" width="10" height="8" rx="2" fill="var(--rust)"/>`;
  if (p.includes("iv")) o += `<line x1="292" y1="48" x2="292" y2="176" stroke="var(--muted)" stroke-width="3"/><line x1="280" y1="176" x2="304" y2="176" stroke="var(--muted)" stroke-width="3"/><rect x="282" y="44" width="20" height="30" rx="5" fill="var(--amber)" opacity=".85"/><path d="M292 74 L292 110 L270 126" fill="none" stroke="var(--muted)" stroke-width="1.5"/>`;
  o += `<circle cx="336" cy="98" r="14" fill="var(--figure)"/><rect x="320" y="114" width="34" height="62" rx="12" fill="var(--deep)"/>`;
  if (p.includes("note")) o += `<rect x="304" y="126" width="26" height="34" rx="3" fill="var(--surface)" stroke="var(--teal)" stroke-width="2"/><path d="M309 136 H325 M309 143 H325 M309 150 H319" stroke="var(--teal)" stroke-width="2" stroke-linecap="round"/>`;
  o += `</svg>`;
  return o;
}

function chartSVG(sc, si) {
  const st = sc.steps[si], day = st.day;
  const W = 640, L = 56, R = sc.secondary ? 584 : 620, T = 44, PH = 150, B = T + PH;
  const X = d => L + (d / sc.days) * (R - L);
  const Y = (v, a) => B - ((v - a.min) / (a.max - a.min)) * PH;
  const laneTop = B + 40, pitch = 34, H = laneTop + sc.lanes.length * pitch + 4;
  let o = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Timeline for ${esc(sc.patient)}">`;
  const P = sc.primary, S = sc.secondary;
  for (let i = 0; i <= 4; i++) {
    const v = P.min + (P.max - P.min) * i / 4, y = B - PH * i / 4;
    o += `<line x1="${L}" y1="${y}" x2="${R}" y2="${y}" stroke="var(--line)"/><text x="${L - 8}" y="${y + 4}" text-anchor="end" font-size="12" fill="var(--teal)">${+v.toFixed(1)}</text>`;
    if (S) { const v2 = S.min + (S.max - S.min) * i / 4; o += `<text x="${R + 8}" y="${y + 4}" font-size="12" fill="var(--rust)">${+v2.toFixed(1)}</text>`; }
  }
  o += `<text x="${L}" y="${T - 5}" font-size="12" font-weight="700" fill="var(--teal)">${esc(P.name)}</text>`;
  if (S) o += `<text x="${R}" y="${T - 5}" text-anchor="end" font-size="12" font-weight="700" fill="var(--rust)">${esc(S.name)}</text>`;
  const step_ = sc.days > 8 ? 2 : 1;
  for (let d = 0; d <= sc.days; d += step_) o += `<text x="${X(d)}" y="${B + 18}" text-anchor="middle" font-size="12" fill="var(--muted)">Day ${d}</text>`;
  if (P.line) { const y = Y(P.line.v, P); o += `<line x1="${L}" y1="${y}" x2="${R}" y2="${y}" stroke="var(--muted)" stroke-dasharray="5 4"/><text x="${R - 4}" y="${y - 5}" text-anchor="end" font-size="12" fill="var(--muted)">${esc(P.line.label)}</text>`; }
  if (S) {
    const pts = S.pts.filter(q => q[0] <= day);
    if (pts.length) o += `<polyline points="${pts.map(q => X(q[0]) + "," + Y(q[1], S)).join(" ")}" fill="none" stroke="var(--rust)" stroke-width="2" stroke-dasharray="2 4" stroke-linecap="round"/>`;
  }
  const pts = P.pts.filter(q => q[0] <= day);
  o += `<polyline points="${pts.map(q => X(q[0]) + "," + Y(q[1], P)).join(" ")}" fill="none" stroke="var(--teal)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  pts.forEach((q, i) => { o += `<circle cx="${X(q[0])}" cy="${Y(q[1], P)}" r="${i === pts.length - 1 ? 6 : 3.5}" fill="var(--teal)" stroke="var(--surface)" stroke-width="2"/>`; });
  const flagIdx = sc.steps.findIndex(s => s.flag);
  if (flagIdx >= 0 && si >= flagIdx) {
    const fp = P.pts.find(q => q[0] === sc.flagDay), fx = X(fp[0]), fy = Math.max(Y(fp[1], P) - 30, T - 2);
    o += `<rect x="${fx - 24}" y="${fy}" width="48" height="20" rx="10" fill="var(--amber)"/><text x="${fx}" y="${fy + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#1F2A2B">Flag</text>`;
  }
  sc.steps.forEach((s, i) => { if (i <= si) { const cx = X(s.day);
    o += `<circle cx="${cx}" cy="16" r="10" fill="${i === si ? "var(--amber)" : "var(--deep)"}"/><text x="${cx}" y="20.5" text-anchor="middle" font-size="12" font-weight="700" fill="${i === si ? "#1F2A2B" : "var(--on-deep)"}">${i + 1}</text>`; } });
  o += `<line x1="${X(day)}" y1="${T}" x2="${X(day)}" y2="${H - 4}" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 4"/>`;
  sc.lanes.forEach((ln, i) => {
    if (ln.s > day) return;
    const y = laneTop + i * pitch, e = Math.min(ln.e, day);
    o += `<text x="${L}" y="${y - 4}" font-size="12" font-weight="600" fill="var(--ink)">${esc(ln.n)}</text>`;
    o += `<rect x="${X(ln.s)}" y="${y}" width="${Math.max(X(e) - X(ln.s), 6)}" height="12" rx="6" fill="${colorOf(ln.c)}"/>`;
  });
  o += `</svg>`;
  return o;
}



let cur = 0;
const HERO = {
  refeeding: "Patients face potentially life threatening metabolic complications or unnecessary interventions because current screening cannot reliably distinguish refeeding related abnormalities from other causes.",
  kidney: "Patients risk drug toxicity, inadequate treatment and unnecessary medication changes because we cannot reliably distinguish true kidney dysfunction from misleading changes in renal biomarkers.",
  cognition: "Patients may receive incorrect dementia diagnoses or inappropriate treatment because medication related cognitive symptoms can be difficult to distinguish from neurodegenerative disease.",
  substance: "Kidney dependent opioids, interacting medicines and added sedatives can combine into risk that is hard to separate from the noise of substance use.",
  ibogaine: "Ordinary prescriptions that change how the body handles ibogaine may quietly decide who can be treated safely, and cardiac risk makes that hard to see."
};
const LENS = {
  refeeding: "Kidney function changes how phosphate, potassium and magnesium are cleared, so the same low value can mean different things in different patients.",
  kidney: "The kidney is the subject here: telling true injury from a change in how creatinine behaves.",
  cognition: "Gabapentin is cleared by the kidney, so a dose that fits at one level of kidney function can build up as it falls.",
  substance: "Morphine and codeine metabolites build up as kidney function falls, and gabapentinoids are cleared by the kidney too.",
  ibogaine: "Ibogaine is handled mainly by an enzyme, not the kidney, so this story shows where the kidney lens gives way to drug interactions. Other medicines a patient takes may still depend on the kidney."
};

const RESEARCH = {
  refeeding: { q: "Do low electrolytes appear before formal nutrition begins, and how much do the definition and the observation window change who is flagged?",
    st: "Active research. These are laboratory abnormalities, not confirmed refeeding syndrome. Results are not shown on this page.",
    prog: ["kidney.html#refeeding-icu", "Refeeding in intensive care"],
    ai: ["AI could help by weighing timing and data quality together, so a low electrolyte that arrives before a nutrition order is told apart from other causes. This is active research modeling, not a bedside tool.", "ai.html#predictive", "Predictive machine learning"],
    lit: () => lit(["Severe refeeding syndrome can cause cardiac and respiratory complications [1]", "IV dextrose can supply calories before formal nutrition starts [2]", "AKI, CKD and kidney replacement therapy alter the same electrolyte trajectories [3]", "Automated refeeding screening is feasible in practice [4]"], "Whether aligning actual calorie exposure, kidney context and clinical evidence finds events that need review better than nutrition order screening is not established.", ["da Silva JSV, et al. ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract 2020;35:178-195.", "Bousie E, et al. Relevance of non-nutritional calories in mechanically ventilated critically ill patients. Eur J Clin Nutr 2016;70:1443-1450.", "Pistolesi V, et al. Hypophosphatemia in critically ill patients with AKI on renal replacement therapies. J Nephrol 2019;32:895-908.", "Heuft L, et al. Development, design and utilization of a CDSS for refeeding syndrome in real life inpatient care. Nutrients 2023;15:3712."]) },
  kidney: { q: "How often does true kidney injury never reach the discharge summary, and does a drug pair injure the kidney or only change how creatinine behaves?",
    st: "Active research, not yet published. Missing documentation does not prove missed recognition or harm. Results are not shown on this page.",
    prog: ["kidney.html", "Kidney aware medication safety"],
    ai: ["Language models are proposed for assessing whether an injury was documented and for drafting a source linked line for the clinician to confirm. This has not been tested.", "ai.html#generative", "Generative AI and language models"],
    lit: null },
  cognition: { q: "Do health records show more dementia after starting a gabapentinoid because of the drug, the pain, the kidney or the other medications, and does the choice of comparison group change the answer?",
    st: "Active research. Earlier preprint findings are being reassessed, so this page describes the question and shows no estimate.",
    prog: ["dementia.html", "Pain medicines and dementia"],
    ai: ["The dementia research itself is conventional epidemiology, not AI. Causal machine learning is proposed for a related question: which patients differ in how a medicine relates to cognitive outcomes.", "ai.html#causal", "Causal machine learning"],
    lit: () => lit(["Gabapentin toxicity in kidney disease is a preventable cause of harm [1]", "Gabapentin studies of dementia and cognitive change in older adults report mixed findings [2, 3]", "GLP-1 studies suggest lower dementia incidence, but results vary by design [4]", "Oral semaglutide did not slow symptomatic early Alzheimer disease [5]"], "Whether gabapentinoid findings reflect the drug, the pain indication or kidney function, and whether GLP-1 differences vary across patient groups, is unknown.", ["Zand L, McKian KP, Qian Q. Am J Med 2010;123:367-373.", "Risk of dementia following gabapentin prescription in chronic low back pain patients. PubMed 40639955.", "The association of gabapentin initiation and neurocognitive changes in older adults with normal cognition. PubMed 36506564.", "Seminer A, et al. Cardioprotective glucose-lowering agents and dementia risk. JAMA Neurol 2025;82:450-460.", "Cummings JL, et al. Oral semaglutide in early symptomatic Alzheimer disease (EVOKE and EVOKE+). Lancet 2026;407:2167-2179."]) },
  substance: { q: "Where do kidney dependent opioids, enzyme interactions and added sedatives create risk, apart from the noise of substance use?",
    st: "Proposed. No study has been run and there are no results.",
    prog: ["kidney.html", "Kidney aware medication safety"],
    ai: ["Transparent clinical rules could flag kidney dependent opioids and sedating combinations for a clinician to review. This is a concept, not a working alert.", "clinical.html#approach", "The proposed approach"],
    lit: null },
  ibogaine: { q: "How often do people who might join ibogaine trials already take medicines that change how the body handles it, and would genotype alone catch that?",
    st: "Active research. One letter is published. Other work is not yet published and is not shown here. This story makes no claim about whether ibogaine works.",
    prog: ["ibogaine.html", "Ibogaine and the medicines people already take"],
    ai: ["Language models help screen and extract from the published literature, with a researcher verifying each step. That is AI assisted research, not a study of the AI.", "ai.html#generative", "Generative AI and language models"],
    lit: () => lit(["Ibogaine is metabolized to noribogaine through CYP2D6 [1]", "Fatalities temporally associated with ibogaine use have been reported, with cardiac events among them [2]", "Medicines that inhibit CYP2D6 can change how a person handles CYP2D6 dependent drugs, called phenoconversion [3]"], "How often people who might join ibogaine trials already take strong inhibitors, and whether genotype alone would catch it, is what the series tests.", ["Obach RS, Pablo J, Mash DC. Cytochrome P4502D6 catalyzes the O-demethylation of ibogaine to 12-hydroxyibogamine. Drug Metab Dispos 1998;26:764-768.", "Alper KR, Stajic M, Gill JR. Fatalities temporally associated with the ingestion of ibogaine. J Forensic Sci 2012;57:398-412.", "Duarte JD, et al. Clin Pharmacol Ther 2024. doi:10.1002/cpt.3351."]) }
};
function intro(sc) {
  return `<div class="intro">
    <div class="part herobox"><div class="eyebrow">Patient story, invented</div><h2 class="storytitle">${h(sc.title)}</h2><p class="lead">${h(HERO[sc.id])}</p><p class="jumpf"><button type="button" class="linkbtn" data-jump="research">Jump to the research behind this story</button></p></div>
    <div class="bridge" id="story-begins"><span class="part-label" style="color:var(--figure)">The story begins</span><h2>${h(sc.tab)}</h2><p>${h(sc.patient)}</p><p>Fictional patient, invented values. The system shown is a concept for evaluation, not a working product. Scroll to follow the chart, the scene and the draft note as the days pass.</p></div>
  </div>`;
}
function chapter(sc, i) {
  const st = sc.steps[i], last = i === sc.steps.length - 1;
  const added = sc.note.filter(n => n.at === i);
  return `<section class="chap ${st.flag ? "flagged" : ""}" aria-label="Day ${st.day}"><div class="rail"><span class="dotn">${i + 1}</span>${last ? "" : '<span class="line"></span>'}</div><div class="chap-body">
    <h3>Day ${st.day}. ${h(st.cap)}</h3>
    <div class="stage-two"><div class="panel scene">${sceneSVG(sc, st)}<div class="subtitle"><div class="cap">Day ${st.day}</div><div class="say">${h(st.say)}</div></div></div><div class="panel"><div class="panel-label">${sc.id === "ibogaine" ? "Heart tracing and drugs on one timeline" : "Kidney function, labs and drugs on one timeline"}</div><div class="chartbox">${chartSVG(sc, i)}</div></div></div>
    <div class="two"><div class="card"><span class="tag">What a time aware system would see</span><p>${h(st.sees)}</p></div><div class="card noise"><span class="tag">Signal or noise</span><p>${h(st.noise)}</p></div></div>
    ${added.length ? `<div class="added"><span class="tag">Added to the draft note</span><ul>${added.map(n => `<li>${h(n.t)} ${n.s ? `<span class="src">[${h(n.s)}]</span>` : ""}</li>`).join("")}</ul></div>` : ""}
  </div></section>`;
}

function finale(sc) {
  const r = RESEARCH[sc.id];
  return `<div class="finale"><div class="fin-note"><div class="note-top"><h3>Draft note for clinician review</h3><span class="rev">Source linked. Nothing is recorded until a clinician confirms it.</span></div><ul>${sc.note.map(n => `<li><span class="nt">${h(n.t)} ${n.s ? `<span class="src">[${h(n.s)}]</span>` : ""}</span>${n.k ? `<span class="key"><i aria-hidden="true">←</i> ${h(n.k)}</span>` : ""}</li>`).join("")}</ul><p class="keylegend">Red notes mark the point each line makes in this story.</p><p class="cert">${h(sc.cert)}</p></div>
  <p class="why">${h(sc.why)}</p>
  <div class="part researchhead" id="research"><div class="eyebrow">The research behind this story</div><h2>What is being studied</h2>
    <div class="two"><div class="card"><span class="tag">Research question</span><p>${h(r.q)}</p></div><div class="card dark"><span class="tag">Where it stands</span><p>${h(r.st)}</p></div></div>
    <p class="band lens"><b>Kidney lens.</b> ${h(LENS[sc.id])}</p>
    <div class="card"><span class="tag">AI and what it could change</span><p>${h(r.ai[0])}</p></div>
    <p class="links"><a href="${r.prog[0]}">Program: ${h(r.prog[1])}</a><a href="${r.ai[1]}">${h(r.ai[2])}</a><a href="scp.html">Signal Convergence Platform</a><a href="clinical.html">Clinical Innovation</a></p>
  </div>
  ${r.lit ? `<div class="part"><span class="part-label">What the published literature says</span>${r.lit()}</div>` : ""}
  <div class="part"><p class="band">Fictional patient, invented values. The proposed system does not diagnose and does not recommend treatment. It is not deployed and has not been clinically validated.</p><p><button type="button" class="btn" data-jump="story-begins">Back to the start of this story</button></p></div></div>`;
}
function render() {
  const sc = SC[cur];
  document.getElementById("story").innerHTML = intro(sc) + sc.steps.map((_, i) => chapter(sc, i)).join("") + finale(sc);
  document.querySelectorAll(".tab").forEach((t, i) => t.setAttribute("aria-selected", i === cur ? "true" : "false"));
  document.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => { const t = document.getElementById(b.dataset.jump); if (t) t.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); });
  document.title = sc.tab + " | Patient stories | James Green";
}
function pick(i, push) { cur = i; render(); if (push) { try { history.replaceState(null, "", "#" + SC[i].id); } catch (e) {} const top = document.getElementById("tabs"); if (top) top.scrollIntoView({ block: "start" }); } }
const tabs = document.getElementById("tabs");
SC.forEach((s, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "tab"; b.setAttribute("role", "tab"); b.textContent = s.tab; b.onclick = () => pick(i, true); tabs.appendChild(b); });
tabs.addEventListener("keydown", e => { if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return; const n = (cur + (e.key === "ArrowRight" ? 1 : SC.length - 1)) % SC.length; pick(n, true); tabs.querySelectorAll(".tab")[n].focus(); });
function fromHash() { const k = SC.findIndex(s => s.id === location.hash.replace("#", "")); pick(k >= 0 ? k : 0, false); }
window.addEventListener("hashchange", fromHash);
fromHash();
})();

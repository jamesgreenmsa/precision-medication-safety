/* Study design guide. People and coverage pathways shown are illustrations. */
// ── DATA ──────────────────────────────────────────────────────────────────────


/* ── KEY STUDIES DATA ─────────────────────────────────────── */
const STUDY_TAGS = {
  'core':    { label: 'Core Risk Evidence',       cls: 'st-core'    },
  'methods': { label: 'Methods / Ascertainment',  cls: 'st-methods' },
  'design':  { label: 'Design Precedent',         cls: 'st-design'  }
};

const STUDIES = [
  {
    id: 'vivanti2021',
    doi: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8487995/',
    program: 'asd',
    tag: 'core',
    authors: 'Vivanti G, Tao S, Lyall K, Robins DL, Shea LL.',
    year: 2021,
    journal: 'Autism Res. 2021;14(10):2189–2199.',
    title: 'The prevalence and incidence of early-onset dementia among adults with Autism Spectrum Disorder',
    headline: '~2.6× hazard ratio for incident dementia vs. general Medicaid',
    stat: '2.62',
    statLabel: 'Adjusted HR (combined ASD)',
    ref: '[6]',
    refId: 'ref-6',
    design: 'Retrospective cohort',
    data: 'Medicaid Analytic eXtract (MAX) 2008–2012',
    population: '12,648 ASD adults (mean age ~35), compared to general Medicaid population',
    outcome: 'Incident dementia ICD-9/ICD-10 codes in claims',
    keyFindings: [
      'ASD without ID: adjusted HR 1.96 (95% CI 1.69–2.28)',
      'Combined ASD (with and without ID): HR 2.62 (95% CI 2.40–2.85)',
      'Mean age at dementia diagnosis approximately 49 years'
    ],
    relevance: 'Primary source for the ~2.6× dementia hazard ratio cited throughout this document. Medicaid-based, not Medicare FFS. The general Medicaid population comparator provides a benchmark but carries different SES and disability confounding than a disability-enrolled Medicare FFS comparator.'
  },
  {
    id: 'vivanti2025',
    doi: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11696448/',
    program: 'asd',
    tag: 'core',
    authors: 'Vivanti G, Lee W, Ventimiglia J, Tao S, Lyall K, Shea LL.',
    year: 2025,
    journal: 'JAMA Netw Open. 2025;8(1):e2453691.',
    title: 'Prevalence of dementia among US adults with autism spectrum disorder',
    headline: '8.03–8.88% 3-year dementia prevalence in Medicare-Medicaid dual-enrolled ASD adults',
    stat: '8.03%',
    statLabel: '3-yr prevalence (ASD without ID)',
    ref: '[2]',
    refId: 'ref-2',
    design: 'Cross-sectional prevalence analysis',
    data: 'Medicare–Medicaid linked (dual-enrolled), 2014–2016',
    population: '114,582 autistic adults aged 30+ (dual-enrolled)',
    outcome: 'Dementia prevalence; Bynum-standard ascertainment algorithm',
    keyFindings: [
      'ASD without ID: 3-year dementia prevalence 8.03%',
      'ASD with ID: 3-year dementia prevalence 8.88%',
      'No non-ASD comparison group — cannot estimate relative risk independently'
    ],
    relevance: 'Large-scale dual-enrolled Medicare–Medicaid cohort providing direct ascertainment and pool-size precedent. Does NOT provide a relative risk estimate (no comparison group). Key for ASD identification methods and outcome coding in dual-enrolled populations.'
  },
  {
    id: 'nikahd2026',
    doi: 'https://doi.org/10.1093/ageing/afag015',
    program: 'asd',
    tag: 'design',
    authors: 'Nikahd M, Hyer M, Wolf B, et al.',
    year: 2026,
    journal: 'Age Ageing. 2026;55(2):afag015.',
    title: 'Risk of dementia and related neurocognitive disorders among autistic and non-autistic older adults',
    headline: 'Adjusted SHR 1.20 for neurocognitive disorders; SHR 1.46 for ASD+ID',
    stat: '1.20',
    statLabel: 'Adjusted SHR (ASD vs. non-ASD controls, 65+)',
    ref: '[9]',
    refId: 'ref-9',
    design: 'Matched retrospective cohort (Fine–Gray competing risks)',
    data: 'Medicare FFS 2013–2021',
    population: '9,201 autistic adults aged 65+ matched 1:2 to 18,356 non-autistic controls',
    outcome: 'Incident neurocognitive disorders (dementia and MCI)',
    keyFindings: [
      'Overall adjusted SHR 1.20 for any neurocognitive disorder',
      'SHR 1.46 (95% CI 1.36–1.57) for ASD with intellectual disability',
      'Age-enrolled Medicare comparison (65+) — demonstrates feasibility of that design'
    ],
    relevance: 'Establishes that a matched Medicare (65+) comparison can yield valid dementia risk estimates for autistic older adults. Published precedent for an age 65+ non-ASD comparator design. Note that Medicare enrollment at 65+ includes both age-entitled and disability-entitled beneficiaries; the comparator population in this study is not exclusively age-entitled. The lower SHR vs. Vivanti 2021 likely reflects the older enrollment age and the narrower comparator structure.'
  },
  {
    id: 'karolinska2025',
    doi: 'https://doi.org/10.1038/s41380-025-03045-6',
    program: 'asd',
    tag: 'core',
    authors: 'Chang Z, Yao H, Sun S, et al.',
    year: 2025,
    journal: 'Mol Psychiatry. 2025. PMC12436158.',
    title: 'Association between autism and dementia across generations: evidence from a family study of the Swedish population',
    headline: 'Familial co-aggregation across generations: relatives of autistic individuals have elevated dementia risk (Swedish national registries)',
    stat: '—',
    statLabel: 'International registry validation',
    ref: '[7]',
    refId: 'ref-7',
    design: 'Population-based family study',
    data: 'Swedish national registries (complete-coverage)',
    population: 'Full Swedish population; multi-generation linkage',
    outcome: 'Dementia diagnosis in individuals with autism and their relatives',
    keyFindings: [
      'Autism associated with elevated dementia risk in the autistic individuals',
      'Association extends across generations (family-based evidence)',
      'Supports biological rather than purely ascertainment-based explanation for the association'
    ],
    relevance: 'Familial co-aggregation design: elevated dementia risk in relatives of autistic individuals, not a direct ASD-versus-non-ASD incidence comparison. The complete-coverage Swedish registries avoid enrollment-gap bias. Supports a biological or shared familial liability explanation for the ASD–dementia association, complementing direct-comparison US Medicare findings.'
  },
  {
    id: 'dream2025',
    doi: 'https://doi.org/10.1002/cpt.3583',
    program: 'both',
    tag: 'design',
    authors: 'Desai RJ, Varma VR, Mahesri M, Lee SB, Freedman A, Gerhard T, et al.',
    year: 2025,
    journal: 'Clin Pharmacol Ther. 2025;117(4):1039–1050.',
    title: 'Population-based validation results from the Drug Repurposing for Effective Alzheimer\'s Medicines (DREAM) study',
    headline: 'Medicare FFS pharmacoepi design for ADRD outcome using ICD-10 claims',
    stat: '—',
    statLabel: 'Methods precedent for this study',
    ref: '[5]',
    refId: 'ref-5',
    design: 'Active comparator new user cohort (Medicare FFS)',
    data: 'Medicare FFS Parts A/B; ICD-10 era',
    population: 'Medicare FFS beneficiaries; drug initiators vs. active comparator',
    outcome: 'ADRD: 1 inpatient or 2 outpatient/carrier claims (no Part D component)',
    keyFindings: [
      'Demonstrates ADRD outcome ascertainment using ICD-10 diagnosis codes in Medicare Parts A/B',
      'Structurally similar to Bynum-standard (no Part D medication component)'
    ],
    relevance: 'A published Medicare FFS study of ADRD outcomes. The outcome ascertainment approach (1 inpatient or 2 outpatient claims; no Part D) is structurally similar to Bynum-standard and provides a published precedent for the proposed analysis design. Exact qualifying code lists and observation windows need to be reconciled with Bynum.'
  },
  {
    id: 'burke2014',
    program: 'asd',
    tag: 'methods',
    authors: 'Burke JP, Jain A, Yang W, et al.',
    year: 2014,
    journal: 'Autism. 2014;18(3):321–330.',
    title: 'Does a claims diagnosis of autism mean a true case?',
    headline: 'PPV 87.4% for ≥2 ASD claims on separate dates (pediatric Medicaid validation)',
    stat: '87.4%',
    statLabel: 'Positive predictive value (≥2 claims)',
    ref: '[1]',
    refId: 'ref-1',
    design: 'Diagnostic validation study (claims vs. EMR)',
    data: 'Medicaid claims linked to electronic medical records',
    population: 'Pediatric Medicaid enrollees with ASD diagnosis codes',
    outcome: 'PPV of claims-based ASD ascertainment vs. clinical EMR confirmation',
    keyFindings: [
      'Single ASD claim: PPV substantially lower than 2-claim approach',
      '≥2 claims on separate dates: PPV 87.4%',
      'Foundational validation for the two-claim ASD ascertainment approach',
      'Note: 30-day minimum interval between claims is a proposed operational requirement not explicitly specified in Burke 2014'
    ],
    relevance: 'Primary validation source for the two-claim ASD ascertainment approach used in this study. PPV of 87.4% represents the benchmark for cohort entry definition. The specific 30-day minimum separation between qualifying claims is a proposed operational requirement that should be confirmed against a published source.'
  },
  {
    id: 'mccarthy2022',
    doi: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9159657/',
    program: 'asd',
    tag: 'methods',
    authors: 'McCarthy EP, Chang CH, Tilton N, Kabeto MU, Langa KM, Bynum JPW.',
    year: 2022,
    journal: 'J Gerontol A. 2022;77(6):1261–1271.',
    title: 'Validation of claims algorithms to identify Alzheimer\'s disease and related dementias',
    headline: 'Validation of Bynum-standard ADRD ascertainment in Medicare Parts A/B claims',
    stat: '—',
    statLabel: 'Bynum algorithm validation',
    ref: '[4]',
    refId: 'ref-4',
    design: 'Algorithm validation study',
    data: 'Medicare FFS Parts A/B linked to clinical assessments',
    population: 'Medicare FFS beneficiaries (ICD-10 era, primarily)',
    outcome: 'ADRD diagnosis via claims vs. clinical reference standard',
    keyFindings: [
      'Validates Bynum-standard: qualifying ADRD codes in Parts A/B FFS claims only',
      'Path A: ≥1 inpatient, SNF, home health, or hospice claim',
      'Path B: ≥2 carrier or outpatient claims at least 7 days apart',
      'Part D medication claims not included in the Bynum algorithm'
    ],
    relevance: 'With Grodstein et al. 2022, constitutes the primary validation basis for Bynum-standard ADRD outcome ascertainment in this study. Confirms that the algorithm performs in ICD-10-era data, the relevant era for the proposed analysis.'
  },
  {
    id: 'grodstein2022',
    doi: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9159666/',
    program: 'asd',
    tag: 'methods',
    authors: 'Grodstein F, Chang C-H, Capuano AW, Power MC, Marquez DX, Barnes LL, Bennett DA, James BD, Bynum JPW.',
    year: 2022,
    journal: 'J Gerontol A. 2022;77(6):1272–1278.',
    title: 'Identification of dementia in recent Medicare claims data, compared with rigorous clinical assessments',
    headline: 'ICD-10-era claims validation of Bynum ADRD algorithm vs. clinical assessment',
    stat: '—',
    statLabel: 'Bynum algorithm ICD-10 validation',
    ref: '[3]',
    refId: 'ref-3',
    design: 'Algorithm validation study',
    data: 'Medicare FFS Parts A/B (ICD-10 era)',
    population: 'Medicare FFS beneficiaries evaluated against rigorous clinical assessment',
    outcome: 'ADRD ascertainment accuracy (Bynum-standard codes in Parts A/B only)',
    keyFindings: [
      'Bynum-standard performance confirmed in predominantly ICD-10-era claims',
      'Parts A/B FFS claims only — Part D medication claims not included',
      'High specificity for clinical dementia diagnosis'
    ],
    relevance: 'Second primary validation study for Bynum-standard outcome ascertainment, using ICD-10-era data directly relevant to the proposed analysis period (2015+). Together with McCarthy et al. 2022, supports the ADRD outcome definition.'
  }
];

const PATIENTS = [
  {
    label: 'Classic autism (F84.0)',
    sub:   'Disability pathway',
    segs: [
      { s: 0,  e: 26, cls: 'src-med',  tip: 'Medicaid via SSI / HCBS waiver' },
      { s: 26, e: 80, cls: 'src-dual', tip: 'Dual enrolled: Medicare FFS + Medicaid' }
    ],
    info: '<b>Classic autism (F84.0) — disability pathway</b>Enters Medicaid in childhood via SSI. Following SSDI award and the 24-month Medicare waiting period, this patient becomes dual-enrolled at approximately age 26.<sup><a class="cref" href="#ref-12">[12]</a></sup> Medicare FFS can provide an important later-adulthood observation window if FFS eligibility remains continuous. This is one illustrative pathway for ASD adults with disability-related Medicare entitlement.<br><br><b>Data source comparison:</b> <i>Medicare FFS only</i> — this patient is still fully captured from age 26 onward; dual enrollees appear in Part A and B claims just like FFS-only beneficiaries. The Medicaid childhood years (ages 0 to 26) are invisible, but the entire dementia risk window is covered. <i>Medicaid only</i> — visible through childhood and retained during dual enrollment, but Medicaid claims are secondary payer for most services, limiting clinical detail. <i>MarketScan only</i> — never observable; this patient never holds commercial insurance.'
  },
  {
    label: 'Asperger syndrome (F84.5)',
    sub:   'Maintained employment',
    segs: [
      { s: 0,  e: 22, cls: 'src-med', tip: 'Medicaid / CHIP (childhood)' },
      { s: 22, e: 56, cls: 'src-com', tip: 'Commercial insurance / MarketScan (employed)' },
      { s: 56, e: 65, cls: 'src-gap', tip: 'Coverage gap or transitional SSDI' },
      { s: 65, e: 80, cls: 'src-ffs', tip: 'Medicare FFS (age-enrolled at 65)' }
    ],
    info: '<b>Asperger syndrome (F84.5) — maintained employment</b>Higher-functioning adults who sustain employment into their 50s appear in MarketScan but exit commercial coverage when they leave the workforce around age 56, precisely when dementia risk begins rising. Medicare FFS only captures this group from age 65, providing 15 years of follow-up. This illustrates the critical limitation of MarketScan-only analyses for an ADRD outcome: the data source loses patients at the most important inflection point in their risk trajectory. The F84.5 coding share has been declining post-DSM-5 (2013)<sup><a class="cref" href="#ref-23">[23]</a></sup> as clinicians transition to F84.0.<br><br><b>Data source comparison:</b> <i>Medicare FFS only</i> — visible from age 65 onward, but with no prior ASD claims history from the commercial period; identification depends on receiving an F84.x code after Medicare enrollment. The full early dementia risk window (ages 56 to 65) is missed entirely. <i>MarketScan only</i> — the worst fit: captures ages 22 to 56 but loses this patient at exactly the moment dementia risk begins rising, making an ADRD outcome analysis essentially impossible. <i>Medicaid only</i> — visible in childhood (ages 0 to 22), then lost when commercial coverage begins.'
  },
  {
    label: 'ASD + intellectual disability',
    sub:   'Disability pathway',
    segs: [
      { s: 0,  e: 28, cls: 'src-med',  tip: 'Medicaid via SSI / HCBS DD waiver' },
      { s: 28, e: 80, cls: 'src-dual', tip: 'Dual enrolled: Medicare FFS + Medicaid' }
    ],
    info: '<b>ASD + intellectual disability — disability pathway</b>Similar trajectory to F84.0. HCBS developmental disability waivers often delay the formal SSDI application because state Medicaid provides equivalent support earlier. When SSDI is awarded and the 24-month wait completes, Medicare dual enrollment begins, and later-adulthood claims can be observable in FFS if that coverage persists. Down syndrome (Q90.x) is typically excluded from this cohort given its independent and substantially earlier dementia risk trajectory.<sup><a class="cref" href="#ref-19">[19]</a></sup><br><br><b>Data source comparison:</b> <i>Medicare FFS only</i> — fully captured from dual enrollment onward (approximately age 28); later-adulthood FFS observation can be available if enrollment persists. Earlier Medicaid-only history may not be visible and could affect baseline disease classification. <i>Medicaid only</i> — continuous coverage from childhood through dual enrollment, but limited to secondary-payer claims during the Medicare period. <i>MarketScan only</i> — never observable; competitive employment is uncommon in this group and commercial insurance is rarely held.'
  },
  {
    label: 'Late-diagnosed ASD',
    sub:   'First diagnosis age 40+',
    segs: [
      { s: 0,  e: 65, cls: 'src-com', tip: 'Commercial insurance (pre-diagnosis career)' },
      { s: 65, e: 80, cls: 'src-ffs', tip: 'Medicare FFS (age-enrolled at 65)' }
    ],
    info: '<b>Late-diagnosed ASD — first diagnosis at age 40 or later</b>Adults not identified as ASD until mid-life appear exclusively in commercial databases prior to age 65, with no ASD claims history in Medicare. Only 15 years of FFS follow-up are available, and the pre-Medicare ASD history is entirely absent from claims. This group is scientifically important but hardest to study in Medicare FFS. The 2-claim ascertainment window (F84.x codes at least 30 days apart) partially addresses this by not requiring a long prior claims history.<br><br><b>Data source comparison:</b> <i>Medicare FFS only</i> — captures ages 65 to 80, but with no prior ASD claims to anchor the ascertainment window, this patient may go unidentified unless an F84.x code appears after Medicare enrollment. The earliest dementia risk years (ages 40 to 65) are entirely missing. <i>MarketScan only</i> — covers the pre-diagnosis and early post-diagnosis career years but loses the patient at age 65, missing the period of highest dementia risk. Neither source alone is sufficient; a linked or complementary design would be needed to follow this group across the full risk window.'
  },
  {
    label: 'Nordic registry',
    sub:   'Population-based (comparator)',
    segs: [
      { s: 0, e: 80, cls: 'src-nor', tip: 'Population registry: birth to death, complete coverage' }
    ],
    info: '<b>Nordic population registry — international comparator</b>Complete birth-to-death coverage with no administrative enrollment gaps. ASD is ascertained from childhood clinical records, not insurance claims; no age truncation. The wider collaboration includes a study in the <b>Swedish national registers</b><sup><a href="#ref-7" class="cref">[7]</a></sup>. A 2025 <em>Molecular Psychiatry</em> paper from the Swedish registry documents the autism–dementia association across generations using family-based methods (doi:10.1038/s41380-025-03045-6; PMC12436158). Such registers serve as an external validity check on United States claims analyses — not as the primary analytic dataset.<br><br><b>Data source comparison:</b> <i>Medicare FFS only</i> — not applicable; these patients are never in US administrative data. The registry arms serve as population-level benchmarks: because every ASD individual is captured from birth regardless of insurance status, they provide an estimate of the true incidence and dementia rate unaffected by claims-based selection. Differences between the US Medicare findings and registry findings will help quantify how much administrative data coverage gaps bias the US estimates.'
  }
];

const COMPARISONS = [
  {
    name: 'Non-ASD disability-enrolled',
    badge: 'MEDICARE COMPARATOR OPTION', bcls: 'b-p',
    n: 'Estimated pool: 8.7 to 8.9 million<sup><a href="#ref-8" class="cref">[8]</a><a href="#ref-12" class="cref">[12]</a></sup>',
    scores: { 'Pool size': 5, 'Pathway match': 5, 'SES match': 3, 'Literature precedent': 4, 'Comorbidity control': 4 },
    pros: [
      'Shares the disability entitlement route into Medicare with ASD beneficiaries who enter that way. Feasibility item: estimate the share of the eligible Medicare ASD cohort entering through disability entitlement and assess the available comparator pool',
      'Large pool supports 1:10 matching ratios or propensity score weighting across all ASD subgroups',
      'Controls for the disability selection effect on health trajectory, healthcare utilization, and longevity'
    ],
    cons: [
      'Heterogeneous disability mix (musculoskeletal, psychiatric, cardiovascular) requires careful exclusion criteria',
      'Must exclude individuals with other developmental disabilities (ASD, ID, CP) to avoid group contamination',
      'SES distribution is broader than the ASD group; inverse probability weighting or regression adjustment required'
    ]
  },
  {
    name: 'Non-ASD dual-enrolled',
    badge: 'ALTERNATIVE', bcls: 'b-s',
    n: 'Estimated pool: 11.5 to 12 million<sup><a href="#ref-17" class="cref">[17]</a></sup>',
    scores: { 'Pool size': 5, 'Pathway match': 4, 'SES match': 5, 'Literature precedent': 3, 'Comorbidity control': 4 },
    pros: [
      'Best SES match for the dual-enrolled ASD subgroup — shared Medicaid eligibility status directly equates access and income tier',
      'Largest available pool in Medicare FFS; ample headroom for high matching ratios',
      'Controls for Medicaid benefit coverage, which affects preventive care, medication access, and institutional care placement'
    ],
    cons: [
      'Analytically restricts the ASD exposure group to dual-enrolled only, excluding Medicare-only ASD adults and reducing the primary cohort size',
      'Dual-enrollment status varies substantially by state Medicaid policy, waiver availability, and managed care arrangements<sup><a href="#ref-17" class="cref">[17]</a></sup>',
      'Less precedent in the ASD-ADRD literature than the broader disability-enrolled comparison'
    ]
  },
  {
    name: 'ADHD without ASD',
    badge: null, bcls: null,
    n: 'Pool size to be established from the data',
    scores: { 'Pool size': 2, 'Pathway match': 3, 'SES match': 2, 'Literature precedent': 2, 'Comorbidity control': 3 },
    pros: [
      'Controls for attention dysregulation and executive function deficits without the autism-specific social and sensory biology',
      'A subset of ADHD adults follows SSDI enrollment pathways similar to ASD, providing some pathway alignment',
      'Comparator pool defined by F90.x claims; separated from the ASD cohort by excluding any beneficiary with an F84.x co-diagnosis (with a stated lookback window)'
    ],
    cons: [
      'Substantially smaller pool; matching feasibility depends heavily on the size of the primary ASD cohort',
      'ADHD carries its own elevated dementia risk trajectory, making it a biased rather than neutral reference group for ADRD outcomes<sup><a href="#ref-20" class="cref">[20]</a></sup>',
      'Not an established standard comparison in the ASD-dementia literature; would require reviewers to accept a novel design choice'
    ]
  },
  {
    name: 'Intellectual disability without ASD',
    badge: null, bcls: null,
    n: 'Pool size to be established from the data',
    scores: { 'Pool size': 2, 'Pathway match': 3, 'SES match': 3, 'Literature precedent': 3, 'Comorbidity control': 3 },
    pros: [
      'Controls for the cognitive impairment pathway to Medicare without including autism-specific neurobiological pathways',
      'Similar SSDI and HCBS Medicaid enrollment trajectories to the ASD population',
      'Used as an active comparison group in several prior ASD health outcomes studies; some reviewer familiarity<sup><a href="#ref-6" class="cref">[6]</a></sup>'
    ],
    cons: [
      'Intellectual disability carries its own substantially elevated dementia risk, confounding any ADRD outcome comparison',
      'Down syndrome (Q90.x) must be separately excluded, further reducing the usable comparison pool<sup><a href="#ref-19" class="cref">[19]</a></sup>',
      'Cannot serve as a neutral reference population for ADRD incidence without extensive stratification that may not fully resolve the confound'
    ]
  },
  {
    name: 'Age-enrolled non-ASD (65+)',
    badge: 'ALTERNATIVE ESTIMAND', bcls: 'b-s',
    n: 'Estimated pool: 25 million<sup><a href="#ref-8" class="cref">[8]</a></sup>',
    scores: { 'Pool size': 5, 'Pathway match': 1, 'SES match': 1, 'Literature precedent': 5, 'Comorbidity control': 2 },
    pros: [
      'Largest available pool in all of Medicare; no feasibility constraints for any matching design',
      'The standard reference population in virtually all Medicare dementia incidence and ADRD prevalence literature',
      'Nikahd et al. (2026) demonstrates that a matched Medicare older-adult comparison yields valid dementia risk estimates for ASD adults aged 65+ (adjusted SHR 1.20 overall; SHR 1.46 for ASD+ID), establishing published precedent for this design<sup><a href="#ref-9" class="cref">[9]</a></sup>',
      'Fully validated for ADRD ascertainment using the Bynum algorithm across multiple prior publications<sup><a href="#ref-2" class="cref">[2]</a><a href="#ref-3" class="cref">[3]</a><a href="#ref-4" class="cref">[4]</a></sup>'
    ],
    cons: [
      'Fundamentally different enrollment pathway: aged in at 65 versus disability-SSDI pathway for ASD, creating near-unmatchable structural confounding',
      'Very different lifetime SES, employment history, prior morbidity burden, and healthcare utilization trajectory from the ASD cohort',
      'Cannot be defended as a primary comparison without extensive multivariable adjustment that reviewers will likely find insufficient to resolve the pathway confound'
    ]
  }
];

// ── BUILD SVG GANTT ────────────────────────────────────────────────────────────
(function buildGantt() {
  const NS = 'http://www.w3.org/2000/svg';
  const W = 860, H = 312;
  const ML = 196, MR = 24, MT = 52, MB = 30;
  const PW = W - ML - MR;   // 640
  const PH = H - MT - MB;   // 230
  const AGE_MAX = 80;
  const SC = PW / AGE_MAX;  // 8 px/year
  const ROW_H = PH / PATIENTS.length; // 46
  const BAR_H = 22;
  const BP = (ROW_H - BAR_H) / 2;    // 12

  function ax(a) { return ML + a * SC; }
  function ry(r) { return MT + r * ROW_H; }

  function mk(tag, attrs, cls) {
    const e = document.createElementNS(NS, tag);
    if (cls) e.setAttribute('class', cls);
    Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, String(v)));
    return e;
  }

  const svg = document.getElementById('gantt');

  // Defs: dementia risk gradient
  const defs = mk('defs');
  const lg = mk('linearGradient', { id: 'drisk', x1: '0', x2: '1', y1: '0', y2: '0' });
  const s0 = mk('stop', { offset: '0%', 'stop-color': '#B41E1E', 'stop-opacity': '0.04' });
  const s1 = mk('stop', { offset: '100%', 'stop-color': '#B41E1E', 'stop-opacity': '0.22' });
  lg.append(s0, s1);
  defs.appendChild(lg);
  svg.appendChild(defs);

  // Axis ticks and labels
  [0, 10, 20, 30, 40, 50, 60, 70, 80].forEach(age => {
    const x = ax(age);
    svg.appendChild(mk('line', { x1: x, y1: MT, x2: x, y2: MT + PH, 'stroke-dasharray': '2,3', 'stroke-width': '1' }, 'gtick'));
    const t = mk('text', { x, y: MT - 7, 'text-anchor': 'middle', 'font-size': '10' }, 'gaxis');
    t.textContent = age === 0 ? 'Age 0' : age;
    svg.appendChild(t);
  });

  // Dementia risk overlay (50-80)
  const rx = ax(50), rw = ax(80) - ax(50);
  svg.appendChild(mk('rect', { x: rx, y: MT, width: rw, height: PH, fill: 'url(#drisk)' }));

  // Vertical boundary line at age 50
  const rvl = mk('line', { x1: rx, y1: MT - 18, x2: rx, y2: MT + PH, stroke: '#B41E1E', 'stroke-width': '1.5', 'stroke-dasharray': '4,3', opacity: '0.7' });
  svg.appendChild(rvl);

  // Risk window label — inside chart, top-right of shaded zone
  const rlBg = mk('rect', { x: rx + 6, y: MT + 5, width: rw - 10, height: 22, rx: '3', fill: '#B41E1E', opacity: '0.08' });
  svg.appendChild(rlBg);
  const rl = mk('text', { x: rx + rw / 2, y: MT + 20, 'text-anchor': 'middle', 'font-size': '11', 'font-weight': '600', fill: '#9B1B1B', opacity: '0.9' });
  rl.textContent = 'Illustrative later-adulthood risk';
  svg.appendChild(rl);

  // Event markers: age 18, 26, 65
  [{age:18,lbl:'18'},{age:26,lbl:'26'},{age:65,lbl:'65'}].forEach(ev => {
    const x = ax(ev.age);
    svg.appendChild(mk('line', { x1: x, y1: MT - 14, x2: x, y2: MT + PH, 'stroke-dasharray': '4,3', 'stroke-width': '1.5' }, 'gevent'));
    const t = mk('text', { x, y: MT - 16, 'text-anchor': 'middle', 'font-size': '9.5', 'font-weight': '600' }, 'gevent-l');
    t.textContent = ev.lbl;
    svg.appendChild(t);
  });

  // Rows
  const panel = document.getElementById('gpanel');
  let selRow = -1;
  const hits = [];

  PATIENTS.forEach((pt, i) => {
    const ry0 = ry(i);
    const barY = ry0 + BP;

    // Coverage bars
    pt.segs.forEach(seg => {
      const bx = ax(seg.s), bw = ax(seg.e) - ax(seg.s);
      svg.appendChild(mk('rect', { x: bx, y: barY, width: bw, height: BAR_H, rx: '3' }, seg.cls));
    });

    // Row labels
    const lx = ML - 8, ly = ry0 + ROW_H / 2;
    const lt = mk('text', { x: lx, y: ly - 5, 'text-anchor': 'end', 'font-size': '11', 'font-weight': '600' }, 'glabel');
    lt.textContent = pt.label;
    svg.appendChild(lt);
    const ls = mk('text', { x: lx, y: ly + 8, 'text-anchor': 'end', 'font-size': '10', 'font-style': 'italic' }, 'gsublabel');
    ls.textContent = pt.sub;
    svg.appendChild(ls);

    // Hit area
    const hit = mk('rect', { x: 0, y: ry0, width: W, height: ROW_H, tabindex: '0', role: 'button' }, 'ghit');
    hit.setAttribute('aria-label', pt.label + ': click for details');
    hit.addEventListener('click', () => toggleRow(i));
    hit.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleRow(i); } });
    svg.appendChild(hit);
    hits.push(hit);
  });

  function toggleRow(i) {
    if (selRow === i) {
      selRow = -1;
      hits.forEach(h => h.classList.remove('sel'));
      panel.className = 'gpanel hint';
      panel.innerHTML = 'Click a row to see details about that patient archetype and its implications for the analysis';
    } else {
      selRow = i;
      hits.forEach((h, j) => h.classList.toggle('sel', j === i));
      panel.className = 'gpanel';
      panel.innerHTML = PATIENTS[i].info;
    }
  }
})();

// ── BUILD COMPARISON CARDS ─────────────────────────────────────────────────────
(function buildCards() {
  const DIMS = ['Pool size', 'Pathway match', 'SES match', 'Literature precedent', 'Comorbidity control'];

  function scoreColor(v) {
    return v >= 4 ? 'var(--hi-g)' : v === 3 ? 'var(--hi-a)' : 'var(--hi-r)';
  }

  function dots(val) {
    const col = scoreColor(val);
    return '<span class="dots">' +
      Array.from({length: 5}, (_, i) =>
        `<span class="d${i < val ? ' f' : ''}" style="color:${col}"></span>`
      ).join('') + '</span>';
  }

  const grid = document.getElementById('cards-grid');

  COMPARISONS.forEach((cmp, ci) => {
    const card = document.createElement('div');
    card.className = 'ccard';
    const badgeHtml = cmp.badge
      ? `<span class="badge ${cmp.bcls}">${cmp.badge}</span>`
      : '';

    const scoresHtml = DIMS.map(d =>
      `<div class="srow"><span class="srow-lbl">${d}</span>${dots(cmp.scores[d])}</div>`
    ).join('');

    const prosHtml = cmp.pros.map(p => `<li>${p}</li>`).join('');
    const consHtml = cmp.cons.map(c => `<li>${c}</li>`).join('');

    card.innerHTML = `
      <div class="ccard-left">
        <div>
          <div class="ccard-row">
            <span class="ccard-name">${cmp.name}</span>
            ${badgeHtml}
          </div>
          <div class="ccard-n">${cmp.n}</div>
        </div>
        <div class="scores">${scoresHtml}</div>
      </div>
      <div class="ccard-right">
        <div class="pc pros"><h4>Pros</h4><ul>${prosHtml}</ul></div>
        <div class="pc cons"><h4>Cons</h4><ul>${consHtml}</ul></div>
      </div>`;


    grid.appendChild(card);
  });
})();

// ── NAVIGATION: tabbed views, disclosure, mobile menu ──────────────────────────
(function siteNav() {
  const nav = document.getElementById('top-nav');
  const hdr = document.querySelector('.hdr');
  const menuBtn = document.getElementById('nav-menu-btn');
  const dd = document.getElementById('nav-dd');
  const ddBtn = document.getElementById('nav-dd-btn');
  const ddList = document.getElementById('nav-dd-list');
  const tops = [...nav.querySelectorAll('[data-nav]')];
  const subs = [...ddList.querySelectorAll('a')];
  const secs = [...document.querySelectorAll('section[id]')];
  // Each section belongs to one view. Only the current view is on screen.
  const VIEW = {
    'overview': 'overview',
    'story': 'story', 'story-implications': 'story', 'timeline': 'story',
    'sweden': 'sweden', 'population': 'population', 'comparison': 'comparison', 'approach': 'approach', 'decisions': 'decisions',
    'studies': 'studies', 'refs': 'studies'
  };
  const TOP = { overview: 'overview', story: 'story', studies: 'studies',
    sweden: 'design', population: 'design', comparison: 'design', approach: 'design', decisions: 'design' };
  const mq = window.matchMedia('(max-width:640px)');
  const menuOpen = () => nav.classList.contains('menu-open');
  let curView = null;
  const LABEL = { overview: 'Why this study', story: 'Coverage pathways', sweden: 'U.S.–Sweden comparison',
    population: 'U.S. population', comparison: 'Comparators', approach: 'ADRD methods', decisions: 'Decisions',
    studies: 'Evidence library' };
  const bar = document.getElementById('backbar');
  const backLink = document.getElementById('backlink');
  const backLabel = document.getElementById('backlabel');
  let trail = [];   // places the reader left by following a link inside the content
  function showBack() {
    const p = trail[trail.length - 1];
    bar.hidden = !p;
    bar.style.top = nav.offsetHeight + 'px';
    if (!p) return;
    backLabel.textContent = p.view === curView ? 'Back to where you were' : 'Back to ' + LABEL[p.view];
    backLink.setAttribute('href', p.hash);
  }

  function setDD(open) {
    ddList.hidden = !open;
    ddBtn.setAttribute('aria-expanded', String(open));
    ddBtn.querySelector('.nav-caret').textContent = open ? '▴' : '▾';
  }
  function setMenu(open) {
    nav.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.querySelector('.nav-caret').textContent = open ? '▴' : '▾';
    if (mq.matches) setDD(open);
  }

  function route() {
    let el = null;
    if (location.hash.length > 1) {
      try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { el = null; }
    }
    let sec = el ? el.closest('section[id]') : null;
    if (!sec || !VIEW[sec.id]) { sec = secs[0]; el = null; }
    const view = VIEW[sec.id];
    curView = view;
    secs.forEach(s => { s.hidden = VIEW[s.id] !== view; });
    const first = secs.find(s => VIEW[s.id] === view);
    tops.forEach(t => {
      const on = t.dataset.nav === TOP[view];
      t.classList.toggle('active', on);
      if (t.tagName === 'A') { if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); }
    });
    subs.forEach(a => {
      if (a.getAttribute('href') === '#' + view) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (!el || el === first) {
      // Start of a view: leave the page where it is unless the reader has
      // scrolled past the title band, then bring the new view to the top.
      const top = hdr ? hdr.offsetHeight : 0;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'instant' });
    } else {
      showBack();
      const y = el.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - (bar.hidden ? 0 : bar.offsetHeight) - 16;
      window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
    }
    showBack();
    // Let scroll-driven tools (guided story) re-measure now that they are visible.
    window.dispatchEvent(new Event('scroll'));
  }

  ddBtn.addEventListener('click', () => setDD(ddList.hidden));
  menuBtn.addEventListener('click', () => setMenu(!menuOpen()));
  document.addEventListener('click', e => {
    const a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (a && a.getAttribute('href').length > 1 && !e.defaultPrevented &&
        !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      const h = a.getAttribute('href');
      const here = { hash: location.hash.length > 1 ? location.hash : '#overview', y: window.scrollY, view: curView };
      let restore = null;
      if (a === backLink) { restore = trail.pop() || null; }
      else if (nav.contains(a)) { trail = []; }
      else { trail.push(here); }
      if (location.hash !== h) history.pushState(null, '', h);
      setDD(false); setMenu(false);
      route();
      if (restore) window.scrollTo({ top: restore.y, behavior: 'instant' });
      else if (trail.length && trail[trail.length - 1] === here && curView === here.view &&
               Math.abs(window.scrollY - here.y) < window.innerHeight * 0.5) { trail.pop(); showBack(); }
      window.dispatchEvent(new Event('scroll'));
      return;
    }
    if (nav.contains(e.target)) { if (!mq.matches && !dd.contains(e.target)) setDD(false); return; }
    setDD(false); setMenu(false);
  });
  document.addEventListener('focusin', e => {
    if (!mq.matches && !ddList.hidden && !dd.contains(e.target)) setDD(false);
    if (mq.matches && menuOpen() && !nav.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (mq.matches && menuOpen()) { setMenu(false); menuBtn.focus(); }
    else if (!ddList.hidden) { setDD(false); ddBtn.focus(); }
  });
  mq.addEventListener('change', () => { setMenu(false); setDD(false); showBack(); });
  window.addEventListener('resize', showBack, { passive: true });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('popstate', () => { trail = []; route(); });
  document.addEventListener('DOMContentLoaded', route);
  window.addEventListener('load', route);
  route();
})();

/* ── RENDER KEY STUDIES ─────────────────────────────────────── */
(function(){
  const tagMeta = STUDY_TAGS;

  // Build legend
  const leg = document.getElementById('studies-legend');
  if (leg) {
    Object.values(tagMeta).forEach(t => {
      const s = document.createElement('span');
      s.className = t.cls; s.textContent = t.label;
      leg.appendChild(s);
    });
  }

  const grid = document.getElementById('studies-grid');
  if (!grid) return;

  STUDIES.forEach(st => {
    const tm = tagMeta[st.tag];
    const card = document.createElement('div');
    card.className = 'study-card';
    card.id = 'sc-' + st.id;
    card.dataset.program = st.program || 'asd';

    const findingsList = st.keyFindings.map(f => `<li>${f}</li>`).join('');
    const doiLink = st.doi ? `<a href="${st.doi}" target="_blank" rel="noopener" class="sc-ref-link">Full text / DOI ↗</a>` : '';
    const refLink = st.refId
      ? `<a href="#${st.refId}" class="sc-ref-link">Reference ${st.ref} in this document ↗</a>${doiLink ? ' &nbsp;|&nbsp; ' + doiLink : ''}`
      : (doiLink || '<em>Not in current reference list</em>');

    card.innerHTML = `
      <div class="sc-head">
        <span class="sc-tag ${tm.cls}">${tm.label}</span>
        <div class="sc-stat-row">
          <div class="sc-stat-val">${st.stat}</div>
          <div class="sc-stat-lbl">${st.statLabel}</div>
        </div>
        <div class="sc-title">${st.authors} ${st.year}</div>
        <div class="sc-meta">${st.journal}</div>
      </div>
      <button class="sc-expand-btn" aria-expanded="false" aria-controls="det-${st.id}">
        <span>${st.headline}</span>
        <span class="sc-chevron">▼</span>
      </button>
      <div class="sc-detail" id="det-${st.id}" role="region">
        <h4>Study Design</h4>
        <div class="sc-design-row">
          <div class="sc-design-item"><label>Design</label><span>${st.design}</span></div>
          <div class="sc-design-item"><label>Data</label><span>${st.data}</span></div>
          <div class="sc-design-item"><label>Population</label><span>${st.population}</span></div>
          <div class="sc-design-item"><label>Outcome</label><span>${st.outcome}</span></div>
        </div>
        <h4>Key Findings</h4>
        <ul>${findingsList}</ul>
        ${st.limitations ? `<h4>Limitations</h4><p>${st.limitations}</p>` : ''}
        <h4>Relevance to This Study</h4>
        <p class="sc-relevance">${st.relevance}</p>
        <p style="margin-top:8px;">${refLink}</p>
      </div>`;

    const btn = card.querySelector('.sc-expand-btn');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    card.addEventListener('click', () => {
      const open = card.classList.toggle('open');
      card.querySelector('.sc-expand-btn').setAttribute('aria-expanded', open);
    });

    grid.appendChild(card);
  });
})();

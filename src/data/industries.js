export const INDUSTRIES = [
  {
    slug: 'healthcare', code: 'HC', name: 'Healthcare', bg: '#005a68', deep: '#01242b', accent: '#2dd4bf',
    image: 'assets/healthcare.png', line1: 'Health', line2: 'care.', tagline: "Care that can't wait",
    description: 'Clinical and allied health professionals ready for acute care, outpatient clinics, and health systems where continuity of patient care matters every hour.',
    macroWord: 'clinical continuity.',
    macroDesc: 'Credentialed clinicians and allied health specialists screened for acute care, outpatient clinics, and health systems.',
    sideLine1: 'Bedside ready,', sideLine2: 'every shift.',
    intro: 'Healthcare teams operate under constant clinical demand. Lumora connects hospitals, clinics, and care networks with credentialed nurses, allied specialists, therapists, and medical coders supported by JCAHO and ISO compliance-related screening.',
    roles: [
      { name: 'Registered nurse', focus: 'ICU, ER, med-surg, telemetry, and outpatient clinical care.' },
      { name: 'Allied health', focus: 'Imaging technologists, respiratory therapists, and diagnostic specialists.' },
      { name: 'Therapist', focus: 'Physical, occupational, and speech-language rehabilitation professionals.' },
      { name: 'Medical coder', focus: 'ICD-10, CPT coding, chart auditing, and revenue-cycle accuracy.' }
    ],
    sprites: [
      { file: 'assets/sprites/healthcare/sprite-0.png', x: 35, y: 0, w: 32, h: 100, main: true, masked: true },
      { file: 'assets/sprites/healthcare/sprite-1.png', x: 8, y: 14, w: 22, h: 36, depth: 28 },
      { file: 'assets/sprites/healthcare/sprite-2.png', x: 18, y: 66, w: 10, h: 20, depth: -22 },
      { file: 'assets/sprites/healthcare/sprite-3.png', x: 71, y: 10, w: 21, h: 32, depth: 32 },
      { file: 'assets/sprites/healthcare/sprite-4.png', x: 73, y: 62, w: 11, h: 22, depth: -26 }
    ]
  },
  {
    slug: 'information-technology', code: 'IT', name: 'Information Technology', bg: '#011063', deep: '#000328', accent: '#3b82f6',
    image: 'assets/information-technology.png', line1: 'Information', line2: 'Technology.', tagline: 'Teams that ship',
    description: 'Software builders, cloud architects, quality analysts, and security practitioners who integrate cleanly into product and infrastructure teams.',
    macroWord: 'reliable architecture.',
    macroDesc: 'Software builders, cloud engineers, quality analysts, and security practitioners who integrate directly into delivery teams.',
    sideLine1: 'Code, cloud,', sideLine2: 'and security.',
    intro: 'Shipping reliable software requires engineers who understand architecture, delivery cadence, and security together. We match technology teams with vetted specialists across development, cloud, QA, and security.',
    roles: [
      { name: 'Developer', focus: 'Full-stack, backend, frontend, and mobile application engineering.' },
      { name: 'Cloud engineer', focus: 'Infrastructure-as-code, CI/CD pipelines, and multi-cloud reliability.' },
      { name: 'QA analyst', focus: 'Automated test suites, regression coverage, and release verification.' },
      { name: 'Security analyst', focus: 'Threat monitoring, vulnerability triage, and compliance posture.' }
    ],
    sprites: [
      { file: 'assets/sprites/information-technology/sprite-0.png', x: 22, y: 12, w: 50, h: 88, main: true, masked: true },
      { file: 'assets/sprites/information-technology/sprite-1.png', x: 13, y: 52, w: 13, h: 30, depth: -28 },
      { file: 'assets/sprites/information-technology/sprite-2.png', x: 56, y: 28, w: 16, h: 18, depth: 30 },
      { file: 'assets/sprites/information-technology/sprite-3.png', x: 70, y: 46, w: 18, h: 22, depth: 26 }
    ]
  },
  {
    slug: 'pharmaceutical-scientific', code: 'PS', name: 'Pharmaceutical & Scientific', bg: '#281342', deep: '#11081d', accent: '#a78bfa',
    image: 'assets/pharmaceutical-scientific.png', line1: 'Pharmaceutical', line2: '& Scientific.', tagline: 'From bench to batch',
    description: 'Laboratory scientists, analytical chemists, QA/QC specialists, and clinical research talent supporting regulated discovery and production.',
    macroWord: 'regulated precision.',
    macroDesc: 'Laboratory chemists, technicians, QA/QC specialists, and clinical research talent supporting discovery through production.',
    sideLine1: 'From bench', sideLine2: 'to batch.',
    intro: 'Scientific work demands precision, documentation discipline, and regulatory fluency. Lumora supports life sciences laboratories, biotech firms, and pharmaceutical manufacturers from early bench work through batch release.',
    roles: [
      { name: 'Chemist', focus: 'Analytical, formulation, and method-development bench expertise.' },
      { name: 'Lab technician', focus: 'Sample preparation, instrumentation upkeep, and assay execution.' },
      { name: 'QA/QC specialist', focus: 'GMP documentation, batch release review, and deviation investigations.' },
      { name: 'Clinical research', focus: 'Trial coordination, site monitoring, and regulatory documentation.' }
    ],
    sprites: [
      { file: 'assets/sprites/pharmaceutical-scientific/sprite-0.png', x: 37, y: 20, w: 24, h: 80, main: true, masked: true },
      { file: 'assets/sprites/pharmaceutical-scientific/sprite-1.png', x: 16, y: 44, w: 19, h: 31, depth: -26 },
      { file: 'assets/sprites/pharmaceutical-scientific/sprite-2.png', x: 29, y: 10, w: 8, h: 46, depth: 28 },
      { file: 'assets/sprites/pharmaceutical-scientific/sprite-3.png', x: 62, y: 22, w: 16, h: 23, depth: 32 },
      { file: 'assets/sprites/pharmaceutical-scientific/sprite-4.png', x: 65, y: 50, w: 21, h: 33, depth: -24 }
    ]
  },
  {
    slug: 'engineering', code: 'EN', name: 'Engineering', bg: '#6e1904', deep: '#330901', accent: '#f97316',
    image: 'assets/engineering.png', line1: 'Engineered', line2: 'to fit.', tagline: 'Designed to fit',
    description: 'Mechanical, electrical, civil, and CAD professionals who turn technical specifications into buildable, code-compliant systems.',
    macroWord: 'buildable systems.',
    macroDesc: 'Mechanical, electrical, civil, and CAD professionals turning technical specifications into code-compliant reality.',
    sideLine1: 'Design intent,', sideLine2: 'field execution.',
    intro: 'Capital projects and product lines depend on engineers who can bridge design intent and field execution. We place mechanical, electrical, civil, and CAD talent across consulting firms and industrial teams.',
    roles: [
      { name: 'Mechanical', focus: 'Thermal systems, machine design, prototyping, and tolerance analysis.' },
      { name: 'Electrical', focus: 'Power distribution, control panels, schematics, and PCB layout.' },
      { name: 'Civil', focus: 'Site development, structural review, utilities, and permitting.' },
      { name: 'CAD designer', focus: '3D modeling, drafting packages, BOMs, and revision control.' }
    ],
    sprites: [
      { file: 'assets/sprites/engineering/sprite-0.png', x: 30, y: 4, w: 39, h: 96, main: true, masked: true },
      { file: 'assets/sprites/engineering/sprite-1.png', x: 10, y: 4, w: 20, h: 40, depth: 28 },
      { file: 'assets/sprites/engineering/sprite-2.png', x: 12, y: 54, w: 16, h: 26, depth: -26 },
      { file: 'assets/sprites/engineering/sprite-3.png', x: 69, y: 2, w: 27, h: 34, depth: 32 },
      { file: 'assets/sprites/engineering/sprite-4.png', x: 63, y: 50, w: 23, h: 44, depth: -24 }
    ]
  },
  {
    slug: 'finance', code: 'FN', name: 'Finance', bg: '#00321f', deep: '#00150c', accent: '#10b981',
    image: 'assets/finance.png', line1: 'Numbers you', line2: 'can trust.', tagline: 'Numbers you can trust',
    description: 'Accountants, financial analysts, payroll specialists, and auditors bringing clarity to close cycles, forecasting, and controls.',
    macroWord: 'clean controls.',
    macroDesc: 'Accountants, financial analysts, payroll specialists, and auditors bringing discipline to reporting and close cycles.',
    sideLine1: 'Reporting', sideLine2: 'with discipline.',
    intro: 'Accurate reporting and clean controls keep every organization steady. Lumora places finance and accounting professionals who step smoothly into ERP environments, close calendars, and audit schedules.',
    roles: [
      { name: 'Accountant', focus: 'Month-end close, reconciliations, GAAP reporting, and fixed assets.' },
      { name: 'Financial analyst', focus: 'FP&A modeling, variance analysis, and board-ready reporting.' },
      { name: 'Payroll', focus: 'Multi-state payroll processing, tax filings, and benefits alignment.' },
      { name: 'Auditor', focus: 'Internal controls testing, SOX readiness, and compliance reviews.' }
    ],
    sprites: [
      { file: 'assets/sprites/finance/sprite-0.png', x: 0, y: 12, w: 64, h: 88, main: true, masked: false },
      { file: 'assets/sprites/finance/sprite-1.png', x: 10, y: 24, w: 21, h: 35, depth: 30 },
      { file: 'assets/sprites/finance/sprite-2.png', x: 62, y: 4, w: 32, h: 39, depth: 28 },
      { file: 'assets/sprites/finance/sprite-3.png', x: 65, y: 66, w: 22, h: 24, depth: -26 },
      { file: 'assets/sprites/finance/sprite-4.png', x: 36, y: 9, w: 11, h: 15, depth: 20, coin: 1 },
      { file: 'assets/sprites/finance/sprite-5.png', x: 40, y: 22, w: 11, h: 15, depth: 22, coin: 2 }
    ]
  },
  {
    slug: 'executive-staffing', code: 'EX', name: 'Executive Staffing', bg: '#421528', deep: '#1f0410', accent: '#d946ef',
    image: 'assets/executive-staffing.png', line1: 'Leaders for', line2: "what's next.", tagline: "Leaders for what's next",
    description: 'Directors, vice presidents, C-suite executives, and program heads selected for strategic judgment, operational calm, and alignment.',
    macroWord: 'aligned leadership.',
    macroDesc: 'Directors, vice presidents, C-suite executives, and program heads selected for operational calm and strategic clarity.',
    sideLine1: 'Discreet search,', sideLine2: 'lasting alignment.',
    intro: 'Senior leadership hires shape culture, capital allocation, and multi-year direction. Lumora conducts discreet, structured executive searches tailored to your governance model and next stage of growth.',
    roles: [
      { name: 'Director', focus: 'Departmental leadership, execution rhythm, and cross-team delivery.' },
      { name: 'Vice president', focus: 'Multi-unit strategy, P&L stewardship, and organizational scale.' },
      { name: 'C-suite', focus: 'Enterprise vision, board alignment, and transformation leadership.' },
      { name: 'Program head', focus: 'Complex initiative governance across operations and technology.' }
    ],
    sprites: [
      { file: 'assets/sprites/executive-staffing/sprite-0.png', x: 0, y: 0, w: 67, h: 100, main: true, masked: true },
      { file: 'assets/sprites/executive-staffing/sprite-1.png', x: 13, y: 21, w: 18, h: 12, depth: 30 },
      { file: 'assets/sprites/executive-staffing/sprite-2.png', x: 63, y: 12, w: 9, h: 18, depth: 28 },
      { file: 'assets/sprites/executive-staffing/sprite-3.png', x: 79, y: 20, w: 11, h: 24, depth: -24 },
      { file: 'assets/sprites/executive-staffing/sprite-4.png', x: 72, y: 53, w: 18, h: 39, depth: -28 }
    ]
  },
  {
    slug: 'aerospace', code: 'AE', name: 'Aerospace', bg: '#031524', deep: '#01040b', accent: '#38bdf8',
    image: 'assets/aerospace.png', line1: 'Precision', line2: 'at altitude.', tagline: 'Precision at altitude',
    description: 'Avionics specialists, stress analysts, A&P mechanics, and quality inspectors built for flight-critical standards and airworthiness.',
    macroWord: 'airworthiness.',
    macroDesc: 'Avionics specialists, stress analysts, A&P mechanics, and quality inspectors built for zero-ambiguity programs.',
    sideLine1: 'Cleared talent,', sideLine2: 'flight ready.',
    intro: 'Aerospace programs leave zero margin for ambiguity. Lumora supplies cleared, certified, and detail-oriented engineering, maintenance, and quality professionals across commercial and defense aviation.',
    roles: [
      { name: 'Avionics', focus: 'Flight deck systems, harness integration, and bench testing.' },
      { name: 'Stress analyst', focus: 'Finite element analysis, fatigue, and structural certification.' },
      { name: 'A&P mechanic', focus: 'Airframe and powerplant maintenance, inspections, and line work.' },
      { name: 'Quality inspector', focus: 'First-article inspection, AS9100 compliance, and non-conformance.' }
    ],
    sprites: [
      { file: 'assets/sprites/aerospace/sprite-0.png', x: 36, y: 27, w: 32, h: 73, main: true, masked: true },
      { file: 'assets/sprites/aerospace/sprite-1.png', x: 10, y: 22, w: 24, h: 42, depth: -26 },
      { file: 'assets/sprites/aerospace/sprite-2.png', x: 27, y: 2, w: 14, h: 34, depth: 30 },
      { file: 'assets/sprites/aerospace/sprite-3.png', x: 62, y: 16, w: 24, h: 43, depth: 28 },
      { file: 'assets/sprites/aerospace/sprite-4.png', x: 68, y: 52, w: 16, h: 32, depth: -24 }
    ]
  },
  {
    slug: 'manufacturing', code: 'MF', name: 'Manufacturing', bg: '#383c3f', deep: '#1b1e20', accent: '#94a3b8',
    image: 'assets/manufacturing.png', line1: 'Keep the line', line2: 'moving.', tagline: 'Keep the line moving',
    description: 'Machine operators, assemblers, maintenance technicians, and floor supervisors focused on uptime, safety, and repeatable output.',
    macroWord: 'floor reliability.',
    macroDesc: 'Machine operators, assemblers, maintenance technicians, and floor supervisors focused on tolerances and safety.',
    sideLine1: 'Built for', sideLine2: 'shift uptime.',
    intro: 'Production floors rely on dependable people who respect safety, tolerances, and shift handovers. Lumora staffs plant operations with operators, assemblers, maintenance techs, and floor supervisors.',
    roles: [
      { name: 'Machine operator', focus: 'CNC, stamping, molding, and automated production line operation.' },
      { name: 'Assembler', focus: 'Precision mechanical, electrical, and sub-assembly build work.' },
      { name: 'Maintenance', focus: 'Preventive upkeep, PLC troubleshooting, and rapid line repair.' },
      { name: 'Supervisor', focus: 'Shift leadership, safety adherence, and throughput coordination.' }
    ],
    sprites: [
      { file: 'assets/sprites/manufacturing/sprite-0.png', x: 30, y: 2, w: 45, h: 98, main: true, masked: true },
      { file: 'assets/sprites/manufacturing/sprite-1.png', x: 6, y: 16, w: 23, h: 36, depth: 28 },
      { file: 'assets/sprites/manufacturing/sprite-2.png', x: 14, y: 62, w: 13, h: 27, depth: -26 },
      { file: 'assets/sprites/manufacturing/sprite-3.png', x: 75, y: 25, w: 13, h: 21, depth: 30 },
      { file: 'assets/sprites/manufacturing/sprite-4.png', x: 72, y: 58, w: 18, h: 17, depth: -24 }
    ]
  },
  {
    slug: 'federal-state', code: 'FS', name: 'Federal & State', bg: '#7a0411', deep: '#3b0106', accent: '#ef4444',
    image: 'assets/federal-state.png', line1: 'Public service,', line2: 'staffed.', tagline: 'Public service, staffed',
    description: 'Program analysts, administrators, IT specialists, and case workers supporting public agencies with compliance and citizen service.',
    macroWord: 'civic compliance.',
    macroDesc: 'Program analysts, administrators, IT specialists, and case workers supporting public agencies and citizen service.',
    sideLine1: 'Vetted teams', sideLine2: 'for public agencies.',
    intro: 'Public-sector teams balance policy accountability with day-to-day service delivery. Lumora supports federal, state, and municipal programs with vetted analysts, administrators, IT specialists, and case workers.',
    roles: [
      { name: 'Program analyst', focus: 'Policy evaluation, grant tracking, and operational reporting.' },
      { name: 'Administrator', focus: 'Agency coordination, records management, and procurement support.' },
      { name: 'IT specialist', focus: 'Public-sector systems support, modernization, and security.' },
      { name: 'Case worker', focus: 'Client intake, eligibility review, and community program delivery.' }
    ],
    sprites: [
      { file: 'assets/sprites/federal-state/sprite-1.png', x: 24, y: 24, w: 31, h: 42, main: true, masked: false },
      { file: 'assets/sprites/federal-state/sprite-0.png', x: 7, y: 20, w: 15, h: 54, depth: 26 },
      { file: 'assets/sprites/federal-state/sprite-2.png', x: 59, y: 25, w: 9, h: 46, depth: -24 },
      { file: 'assets/sprites/federal-state/sprite-3.png', x: 72, y: 28, w: 24, h: 38, depth: 28 }
    ]
  }
];

export const CHAPTER_NAMES = ['01 / Hero', '02 / Break Apart', '03 / Macro', '04 / Overview', '05 / Labelled Layers', '06 / Hiring Types', '07 / Finale'];
export const HIRING_MODELS = [
  { name: 'Contract', beam: null, desc: 'Immediate coverage for seasonal peaks, specialized projects, and defined timelines.' },
  { name: 'Contract-to-Direct', beam: '#f59e0b', desc: 'Evaluate real-world team and technical fit on the job before extending a permanent offer.' },
  { name: 'Direct', beam: '#e2e8f0', desc: 'Long-term permanent placement aligned with institutional continuity and leadership.' }
];

export const INDUSTRY_EXTENDED = {
  'healthcare': {
    introTitle: 'Your Trusted Partner in <em>Healthcare Workforce Solutions</em>',
    introLead: 'Lumora delivers staffing tailored to healthcare\u2019s most pressing clinical and operational challenges\u2014supplying strong, credentialed talent while strengthening your long-term staffing strategy. From high-acuity hospital units to outpatient clinics and long-term care networks, we align every placement with patient safety, continuity of care, and sustainable workforce planning.',
    insightDesc: 'Our healthcare specialists understand the day-to-day realities, shift cadences, and compliance standards of roles across hospitals, outpatient clinics, and long-term care facilities. Rather than treating clinical hiring as generic recruiting, we evaluate unit acuity, patient-to-staff ratios, and interdisciplinary workflows before presenting candidates.',
    settingsTitle: 'Care Settings We Support',
    settings: [
      '<strong>Hospitals &amp; Acute Care:</strong> ICU, emergency departments, medical-surgical, telemetry, and perioperative units.',
      '<strong>Outpatient &amp; Ambulatory Clinics:</strong> Specialty practices, urgent care centers, and diagnostic imaging facilities.',
      '<strong>Long-Term Care &amp; Rehabilitation:</strong> Skilled nursing facilities, memory care, and post-acute recovery networks.'
    ],
    media1Title: 'Clinicians in Action',
    media1Sub: 'Bedside, Acute &amp; Outpatient Readiness',
    media1Meta: 'Hospitals &middot; Clinics &middot; Long-Term Care',
    talentSub: 'Our network includes registered nurses, physicians, allied health professionals, and administrative staff ready to step into critical care and support roles.',
    talentCards: [
      { title: 'Registered Nurses', desc: 'RN, BSN, ICU, ER, med-surg, telemetry, OR, and LPN/LVN clinicians vetted for bedside readiness and unit adaptability.' },
      { title: 'Physicians &amp; Providers', desc: 'Board-certified physicians, hospitalists, nurse practitioners, and physician assistants supporting inpatient and clinic continuity.' },
      { title: 'Allied Health', desc: 'Imaging technologists, respiratory therapists, physical/occupational/speech therapists, and diagnostic care specialists.' },
      { title: 'Administrative Staff', desc: 'Medical coders (ICD-10/CPT), patient access coordinators, clinical schedulers, and healthcare revenue-cycle professionals.' }
    ],
    flexScaleDesc: 'Facilities can scale staff up or down in step with patient census numbers, seasonal demand spikes, or special clinical projects\u2014without lowering care quality or overextending core teams.',
    flexContractDesc: 'Bridge winter census surges, EHR transitions, new unit openings, and leave coverage with pre-vetted clinicians available for defined contract durations.',
    flexDirectDesc: 'Evaluate real-world clinical delivery and team chemistry on the floor before transitioning professionals to permanent staff, or launch targeted direct searches.',
    media2Title: 'Clinical Diagnostics &amp; Lab Support',
    media2Sub: 'Point-of-Care Precision &amp; Allied Workflows',
    media2Meta: 'Imaging &middot; Respiratory &middot; Clinical Testing',
    screenDesc: 'Every candidate is rigorously checked for clinical qualifications, active state licences, certifications, and regulatory compliance before reaching your hiring desk.',
    screenBullets: [
      'Primary-source license, board certification, and education verification.',
      'Comprehensive background, reference, and work-history screening.',
      'JCAHO and ISO compliance-related screening support built into every workflow.'
    ],
    tailorDesc: 'We work side-by-side with each client to build a recruiting plan that fits its mission, clinical values, and long-term workforce goals\u2014not a one-size-fits-all template.',
    tailorBullets: [
      'Consultation with nurse managers, medical directors, and HR leaders.',
      'Role scorecards calibrated to facility culture and patient population.',
      'Transparent pipeline reporting from intake through final offer.'
    ],
    media3Title: 'Patient Consultations &amp; Bedside Care',
    media3Sub: 'Attentive Care &amp; Continuity',
    media3Meta: 'Bedside Integration &middot; Patient-Centered Teams',
    rapidDesc: 'Streamlined intake processes, pre-cleared candidate pipelines, and responsive recruiter coordination allow us to fill urgent staffing gaps quickly and reduce clinical downtime. When shifts are at risk, our desk moves immediately from requirement submission to qualified shortlists.',
    postDesc: 'Help continues well after hiring\u2014covering structured onboarding, smooth team integration, and ongoing success. Our recruitment team conducts regular check-ins with both facility supervisors and placed clinicians to support retention, resolve early friction, and sustain long-term performance.'
  },
  'information-technology': {
    introTitle: 'Your Trusted Partner in <em>Information Technology Workforce Solutions</em>',
    introLead: 'Lumora delivers IT staffing tailored to modern engineering, cloud, and security challenges\u2014supplying vetted technical talent while strengthening your delivery roadmap. From product engineering squads to enterprise infrastructure and cybersecurity operations, we align every placement with release velocity, system reliability, and architectural integrity.',
    insightDesc: 'Our technology recruiters understand the stack requirements, sprint cadences, and operational realities across software engineering, cloud platforms, QA, and security teams. We evaluate hands-on architecture depth and collaboration fit before presenting candidates.',
    settingsTitle: 'Environments We Support',
    settings: [
      '<strong>Product &amp; Application Engineering:</strong> Full-stack web, backend services, APIs, and mobile delivery squads.',
      '<strong>Cloud &amp; Infrastructure:</strong> Multi-cloud architecture, DevOps automation, Kubernetes, and site reliability teams.',
      '<strong>Security &amp; Quality Assurance:</strong> SOC operations, vulnerability management, automated testing, and release governance.'
    ],
    media1Title: 'Engineering &amp; Cloud Systems',
    media1Sub: 'Production Code &amp; Infrastructure Readiness',
    media1Meta: 'Development &middot; Cloud &middot; QA &middot; Security',
    talentSub: 'Our network includes software developers, cloud architects, QA engineers, and security analysts ready to integrate cleanly into agile delivery teams.',
    talentCards: [
      { title: 'Software Developers', desc: 'Full-stack, backend, frontend, and mobile engineers proficient in modern frameworks, microservices, and clean codebases.' },
      { title: 'Cloud &amp; DevOps', desc: 'Cloud architects, infrastructure-as-code specialists, CI/CD engineers, and SREs focused on uptime and scalability.' },
      { title: 'QA Analysts', desc: 'Automation engineers, performance testers, and SDETs ensuring regression coverage and confident production releases.' },
      { title: 'Security Analysts', desc: 'Cybersecurity practitioners handling threat monitoring, IAM, vulnerability triage, and compliance posture.' }
    ],
    flexScaleDesc: 'Technology organizations can scale engineering capacity up or down around product launches, cloud migrations, or modernization sprints without sacrificing code quality.',
    flexContractDesc: 'Accelerate backlog delivery, ERP rollouts, and platform upgrades with specialized contract engineers ready to contribute from week one.',
    flexDirectDesc: 'Assess real-world technical execution and code-review collaboration via contract-to-direct, or run targeted searches for senior permanent hires.',
    media2Title: 'Architecture &amp; Delivery Tooling',
    media2Sub: 'Scalable Pipelines &amp; Automated Quality',
    media2Meta: 'CI/CD &middot; Cloud Native &middot; Observability',
    screenDesc: 'Candidates are vetted for technical proficiency, production track records, background integrity, and security-conscious engineering habits.',
    screenBullets: [
      'Technical stack screening and portfolio/architecture verification.',
      'Comprehensive background, reference, and employment verification.',
      'Security-posture and compliance screening aligned with enterprise standards.'
    ],
    tailorDesc: 'We partner with CTOs, engineering managers, and talent leaders to build a recruiting plan aligned with your tech stack, roadmap, and engineering culture.',
    tailorBullets: [
      'Intake calibration with hiring managers and principal engineers.',
      'Role rubrics tailored to domain complexity and delivery methodology.',
      'Structured candidate shortlists with clear technical summaries.'
    ],
    media3Title: 'Integrated Technology Teams',
    media3Sub: 'Seamless Sprint &amp; Production Collaboration',
    media3Meta: 'Agile Squads &middot; Reliable Architecture',
    rapidDesc: 'Streamlined technical sourcing and responsive recruiter coordination fill critical engineering gaps fast, keeping sprint commitments and release timelines on track.',
    postDesc: 'Support continues after onboarding\u2014covering environment access check-ins, team integration, and ongoing performance alignment with engineering leadership.'
  },
  'pharmaceutical-scientific': {
    introTitle: 'Your Trusted Partner in <em>Pharmaceutical &amp; Scientific Workforce Solutions</em>',
    introLead: 'Lumora delivers scientific staffing tailored to regulated discovery, analytical testing, and biomanufacturing challenges\u2014supplying precision-minded talent while strengthening laboratory and quality operations. Every placement is aligned with GMP/GLP discipline, data integrity, and batch-release timelines.',
    insightDesc: 'Our life sciences specialists understand the analytical rigor, documentation standards, and regulatory expectations across R&amp;D laboratories, clinical trials, and pharmaceutical production floors.',
    settingsTitle: 'Scientific Settings We Support',
    settings: [
      '<strong>Analytical &amp; R&amp;D Laboratories:</strong> Method development, formulation science, chromatography, and stability testing.',
      '<strong>GMP Manufacturing &amp; QA/QC:</strong> In-process testing, batch record review, deviation investigations, and cleanroom operations.',
      '<strong>Clinical Research &amp; Regulatory:</strong> Trial coordination, site monitoring, pharmacovigilance, and regulatory submissions.'
    ],
    media1Title: 'Bench &amp; Analytical Science',
    media1Sub: 'Regulated Discovery &amp; Laboratory Rigor',
    media1Meta: 'R&amp;D &middot; Analytical Chemistry &middot; Biotech',
    talentSub: 'Our network includes analytical chemists, laboratory technicians, QA/QC specialists, and clinical research professionals supporting discovery through batch release.',
    talentCards: [
      { title: 'Chemists &amp; Scientists', desc: 'Analytical, formulation, and organic chemists experienced in HPLC, GC-MS, spectroscopy, and method validation.' },
      { title: 'Lab Technicians', desc: 'Sample preparation, assay execution, instrument calibration, and laboratory inventory specialists.' },
      { title: 'QA/QC Specialists', desc: 'GMP/GLP quality assurance, batch release reviewers, CAPA specialists, and audit-readiness leads.' },
      { title: 'Clinical Research', desc: 'Clinical trial associates, study coordinators, regulatory affairs, and clinical data specialists.' }
    ],
    flexScaleDesc: 'Laboratories and life sciences manufacturers can scale scientific headcount up or down around clinical phases, validation runs, or seasonal testing surges without compromising compliance.',
    flexContractDesc: 'Support method transfers, stability studies, and peak batch-testing workloads with pre-vetted scientific contractors.',
    flexDirectDesc: 'Evaluate bench accuracy and documentation discipline on-site before permanent conversion, or conduct direct searches for lead scientists.',
    media2Title: 'Precision Instrumentation &amp; Assays',
    media2Sub: 'From Bench Formulation to Batch Release',
    media2Meta: 'GMP &middot; GLP &middot; Analytical Validation',
    screenDesc: 'Candidates are verified for scientific credentials, laboratory safety training, regulatory fluency, and documentation accuracy.',
    screenBullets: [
      'Verification of scientific degrees, laboratory certifications, and instrument proficiencies.',
      'Reference, background, and regulated-environment work history checks.',
      'ISO and GMP/GLP compliance-oriented screening support.'
    ],
    tailorDesc: 'We collaborate with lab directors, QA heads, and R&amp;D leads to design a recruiting plan that fits your scientific pipeline, quality culture, and project milestones.',
    tailorBullets: [
      'Detailed intake covering assays, instrumentation, and regulatory scope.',
      'Targeted sourcing across niche therapeutic and analytical disciplines.',
      'Clear milestone tracking from screening through lab onboarding.'
    ],
    media3Title: 'Quality &amp; Batch Integrity',
    media3Sub: 'Scientific Precision Across Every Stage',
    media3Meta: 'Discovery &middot; Validation &middot; Production',
    rapidDesc: 'Pre-vetted scientific talent pools and streamlined qualification workflows help fill urgent lab and QA/QC gaps quickly, preventing testing bottlenecks and batch delays.',
    postDesc: 'Support continues post-hire\u2014covering SOP onboarding, lab team integration, and ongoing check-ins with laboratory and quality leadership.'
  },
  'engineering': {
    introTitle: 'Your Trusted Partner in <em>Engineering Workforce Solutions</em>',
    introLead: 'Lumora delivers engineering staffing tailored to capital projects, product design, and industrial execution\u2014supplying technical professionals who bridge design intent and field reality. We align every placement with code compliance, buildability, and project schedule discipline.',
    insightDesc: 'Our engineering specialists understand the technical specifications, CAD/CAE toolchains, and field coordination required across consulting firms, utilities, and industrial manufacturers.',
    settingsTitle: 'Engineering Environments We Support',
    settings: [
      '<strong>Product Design &amp; Prototyping:</strong> Mechanical systems, thermal analysis, tolerance stack-ups, and DFM.',
      '<strong>Electrical &amp; Controls:</strong> Power distribution, control panel design, schematics, PLC/SCADA, and PCB layout.',
      '<strong>Civil, Structural &amp; MEP:</strong> Site development, utilities, permitting packages, and field construction oversight.'
    ],
    media1Title: 'Design Intent &amp; Field Execution',
    media1Sub: 'Buildable, Code-Compliant Engineering',
    media1Meta: 'Mechanical &middot; Electrical &middot; Civil &middot; CAD',
    talentSub: 'Our network includes mechanical, electrical, civil, and CAD/BIM professionals ready to move projects from concept through commissioning.',
    talentCards: [
      { title: 'Mechanical Engineers', desc: 'Machine design, HVAC/thermal systems, FEA, prototyping, and manufacturing readiness specialists.' },
      { title: 'Electrical Engineers', desc: 'Power systems, panel schematics, industrial controls, instrumentation, and embedded hardware.' },
      { title: 'Civil Engineers', desc: 'Site grading, drainage, structural review, infrastructure utilities, and municipal permitting.' },
      { title: 'CAD &amp; BIM Designers', desc: '3D modeling, SolidWorks/AutoCAD/Revit drafting packages, BOMs, and revision control.' }
    ],
    flexScaleDesc: 'Engineering firms and industrial teams can scale technical capacity up or down with project awards, design deadlines, or capital turnarounds without lowering engineering rigor.',
    flexContractDesc: 'Add specialized design, drafting, or field-commissioning capacity for defined project phases and peak workloads.',
    flexDirectDesc: 'Validate technical judgment and cross-disciplinary collaboration via contract-to-direct, or recruit permanent lead engineers.',
    media2Title: 'Technical Drafting &amp; Systems',
    media2Sub: 'Precision Modeling &amp; Specification Control',
    media2Meta: '3D CAD &middot; Schematics &middot; Revision Discipline',
    screenDesc: 'Candidates are vetted for engineering licensure, software proficiency, code familiarity, and verified project delivery.',
    screenBullets: [
      'Verification of engineering degrees, PE/FE credentials, and CAD/CAE tool proficiency.',
      'Project-portfolio reference checks and background screening.',
      'ISO and industry-standard compliance screening support.'
    ],
    tailorDesc: 'We partner with engineering directors and project managers to build a recruiting plan tailored to your project pipeline, standards, and delivery timeline.',
    tailorBullets: [
      'Alignment on codes, software environments, and field travel needs.',
      'Targeted outreach to discipline-specific engineers and designers.',
      'Streamlined technical review and interview scheduling.'
    ],
    media3Title: 'Project Delivery &amp; Commissioning',
    media3Sub: 'From Specification to Built Reality',
    media3Meta: 'Design &middot; Field Oversight &middot; Handover',
    rapidDesc: 'Streamlined sourcing and pre-vetted discipline pipelines fill urgent project gaps fast, keeping design submittals and construction schedules moving.',
    postDesc: 'Help continues after placement\u2014supporting CAD/system onboarding, project-team integration, and ongoing check-ins through project milestones.'
  },
  'finance': {
    introTitle: 'Your Trusted Partner in <em>Finance Workforce Solutions</em>',
    introLead: 'Lumora delivers finance and accounting staffing tailored to close cycles, audit readiness, and fiscal precision\u2014supplying dependable professionals who strengthen financial controls and reporting clarity across your organization.',
    insightDesc: 'Our finance specialists understand GAAP reporting, ERP environments, month-end close calendars, multi-state payroll, and internal audit requirements across corporate and public-sector teams.',
    settingsTitle: 'Financial Operations We Support',
    settings: [
      '<strong>Corporate Accounting &amp; Close:</strong> General ledger, reconciliations, fixed assets, AP/AR, and GAAP reporting.',
      '<strong>FP&amp;A &amp; Strategic Analysis:</strong> Budgeting, forecasting, variance modeling, and executive board reporting.',
      '<strong>Audit, Tax &amp; Payroll:</strong> SOX readiness, internal controls testing, multi-state payroll, and compliance filings.'
    ],
    media1Title: 'Reporting With Discipline',
    media1Sub: 'Clean Controls &amp; Audit-Ready Ledgers',
    media1Meta: 'Accounting &middot; FP&amp;A &middot; Payroll &middot; Audit',
    talentSub: 'Our network includes accountants, financial analysts, payroll specialists, and auditors ready to step smoothly into your financial workflows.',
    talentCards: [
      { title: 'Accountants', desc: 'Staff, senior, and cost accountants experienced in month-end close, reconciliations, and GAAP compliance.' },
      { title: 'Financial Analysts', desc: 'FP&amp;A professionals skilled in financial modeling, KPI dashboards, forecasting, and variance analysis.' },
      { title: 'Payroll Specialists', desc: 'Multi-state payroll processors managing tax filings, benefits reconciliation, and timekeeping systems.' },
      { title: 'Auditors', desc: 'Internal and compliance auditors focused on SOX controls testing, risk assessment, and audit readiness.' }
    ],
    flexScaleDesc: 'Finance departments can scale capacity up or down around quarter-end closes, annual audits, ERP migrations, or M&amp;A integrations without sacrificing accuracy.',
    flexContractDesc: 'Bring in seasoned accountants and analysts for audit prep, backlog cleanup, and seasonal fiscal peaks.',
    flexDirectDesc: 'Assess ERP fluency and analytical rigor on the job through contract-to-direct, or launch direct searches for permanent leaders.',
    media2Title: 'Controls &amp; Fiscal Precision',
    media2Sub: 'ERP Fluency &amp; Reconciliation Accuracy',
    media2Meta: 'GAAP &middot; SOX Readiness &middot; Forecasting',
    screenDesc: 'Candidates are thoroughly checked for accounting credentials, ERP experience, fiduciary integrity, and regulatory compliance.',
    screenBullets: [
      'Verification of CPA/CMA credentials, finance degrees, and ERP system proficiencies.',
      'Rigorous background, reference, and fiduciary integrity screening.',
      'Compliance-aligned vetting for regulated reporting environments.'
    ],
    tailorDesc: 'We work with CFOs, controllers, and finance HR partners to build a recruiting plan aligned with your reporting cadence, ERP stack, and team standards.',
    tailorBullets: [
      'Role calibration around close calendars, entity complexity, and systems.',
      'Targeted sourcing of detail-oriented finance and accounting talent.',
      'Structured shortlists focused on accuracy and cultural fit.'
    ],
    media3Title: 'Sustained Financial Stewardship',
    media3Sub: 'Numbers You Can Trust Every Cycle',
    media3Meta: 'Close Cycles &middot; Controls &middot; Advisory',
    rapidDesc: 'Pre-vetted finance networks and fast desk turnaround fill urgent accounting and payroll gaps before close deadlines or audit windows are impacted.',
    postDesc: 'Support continues after placement\u2014covering system onboarding, close-cycle integration, and ongoing check-ins with controllers and finance leads.'
  },
  'executive-staffing': {
    introTitle: 'Your Trusted Partner in <em>Executive Workforce Solutions</em>',
    introLead: 'Lumora conducts discreet, high-touch executive searches tailored to strategic governance, operational calm, and multi-year growth\u2014connecting boards and leadership teams with executives who align culture, capital, and execution.',
    insightDesc: 'Our executive search specialists understand leadership mandates across directors, vice presidents, C-suite officers, and enterprise program heads\u2014balancing domain mastery with boardroom judgment.',
    settingsTitle: 'Leadership Mandates We Support',
    settings: [
      '<strong>C-Suite &amp; Enterprise Officers:</strong> CEO, COO, CFO, CTO, and functional executives guiding transformation.',
      '<strong>Vice Presidents &amp; Multi-Unit Leaders:</strong> P&amp;L stewardship, operational scaling, and cross-regional alignment.',
      '<strong>Directors &amp; Program Heads:</strong> Departmental execution, governance, and high-stakes initiative delivery.'
    ],
    media1Title: 'Discreet Executive Search',
    media1Sub: 'Strategic Judgment &amp; Operational Calm',
    media1Meta: 'Directors &middot; VPs &middot; C-Suite &middot; Program Heads',
    talentSub: 'Our executive network spans proven directors, vice presidents, C-suite leaders, and transformation program heads across core industries.',
    talentCards: [
      { title: 'Directors', desc: 'Departmental leaders establishing execution rhythm, team accountability, and operational excellence.' },
      { title: 'Vice Presidents', desc: 'Multi-unit executives driving P&amp;L performance, organizational scale, and strategic initiatives.' },
      { title: 'C-Suite Executives', desc: 'Enterprise leaders aligning board vision, capital allocation, and long-horizon transformation.' },
      { title: 'Program Heads', desc: 'Senior governance leaders steering complex, cross-functional technology and operational programs.' }
    ],
    flexScaleDesc: 'Organizations can engage interim executives for leadership transitions or retain Lumora for permanent executive search without compromising confidentiality or caliber.',
    flexContractDesc: 'Deploy interim VPs, controllers, or transformation directors to steady critical initiatives during leadership transitions.',
    flexDirectDesc: 'Conduct confidential, retained-caliber executive searches built for multi-year leadership continuity.',
    media2Title: 'Governance &amp; Strategic Alignment',
    media2Sub: 'Confidential Evaluation &amp; Leadership Fit',
    media2Meta: 'Board Alignment &middot; P&amp;L Stewardship',
    screenDesc: 'Executive candidates undergo deep leadership track-record verification, confidential referencing, and governance-level vetting.',
    screenBullets: [
      '360-degree executive reference and leadership-impact verification.',
      'Comprehensive background, fiduciary, and credential checks.',
      'Confidentiality protocols protecting both client and candidate.'
    ],
    tailorDesc: 'We partner directly with founders, boards, and CHROs to design a bespoke search strategy reflecting your mission, governance model, and growth stage.',
    tailorBullets: [
      'Executive briefing to define 90-day and 3-year success milestones.',
      'Discreet market mapping and direct headhunting of passive leaders.',
      'Structured interview choreography and offer advisory.'
    ],
    media3Title: 'Lasting Leadership Impact',
    media3Sub: 'Leaders Built for What\u2019s Next',
    media3Meta: 'Onboarding &middot; Executive Integration',
    rapidDesc: 'Focused market mapping and warm executive networks accelerate leadership shortlists when critical roles or interim mandates cannot wait.',
    postDesc: 'Partnership continues well past acceptance\u2014supporting executive onboarding, stakeholder alignment, and 30/60/90-day integration check-ins.'
  },
  'aerospace': {
    introTitle: 'Your Trusted Partner in <em>Aerospace Workforce Solutions</em>',
    introLead: 'Lumora delivers aerospace staffing tailored to flight-critical engineering, avionics, and airworthiness standards\u2014supplying certified, detail-oriented professionals where zero-ambiguity execution is non-negotiable.',
    insightDesc: 'Our aerospace specialists understand AS9100 quality systems, FAA airworthiness requirements, structural certification, and hangar/production floor cadences across commercial and defense aviation.',
    settingsTitle: 'Aerospace Programs We Support',
    settings: [
      '<strong>Avionics &amp; Flight Systems:</strong> Cockpit integration, wire harness design, bench testing, and systems verification.',
      '<strong>Structures &amp; Stress Analysis:</strong> Finite element analysis, fatigue/damage tolerance, and certification packages.',
      '<strong>MRO &amp; Quality Assurance:</strong> Airframe &amp; powerplant maintenance, first-article inspection, and AS9100 audits.'
    ],
    media1Title: 'Precision at Altitude',
    media1Sub: 'Flight-Critical Engineering &amp; MRO',
    media1Meta: 'Avionics &middot; Stress &middot; A&amp;P &middot; Quality',
    talentSub: 'Our network includes avionics specialists, stress analysts, licensed A&amp;P mechanics, and quality inspectors built for aviation and defense programs.',
    talentCards: [
      { title: 'Avionics Specialists', desc: 'Flight deck systems, harness integration, LRU bench testing, and DO-160/DO-178 familiarity.' },
      { title: 'Stress Analysts', desc: 'FEA modeling, metallic/composite structural analysis, fatigue, and airworthiness certification.' },
      { title: 'A&amp;P Mechanics', desc: 'FAA-certificated airframe and powerplant technicians for heavy maintenance, modifications, and line work.' },
      { title: 'Quality Inspectors', desc: 'First-article inspection (AS9102), NDT coordination, MRB, and AS9100 compliance.' }
    ],
    flexScaleDesc: 'Aerospace OEMs and MROs can scale certified talent up or down with program milestones, AOG surges, or certification phases without lowering airworthiness standards.',
    flexContractDesc: 'Support heavy checks, retrofit programs, and structural analysis peaks with pre-cleared contract specialists.',
    flexDirectDesc: 'Evaluate hands-on compliance and workmanship via contract-to-direct, or recruit permanent flight-program leads.',
    media2Title: 'Airworthiness &amp; Systems Testing',
    media2Sub: 'Zero-Ambiguity Program Execution',
    media2Meta: 'AS9100 &middot; FAA Compliance &middot; Structural Rigor',
    screenDesc: 'Candidates are verified for FAA licenses, security/program clearances, AS9100 fluency, and documented aviation work history.',
    screenBullets: [
      'Verification of FAA A&amp;P certificates, engineering degrees, and inspection stamps.',
      'Background, drug/alcohol compliance, and program-eligibility screening.',
      'ISO and AS9100 quality-aligned vetting workflows.'
    ],
    tailorDesc: 'We collaborate with chief engineers, quality directors, and MRO managers to build a recruiting plan calibrated to your aircraft platforms and compliance mandates.',
    tailorBullets: [
      'Intake aligned with airframe, defense, or space-program requirements.',
      'Targeted sourcing of cleared and certificated aviation specialists.',
      'Disciplined compliance documentation ahead of day-one start.'
    ],
    media3Title: 'Flight-Ready Integration',
    media3Sub: 'Cleared Talent, Ready for Hangar &amp; Lab',
    media3Meta: 'Commercial &middot; Defense &middot; MRO',
    rapidDesc: 'Pre-vetted aviation talent pools and streamlined credentialing handoffs fill urgent hangar, engineering, and inspection gaps quickly to minimize aircraft downtime.',
    postDesc: 'Support continues post-placement\u2014covering badging/security onboarding, floor integration, and ongoing check-ins with program leadership.'
  },
  'manufacturing': {
    introTitle: 'Your Trusted Partner in <em>Manufacturing Workforce Solutions</em>',
    introLead: 'Lumora delivers manufacturing staffing tailored to plant uptime, safety discipline, and repeatable throughput\u2014supplying dependable operators, technicians, and floor leaders who keep production lines moving.',
    insightDesc: 'Our industrial specialists understand shift handovers, OEE targets, lean manufacturing, CNC/automated machining, and OSHA safety standards across discrete and process manufacturing.',
    settingsTitle: 'Plant Operations We Support',
    settings: [
      '<strong>Machining &amp; Fabrication:</strong> CNC milling/turning, stamping, injection molding, and automated line cells.',
      '<strong>Precision Assembly &amp; Packaging:</strong> Mechanical, electrical, and sub-assembly builds with tight tolerance checks.',
      '<strong>Maintenance &amp; Shift Leadership:</strong> Preventive maintenance, PLC troubleshooting, and floor supervision.'
    ],
    media1Title: 'Shift Uptime &amp; Line Discipline',
    media1Sub: 'Safety, Tolerances &amp; Repeatable Output',
    media1Meta: 'CNC &middot; Assembly &middot; Maintenance &middot; Supervision',
    talentSub: 'Our network includes machine operators, precision assemblers, maintenance technicians, and shift supervisors ready for multi-shift plant environments.',
    talentCards: [
      { title: 'Machine Operators', desc: 'CNC, stamping, molding, and automated production line operators focused on tolerances and cycle time.' },
      { title: 'Assemblers', desc: 'Precision mechanical, electro-mechanical, and sub-assembly builders disciplined in work instructions.' },
      { title: 'Maintenance Techs', desc: 'Industrial mechanics and PLC/automation technicians handling preventive upkeep and rapid line repair.' },
      { title: 'Floor Supervisors', desc: 'Shift leaders driving safety adherence, 5S discipline, handover clarity, and daily throughput.' }
    ],
    flexScaleDesc: 'Plants can scale floor staffing up or down with production orders, seasonal demand, or new line launches without compromising safety or product quality.',
    flexContractDesc: 'Cover peak production runs, second/third-shift expansions, and plant turnarounds with reliable contract talent.',
    flexDirectDesc: 'Assess attendance, safety habits, and floor output via contract-to-direct before converting top performers to permanent payroll.',
    media2Title: 'Tolerances &amp; Preventive Upkeep',
    media2Sub: 'Keeping Production Lines Moving',
    media2Meta: 'Lean Floor &middot; PLC &middot; Quality Control',
    screenDesc: 'Candidates are screened for equipment experience, safety track records, reliability, and quality-control discipline.',
    screenBullets: [
      'Verification of machine certifications, OSHA safety training, and trade skills.',
      'Comprehensive background, attendance, and work-history reference checks.',
      'ISO-aligned quality and plant-compliance screening support.'
    ],
    tailorDesc: 'We partner with plant managers, operations directors, and HR leads to build a recruiting plan aligned with your shift schedules, safety culture, and output goals.',
    tailorBullets: [
      'Calibration on shift patterns, tooling, and physical/safety requirements.',
      'Local and regional talent pipelining for multi-shift reliability.',
      'Fast, practical screening focused on day-one floor readiness.'
    ],
    media3Title: 'Dependable Shift Handovers',
    media3Sub: 'Built for Throughput &amp; Safety',
    media3Meta: 'Multi-Shift &middot; Plant Operations',
    rapidDesc: 'Streamlined industrial recruiting and active local pipelines fill urgent operator and maintenance gaps fast, reducing unplanned line downtime.',
    postDesc: 'Help continues after placement\u2014covering safety orientation follow-ups, shift integration, and ongoing check-ins with floor supervisors.'
  },
  'federal-state': {
    introTitle: 'Your Trusted Partner in <em>Federal &amp; State Workforce Solutions</em>',
    introLead: 'Lumora delivers public-sector staffing tailored to agency accountability, statutory compliance, and citizen service\u2014supplying vetted analysts, administrators, IT specialists, and case workers who keep public programs running smoothly.',
    insightDesc: 'Our public-sector specialists understand government procurement rules, agency coordination, records governance, and constituent-service workflows across federal, state, and municipal agencies.',
    settingsTitle: 'Public-Sector Programs We Support',
    settings: [
      '<strong>State &amp; Municipal Agencies:</strong> Health and human services, labor, transportation, and licensing departments.',
      '<strong>Federal &amp; Grant-Funded Programs:</strong> Policy evaluation, compliance reporting, and program administration.',
      '<strong>Public-Sector IT &amp; Citizen Support:</strong> Legacy modernization, systems support, and case intake operations.'
    ],
    media1Title: 'Public Service, Staffed',
    media1Sub: 'Policy Accountability &amp; Citizen Delivery',
    media1Meta: 'Analysts &middot; Administrators &middot; IT &middot; Case Workers',
    talentSub: 'Our network includes program analysts, agency administrators, public-sector IT specialists, and case workers vetted for government service.',
    talentCards: [
      { title: 'Program Analysts', desc: 'Policy evaluation, grant tracking, budget reconciliation, and statutory operational reporting.' },
      { title: 'Administrators', desc: 'Agency coordination, records management, procurement support, and executive operations.' },
      { title: 'IT Specialists', desc: 'Public-sector systems support, cloud modernization, helpdesk, and cybersecurity compliance.' },
      { title: 'Case Workers', desc: 'Client intake, eligibility determination, benefit coordination, and community program delivery.' }
    ],
    flexScaleDesc: 'Public agencies can scale staffing up or down around legislative mandates, grant cycles, open-enrollment periods, or modernization initiatives without lowering service standards.',
    flexContractDesc: 'Deploy vetted analysts, case workers, and IT specialists for defined grant periods and seasonal citizen-service surges.',
    flexDirectDesc: 'Transition proven contractors into permanent civil or agency roles, or execute targeted direct placements.',
    media2Title: 'Governance &amp; Records Integrity',
    media2Sub: 'Compliant Workflows for Public Agencies',
    media2Meta: 'Procurement &middot; Grant Tracking &middot; Service Delivery',
    screenDesc: 'Candidates undergo thorough background checks, credential verification, and public-sector compliance screening.',
    screenBullets: [
      'Verification of degrees, public-sector certifications, and clearance/background eligibility.',
      'Comprehensive reference and employment history verification.',
      'Agency-mandated compliance and confidentiality screening.'
    ],
    tailorDesc: 'We work with agency directors, procurement officers, and HR teams to build a recruiting plan aligned with civil standards, budgets, and mission outcomes.',
    tailorBullets: [
      'Alignment with state/federal job classifications and labor categories.',
      'Transparent, audit-ready candidate submittals and rate compliance.',
      'Structured coordination with agency hiring panels.'
    ],
    media3Title: 'Responsive Citizen Service',
    media3Sub: 'Vetted Teams Serving Communities',
    media3Meta: 'Federal &middot; State &middot; Municipal',
    rapidDesc: 'Pre-vetted public-sector talent pools and streamlined submittal workflows fill urgent agency staffing gaps quickly, preventing case backlogs and service delays.',
    postDesc: 'Support continues after placement\u2014covering agency onboarding, system/badge integration, and ongoing check-ins with program supervisors.'
  }
};

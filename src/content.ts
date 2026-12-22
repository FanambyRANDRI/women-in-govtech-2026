// All page copy that repeats in a pattern lives here.

export const CHALLENGE_URL = "https://govstack.global/women-in-govtech-challenge-iii-2o26/"
export const asset = (p: string) => `${import.meta.env.BASE_URL}assets/${p}`

export const nav = [
  { id: "context", label: "Context" },
  { id: "people", label: "Problem statement" },
  { id: "problem", label: "Solution" },
  { id: "design", label: "Design" },
  { id: "build", label: "Build" },
  { id: "safeguards", label: "Safeguards" },
  { id: "outcome", label: "Outcome" },
]

export const glossary: Record<string, string> = {
  BPMN: "Business Process Model and Notation",
  CWAC: "Community Welfare Assistance Committee",
  WDC: "Ward Development Committee",
  DPI: "Digital Public Infrastructure",
  G2P: "Government-to-Person (payments)",
  GSB: "Government Service Bus, Zambia's data exchange layer",
  MOSIP: "Modular Open Source Identity Platform",
  NRC: "National Registration Card (national ID)",
  OpenG2P: "Open-source platform for beneficiary registration and payments",
  PBMS: "Programme Beneficiary Management System",
  "SCT / DECT / CDF": "Social Cash Transfer / Drought Emergency Cash Transfer / Constituency Development Fund",
  ODK: "Open Data Kit, offline data collection app",
  USSD: "Menu codes like *123# that work on any phone",
  MLGRD: "Ministry of Local Government and Rural Development",
}

// Three facts for the hero strip. All come from the decks or the user.
export const asIs = [
  ["Awareness", "Word of mouth only. Some eligible people never hear about it."],
  ["Registration", "Paper forms at a community desk. Long queues, handwriting errors, duplicates."],
  ["Eligibility check", "ID card checked by hand against lists of people on other benefits. Takes days."],
  ["Work and attendance", 'Paper sign-in sheets. Easy to falsify, so "ghost workers" get paid.'],
  ["Expenditure reporting", "Supervisors physically carry paper returns to the council. Returns get lost."],
  ["Payment", "Cash at a school or community hall, weeks or months late, with no receipt."],
  ["Grievance", "Complaints only in person, with no tracking. Many are simply lost."],
]

export const personas = [
  { img: "bwalya", scene: 'Hears about the programme by word of mouth, then queues at a community desk to register on paper.', name: "Bwalya Mulenga", age: 34, role: "Applicant · subsistence farmer", need: "Wants to register once, close to home, and get her ZMW 600 on time without repeated trips.", primary: true },
  { img: "joseph", scene: 'Copies her details onto a paper form by hand. Errors creep in and duplicates slip through.', name: "Joseph Banda", age: 38, role: "Field agent · community welfare committee", need: "Needs registration that catches duplicates, because he answers for who gets enrolled." },
  { img: "mutale", scene: 'Ticks attendance on paper sheets that are easy to fake, then carries the returns to the council.', name: "Mutale Chanda", age: 41, role: "Worksite supervisor", need: "Needs to record attendance and send it on without carrying paper to the council." },
  { img: "grace", scene: 'Rebuilds payroll by hand from paper returns. Pay goes out in cash, weeks or months late.', name: "Grace Mumba", age: 45, role: "Finance officer · local authority", need: "Needs verified attendance data so payroll stops being manual reconciliation." },
  { img: "patrick", scene: "Can't see progress across worksites, so can't confirm the public works were actually built.", name: "Patrick Tembo", age: 50, role: "District engineering officer", need: "Needs to see progress across worksites to confirm the public works actually get built." },
  { img: "mary", scene: 'Has no live numbers on enrolment, attendance or payment to report to Cabinet.', name: "Mary Phiri", age: 42, role: "M&E officer · Ministry of Local Government", need: "Needs national numbers on enrolment, attendance and payment to report to Cabinet." },
]

export const gaps = [
  { gap: "Gender", today: "Women carry most domestic work and childcare, which limits worksite attendance. Remote worksites raise safety concerns.", fix: "Flexible attendance schedules, female-only worksite options, childcare support or lighter-duty categories.", hl: true },
  { gap: "Mobility", today: "Repeated trips are a barrier for people with disabilities, older people and carers of infants.", fix: "Mobile registration units, proxy attendance, payment straight to a phone." },
  { gap: "Literacy", today: "Paper forms assume people can read.", fix: "Field agent reads questions aloud and enters answers; USSD voice menus; pictorial guides." },
  { gap: "Digital divide", today: "Mobile money assumes phone ownership and coverage.", fix: "USSD by default (no smartphone needed), offline tablets, agent-assisted cash-out." },
  { gap: "Language", today: "Information is mostly in English.", fix: "SMS and agents in Bemba, Nyanja and Tonga; community radio." },
]

export const compare = [
  ["Awareness", "Word of mouth", "SMS/USSD to eligible people from the Social Registry, plus community radio in local languages", "Messaging"],
  ["Registration", "Paper forms, duplicates", "One visit: field agent registers the applicant on a tablet with fingerprint capture and consent", "Registration, Identity, Consent"],
  ["Eligibility check", "Manual, days", "Automatic cross-check against the registry and exclusion lists through the Government Service Bus; result by SMS", "Digital Registries, Information Mediator"],
  ["Work and attendance", "Paper sheets", "Fingerprint and GPS check-in on the supervisor's tablet, works offline and syncs later", "Workflow"],
  ["Expenditure reporting", "Paper carried to council", "Payroll generated from verified attendance; finance officer approves on screen", "Workflow"],
  ["Payment", "Cash, weeks late", "ZMW 600 to MTN, Airtel or Zamtel mobile money via G2P Bridge, with an SMS receipt, within 48 hours (design target)", "Payments"],
  ["Grievance", "In person, untracked", "USSD *123# or SMS, with a case number and status updates", "Messaging, Workflow"],
]

export const screens = [
  { file: "01-consent", w: 390, h: 878, n: "1", title: "Consent", who: "Bwalya reads or hears it", bb: "Consent", alt: "Consent screen" },
  { file: "02-personal-information", w: 390, h: 925, n: "2", title: "Personal information", who: "Joseph enters", bb: "Registration", alt: "Personal information form" },
  { file: "03-payment-details", w: 390, h: 723, n: "3", title: "Payment details", who: "Joseph enters", bb: "Payments", alt: "Payment details form" },
  { file: "04-location-household", w: 390, h: 933, n: "4", title: "Location & household", who: "Joseph enters", bb: "Digital Registries", alt: "Location and household form" },
  { file: "05-biometric-capture", w: 374, h: 580, n: "5", title: "Biometric capture", who: "Bwalya gives a fingerprint", bb: "Identity", alt: "Biometric capture screen" },
  { file: "06-checking-eligibility", w: 374, h: 580, n: "6", title: "Checking eligibility", who: "Joseph waits for the result", bb: "Workflow", alt: "Checking eligibility loading screen" },
  { file: "07-eligible", w: 390, h: 844, n: "7a", title: "Eligible", who: "Reference number and next steps", bb: "Messaging", alt: "Eligible result screen" },
  { file: "08-not-eligible", w: 382, h: 699, n: "7b", title: "Not eligible", who: "States the exact reason", bb: "Messaging", alt: "Not eligible result screen with the specific reason" },
  { file: "09-check-answers", w: 390, h: 1317, n: "8", title: "Check answers & submit", who: "Bwalya confirms", bb: "Registration, Workflow", alt: "Check your answers summary with submit button" },
]

export const principles = [
  ["Assisted, not self-service.", "Many applicants have low literacy, so the agent reads each question aloud. Screens carry one topic each, with large targets."],
  ["A refusal must say why.", 'The "not eligible" screen names the reason, for example already receiving Social Cash Transfer, instead of a generic error.'],
  ["Any phone works.", "Grievances and consent withdrawal also go through USSD *123#, so a basic phone is enough."],
  ["Not done yet:", "the grievance flow and the local-language toggle are in the service design but weren't prototyped or added to the process model."],
]

export const processList = [
  ["Consent", "(applicant). The applicant agrees to share personal information. This starts the process."],
  ["Registration", "(field agent). Enters the data and submits the registration, which is recorded on the OpenG2P tablet."],
  ["Eligibility check", "(automated). Eligible? If not, an information update is requested, the applicant is notified and the application is rejected."],
  ["Biometrics", "(applicant). Once notified of success, the applicant provides biometric information for the 10-day cycle."],
  ["Attendance", "(supervisor). Records worksite attendance for the 10 days on the ODK Collect tablet."],
  ["Payroll", "(automated, after the 10-day work cycle). In parallel, the finance officer is notified after one minute that payroll is ready for review."],
  ["Approval", "(finance officer). Reviews and approves the payroll. If not approved, the payment is rejected."],
  ["Payment", "(finance officer). Payment is disbursed, the beneficiary record is updated for the next cycle, and the applicant is notified. The work cycle is complete."],
]

export const liquio = [
  { id: "consent", tab: "Consent", file: "1-consent", w: 1280, h: 686, alt: "Liquio: consent screen listing the three uses of the applicant's data", cap: "Consent first, in plain language: what is collected, why, and how to withdraw (*123#)." },
  { id: "personal", tab: "1 · Personal", file: "2-personal-information", w: 1280, h: 686, alt: "Liquio: step 1 of 3, personal information", cap: "Step 1 · Personal information: name, ID card (NRC) number, date of birth, gender." },
  { id: "payment", tab: "2 · Payment", file: "3-payment-details", w: 1280, h: 686, alt: "Liquio: step 2 of 3, mobile money provider and number", cap: "Step 2 · Payment: provider (MTN, Airtel, Zamtel) and wallet number." },
  { id: "location", tab: "3 · Location", file: "4-location-household", w: 1280, h: 686, alt: "Liquio: step 3 of 3, district, ward, village, household size", cap: "Step 3 · Location and household: links the applicant to a ward committee and worksite." },
  { id: "pdf", tab: "Summary PDF", file: "5-generated-pdf", w: 1280, h: 686, alt: "Liquio: generated check-your-answers PDF", cap: "Generated summary PDF, so the applicant can confirm before submitting." },
  { id: "template", tab: "PDF template", file: "pdf-template-editor", w: 1600, h: 867, alt: "Liquio PDF template editor with variables bound to form fields", cap: "Behind it: the PDF template, with each line bound to a form variable." },
]

export const reuse = [
  ["ID number, entered once.", "The same field feeds digital ID, the eligibility check and the beneficiary record, so nobody re-types it."],
  ["Mobile money block.", "Provider and number form one component that other cash transfer programmes could reuse."],
  ["Consent block.", "A generic consent pattern that works for any government service."],
  ["District and ward.", "Meant to come from a shared registry, so a boundary change updates every form."],
]

export const honestGaps = [
  'The "I\'m not on another benefit programme" declaration is designed but not yet built.',
  "Household size is a text field; it should be a number.",
  "Biometric capture and the automated eligibility check are process steps, not live integrations. The sandbox has no MOSIP or GSB connection.",
]

export const dataModel: { group: string; rows: [string, string, string][] }[] = [
  { group: "personalInformation", rows: [
    ["Full name", "fullNameTextString", "Identity, as on the ID card"],
    ["NRC number", "nrcNumberTextString", "Digital ID + eligibility check"],
    ["Date of birth", "dateOfBirthDate", "Age check"],
    ["Gender", "genderChoiceRadioGroup", "Monitoring, including the gender gap"],
  ] },
  { group: "paymentDetails", rows: [
    ["Provider", "mobileMoneyProviderChoiceRadioGroup", "Payment routing"],
    ["Wallet number", "mobileMoneyNumberNumber", "Where ZMW 600 is paid"],
  ] },
  { group: "locationAndHousehold", rows: [
    ["District", "districtTextString", "Worksite area"],
    ["Ward", "wardTextString", "Ward committee link"],
    ["Community / village", "villageNameTextString", "Nearest worksite"],
    ["Household size", "peopleInHouseholdTextString", "Targeting"],
  ] },
  { group: "consent", rows: [
    ["Data-sharing consent", "consentMultipleChoiceCheckboxGroup", "Data Protection Act 2021"],
    ["Non-participation declaration", "not built yet", "Exclusion lists"],
  ] },
]

export const feedback = [
  ["Separate system actions from human tasks, and use gateways for decisions.", "The model has a lane per role, automated tasks for the eligibility check and payroll, decision gateways for eligibility and payroll approval, and a parallel gateway for the finance officer's review notice."],
  ["Model what happens when things fail.", "Not eligible → the applicant is notified and the application ends, and the prototype's \"Not eligible\" screen states the reason. Payroll not approved → payment rejected."],
  ["Name the GovStack building blocks explicitly.", "Every screen, form field and process step is mapped to a building block."],
  ["Make clear how the grievance channel works.", "Grievance by USSD and SMS is part of the service design and linked from every screen's footer. It is not yet in the process model or the prototype."],
  ["Consider offline use and integration dependencies.", "Offline attendance capture with later sync went into the design assumptions. Integration risks went into the safeguards."],
]

export const risks = [
  { area: "Identity", risk: "rural citizens without an ID card, or whose fingerprints don't scan, get excluded.", fix: "mobile enrolment units, community attestation as a fallback, a grievance path for biometric failures.", law: "National Registration Act · Data Protection Act 2021" },
  { area: "Payments", risk: "no rules for bulk government payments; few mobile money agents in remote areas.", fix: "a Bank of Zambia G2P directive, more rural agents, agent-assisted cash-out.", law: "National Payment Systems Act 2007" },
  { area: "Data protection", risk: "no specific guidance on biometrics in social programmes; weak rural enforcement.", fix: "recorded consent, collect only what's needed, withdrawal by USSD, yearly impact assessments.", law: "Data Protection Act No. 3 of 2021" },
  { area: "Data exchange", risk: "agencies' systems don't talk to each other.", fix: "extend the Government Service Bus mandate, open exchange standards, log every data request.", law: "Electronic Government Act 2021" },
  { area: "Cybersecurity", risk: "many integration points between ID, registry, banks and mobile money.", fix: "end-to-end encryption, multi-factor login for finance staff, penetration tests twice a year, an incident team.", law: "Electronic Government Act 2021" },
  { area: "Automated decisions", risk: "any AI used for fraud flags or targeting could quietly exclude vulnerable groups.", fix: "a person reviews every automated refusal, plus explainability and regular bias audits.", law: "Proposed AI governance framework (SMART Zambia Institute)" },
]

export const dpi = [
  ["Data exchange", "Government Service Bus", "Implemented", "SMART Zambia Institute"],
  ["Digital identity", "MOSIP-based ID / NRC / INRIS", "MOSIP pilot; INRIS planned", "Ministry of Home Affairs"],
  ["Payments", "Mobile money, banks, G2P Bridge", "Implemented", "Bank of Zambia"],
  ["Consent", "OpenG2P consent module", "Partial", "Data Protection Commissioner"],
  ["e-Signature", "eSignet", "Planned", "SMART Zambia Institute"],
  ["e-Government platform", "services.gov.zm, OpenG2P", "Implemented, expanding", "SMART Zambia Institute"],
]

export const learned = [
  "Digital public infrastructure only works if it serves people. Understanding each person's story, what Bwalya, Joseph or Grace actually go through, is how you build a human-centred system that works for everyone.",
  "Grievance is not an extra. It is how the system hears back, improves and adjusts to what people need, while staying interoperable. The unhappy paths matter as much as the happy one.",
  "Inclusion is a must. Look at every angle so no one is left behind when a service goes digital: assess whether the country and its people are ready, as our prioritisation and cost-benefit analysis did, and close the gaps before switching over.",
]

export const nextSteps = [
  "Add the grievance flow to the process model and prototype it, including the USSD menu.",
  "Test the assisted registration with field agents and applicants, in local languages.",
  "Design the supervisor and finance officer screens, and the offline attendance sync.",
]

export const MENTORS = ["Tumelo Joy", "Temitope Balogun"]
export const TEAM_LEAD = { name: "Temwani Msiska", note: "Team lead · pitch co-presenter" }
export const streams = [
  {
    name: "Design stream",
    work: "Service design and blueprint, the As-is → To-be journey, wireframes and the prototype",
    members: [
      { name: "Temwani Msiska", lead: true },
      { name: "Diana Zhou" },
      { name: "Samar Alarif" },
    ],
  },
  {
    name: "Development stream",
    work: "BPMN process model, To-Be service mapping, the Liquio form and its interaction",
    members: [
      { name: "Fanamby Randriamahenintsoa", lead: true, note: "Pitch co-presenter" },
      { name: "Veronyca Osanya" },
      { name: "Mane Ismael Absieh" },
    ],
  },
] as { name: string; work: string; members: { name: string; lead?: boolean; note?: string }[] }[]

// External references, each opened and checked against what the page cites it for.
export const src = {
  pay: { href: "https://www.lusakatimes.com/2026/07/16/k1-2-million-cfw-funds-disbursed-in-lundazi/", title: "K1.2 million CfW funds disbursed in Lundazi", by: "Lusaka Times, 2026", used: "ZMW 600 for 10 days of community work" },
  scale: { href: "https://znbc.co.zm/?p=9656", title: "Cabinet expands Cash for Work programme", by: "ZNBC, December 2025", used: "expansion from 87 to all 116 districts" },
  momentum: { href: "https://www.codevelop.fund/zambia", title: "Zambia: eKYC, identity and G2P payments", by: "Co-Develop", used: "OpenG2P rollout and MOSIP-based eKYC used for drought relief" },
  specs: { href: "https://specs.govstack.global/technical-specifications/building-blocks", title: "GovStack building block specifications", by: "GovStack", used: "the building blocks named in the solution" },
  liquio: { href: "https://www.liquio.tech/", title: "Liquio, low-code platform for government services", by: "Liquio", used: "the platform the application form was built on" },
  challenge: { href: "https://kitsoft.ua/news/govstack-women-in-govtech-challenge-participants-from-85-countries-created-public-service-prototypes-on-liquio", title: "Participants from 85 countries created prototypes on Liquio", by: "Kitsoft, 2026", used: "the challenge cohort: over 200 participants from 85 countries" },
  dpa: { href: "https://www.parliament.gov.zm/node/8853", title: "The Data Protection Act, 2021", by: "National Assembly of Zambia", used: "consent and data-protection safeguards" },
  safeguards: { href: "https://www.undp.org/press-releases/un-releases-universal-dpi-safeguards-framework-promote-safe-and-inclusive-digital-public-infrastructure", title: "Universal DPI Safeguards Framework", by: "UN / UNDP, 2024", used: "safe and inclusive DPI principles" },
  zmSafeguards: { href: "https://www.undp.org/digital/blog/dpi-safeguards-come-online-zambias-next-phase-digital-integration", title: "DPI Safeguards come online in Zambia", by: "UNDP", used: "Zambia putting the safeguards into practice" },
  dpimap: { href: "https://dpimap.org/", title: "DPI Map", by: "UCL", used: "Zambia's DPI stack" },
}

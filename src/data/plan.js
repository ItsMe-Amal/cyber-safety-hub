export const PLAN_COPY = {
  eyebrow: "STEP {step} OF 3",
  counter: "{step} / 3",
  backToHomeLabel: "Back to home",
  pageTitle: "Family Incident Plan",
  requiredNote: "Required",
  buttons: {
    back: "Back",
    continue: "Continue",
    review: "Review plan",
    edit: "Edit plan",
    download: "Download PDF",
    restart: "Start again",
  },
  validation: {
    title: "Please add the two required details before continuing.",
    householdName: "Household name is required.",
    primaryContact: "Primary contact is required.",
  },
  privacyNote: "This plan stays on your device. The website does not collect or send your answers.",
};

export const PLAN_STEPS = [
  {
    id: "family",
    shortTitle: "Family",
    title: "Tell us about your family.",
    intro: "Two minutes. We'll generate a one-page plan you can stick on the fridge - or print and tuck in a wallet.",
  },
  {
    id: "response",
    shortTitle: "Response",
    title: "Set the first move.",
    intro: "Choose who gets told, where evidence goes, and what your family checks before replying to anyone online.",
  },
  {
    id: "done",
    shortTitle: "Done",
    title: "If something goes sideways, you'll be ready.",
    intro: "Your printable plan is built from your answers. Download it, then keep a copy where the family can find it quickly.",
  },
];

export const FAMILY_FIELDS = [
  {
    id: "householdName",
    label: "Household name",
    hint: "Stays on your device.",
    type: "text",
    placeholder: "The O'Connor family",
    required: true,
    autoComplete: "organization",
  },
  {
    id: "primaryContact",
    label: "Primary contact for incidents",
    hint: "The person everyone tells first.",
    type: "text",
    placeholder: "Sile (mum)",
    required: true,
    autoComplete: "name",
  },
  {
    id: "kidsCount",
    label: "Number of kids on a device",
    type: "choice",
    options: ["1", "2", "3", "4+"],
  },
  {
    id: "youngestAge",
    label: "Youngest age range",
    type: "choice",
    options: ["5-10", "11-14", "15-17", "Mixed"],
  },
  {
    id: "state",
    label: "State or territory",
    hint: "So we point you to Australian resources first.",
    type: "select",
    options: ["ACT", "NSW", "NT", "QLD", "SA", "TAS", "VIC", "WA"],
  },
];

export const RESPONSE_FIELDS = [
  {
    id: "backupContact",
    label: "Backup trusted adult",
    hint: "Someone safe if the primary contact is unavailable.",
    type: "text",
    placeholder: "Aunty, neighbour, coach, teacher",
    autoComplete: "name",
  },
  {
    id: "evidencePlace",
    label: "Where screenshots are saved",
    hint: "Pick one place so nobody deletes evidence by accident.",
    type: "text",
    placeholder: "Family photos folder / parent's phone",
  },
  {
    id: "firstPlatform",
    label: "Platform to check first",
    hint: "Start where the message or contact happened.",
    type: "select",
    options: ["Instagram", "TikTok", "Snapchat", "Discord", "Gaming chat", "Email", "SMS", "Not sure"],
  },
  {
    id: "familyPhrase",
    label: "Family safety phrase",
    hint: "A short phrase that means: stop, screenshot, tell someone.",
    type: "text",
    placeholder: "Pause and show me",
  },
  {
    id: "deviceCheck",
    label: "Device check rule",
    type: "choice",
    options: ["Do it together", "Parent checks first", "Teen shows trusted adult", "Use official app only"],
  },
];

export const DEFAULT_PLAN_VALUES = {
  householdName: "",
  primaryContact: "",
  kidsCount: "2",
  youngestAge: "11-14",
  state: "QLD",
  backupContact: "",
  evidencePlace: "",
  firstPlatform: "Instagram",
  familyPhrase: "Pause and show me",
  deviceCheck: "Do it together",
};

export const PLAN_SUMMARY_LABELS = {
  householdName: "Household",
  primaryContact: "Primary contact",
  kidsCount: "Kids on devices",
  youngestAge: "Youngest age",
  state: "State/Territory",
  backupContact: "Backup adult",
  evidencePlace: "Evidence saved in",
  firstPlatform: "Check first",
  familyPhrase: "Safety phrase",
  deviceCheck: "Device rule",
};

export const PLAN_ACTIONS = [
  {
    title: "Stop. Do not tap, reply, pay, or send more images.",
    body: "Put the phone down for 60 seconds. The pause is part of the plan.",
  },
  {
    title: "Screenshot the message, sender, profile, and timestamp.",
    body: "Save evidence before blocking or deleting anything.",
  },
  {
    title: "Tell {primaryContact} using the family safety phrase: \"{familyPhrase}\".",
    body: "No blame. The goal is to make the next step calm and fast.",
  },
  {
    title: "Open the official app or website by typing it yourself.",
    body: "Never use the link inside the suspicious message to check the issue.",
  },
  {
    title: "Report scams to Scamwatch. Report image threats or grooming to eSafety.",
    body: "If identity details were shared, contact IDCARE for free support.",
  },
  {
    title: "Block the account, change passwords if needed, then review privacy settings.",
    body: "Start with {firstPlatform}, then check email and banking if links were opened.",
  },
];

export const HELP_RESOURCES = [
  {
    name: "Kids Helpline",
    detail: "24/7 support for 5-25 yrs",
    contact: "1800 55 1800",
  },
  {
    name: "eSafety Commissioner",
    detail: "Report online harm",
    contact: "esafety.gov.au",
  },
  {
    name: "IDCARE",
    detail: "Identity and cyber support",
    contact: "1800 595 160",
  },
  {
    name: "Lifeline",
    detail: "24/7 crisis support",
    contact: "13 11 14",
  },
  {
    name: "Scamwatch",
    detail: "Report scams - ACCC",
    contact: "scamwatch.gov.au",
  },
  {
    name: "ACSC",
    detail: "National cyber security guidance",
    contact: "cyber.gov.au",
  },
];

export const PLAN_NOTICES = {
  notCrisis: "Cyber Safety Hub is an educational resource, not a crisis service. If someone is in immediate danger, call 000.",
  printable: "Print this page or download the PDF and keep it somewhere visible.",
};

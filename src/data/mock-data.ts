export type StudentProfile = {
  name: string;
  program: string;
  intake: string;
  country: string;
  residence: string;
  rhythm: string;
  confidenceScore: number;
};

export type PlanAction = {
  id: string;
  title: string;
  slot: string;
  detail: string;
  owner: string;
  impact: string;
};

export type TodayPlan = {
  headline: string;
  context: string;
  focusWindow: string;
  effort: string;
  signal: string;
  actions: PlanAction[];
};

export type SemesterMilestone = {
  id: string;
  title: string;
  due: string;
  status: "done" | "current" | "next";
  detail: string;
};

export type SemesterTracker = {
  completed: number;
  total: number;
  progress: number;
  summary: string;
  milestones: SemesterMilestone[];
};

export type StatusIndicator = {
  id: string;
  label: string;
  state: string;
  detail: string;
  progress: number;
  tone: "sky" | "emerald" | "violet" | "amber";
};

export type SmartAlert = {
  id: string;
  title: string;
  detail: string;
  window: string;
  action: string;
  tone: "info" | "warning" | "success";
};

export type JourneyTask = {
  id: string;
  title: string;
  status: "done" | "next" | "upcoming";
  urgency: string;
  eta: string;
  description: string;
  steps: string[];
  note: string;
};

export type JourneyStage = {
  id: string;
  title: string;
  window: string;
  summary: string;
  progress: number;
  tasks: JourneyTask[];
};

export type BelongingRecommendation = {
  id: string;
  title: string;
  category: string;
  reason: string;
  time: string;
  vibe: string;
  members: string;
  tags: string[];
};

export type LifeSetupTrack = {
  id: string;
  title: string;
  description: string;
  estimate: string;
  bestMoment: string;
  status: string;
  icon: "wallet" | "map" | "heart";
  steps: string[];
  outcomes: string[];
};

export type CompanionAction = {
  title: string;
  detail: string;
  cta: string;
  icon:
    | "wallet"
    | "calendar"
    | "book"
    | "users"
    | "shield"
    | "briefcase"
    | "map"
    | "heart";
};

export type CompanionCard = {
  title: string;
  detail: string;
  tag: string;
};

export type CompanionLink = {
  label: string;
  href: string;
  caption: string;
};

export type CompanionPrompt = {
  id: string;
  label: string;
  hint: string;
  response: {
    title: string;
    summary: string;
    note: string;
    cards: CompanionCard[];
    actions: CompanionAction[];
    links: CompanionLink[];
  };
};

export const studentProfile: StudentProfile = {
  name: "Mina Rahman",
  program: "MS Computer Science",
  intake: "Spring 2026 intake",
  country: "Bangladesh",
  residence: "South Campus housing",
  rhythm: "Week 2 on campus",
  confidenceScore: 84,
};

export const todayPlan: TodayPlan = {
  headline:
    "If you do nothing else today, complete your bank setup and attend the Global Welcome Mixer.",
  context:
    "These two moves unlock payroll readiness, reduce admin drag, and give you an immediate support circle before the weekend.",
  focusWindow: "Friday, April 10",
  effort: "42 min active time",
  signal:
    "You are past the highest-risk immigration steps. Life setup and belonging are the highest leverage moves now.",
  actions: [
    {
      id: "bank-verification",
      title: "Finish your campus bank verification",
      slot: "11:30 AM",
      detail:
        "Bring passport, I-20 copy, and BU ID so your account can move from pending to active today.",
      owner: "Life setup",
      impact: "Prevents payroll and payment delays",
    },
    {
      id: "ship-review",
      title: "Review your health insurance portal decision",
      slot: "Before 4:00 PM",
      detail:
        "Even if you keep BU coverage, checking the portal now removes last-minute confusion before Monday.",
      owner: "Health",
      impact: "Protects the April 13 deadline",
    },
    {
      id: "welcome-mixer",
      title: "Go to the Global Welcome Mixer",
      slot: "6:00 PM",
      detail:
        "This event is already filtered for graduate international students in CS, Data Science, and Product.",
      owner: "Belonging",
      impact: "Builds your first local network",
    },
  ],
};

export const semesterTracker: SemesterTracker = {
  completed: 8,
  total: 12,
  progress: 67,
  summary:
    "The risky compliance tasks are mostly closed. Your next lift is converting setup tasks into routines that make the semester feel manageable.",
  milestones: [
    {
      id: "arrival-docs",
      title: "Arrival document check",
      due: "Completed Apr 7",
      status: "done",
      detail: "SEVIS check-in accepted and your digital travel folder is complete.",
    },
    {
      id: "campus-basics",
      title: "Campus basics activated",
      due: "Completed Apr 8",
      status: "done",
      detail: "Terrier Card, Wi-Fi, Blackboard, and student email are already live.",
    },
    {
      id: "life-setup",
      title: "Banking + health insurance",
      due: "Due Apr 10",
      status: "current",
      detail: "Two short flows remain and both directly lower stress next week.",
    },
    {
      id: "academic-anchor",
      title: "Academic anchor plan",
      due: "Due Apr 12",
      status: "next",
      detail: "Pick one professor, one office hour slot, and one study routine.",
    },
    {
      id: "career-intro",
      title: "Career services onboarding",
      due: "Due Apr 15",
      status: "next",
      detail: "Set up Handshake and learn which opportunities fit F-1 rules.",
    },
  ],
};

export const statusIndicators: StatusIndicator[] = [
  {
    id: "immigration",
    label: "Immigration",
    state: "On track",
    detail: "SEVIS check-in accepted and travel docs stored safely.",
    progress: 78,
    tone: "emerald",
  },
  {
    id: "academics",
    label: "Academics",
    state: "Needs one anchor",
    detail: "Lock your office hours plan before add/drop feels rushed.",
    progress: 62,
    tone: "sky",
  },
  {
    id: "life-setup",
    label: "Life setup",
    state: "Two blockers left",
    detail: "Banking and insurance are the only admin items still creating drag.",
    progress: 58,
    tone: "amber",
  },
  {
    id: "belonging",
    label: "Belonging",
    state: "Building momentum",
    detail: "You already have three relevant communities surfaced for you.",
    progress: 44,
    tone: "violet",
  },
];

export const smartAlerts: SmartAlert[] = [
  {
    id: "insurance",
    title: "Health insurance decision due in 3 days",
    detail:
      "Your waiver or confirmation window closes on Monday, April 13. The guided flow is ready with the exact fields you need.",
    window: "3 days left",
    action: "Open insurance flow",
    tone: "warning",
  },
  {
    id: "add-drop",
    title: "Add/drop reflection closes on Tuesday, April 14",
    detail:
      "If one course feels too fast, talk with your adviser now instead of waiting for the weekend.",
    window: "4 days left",
    action: "Review academic checklist",
    tone: "info",
  },
  {
    id: "mixer",
    title: "Global Welcome Mixer tonight at 6:00 PM",
    detail:
      "Low-pressure event with other new international students in graduate tech programs.",
    window: "Tonight",
    action: "Reserve a spot",
    tone: "success",
  },
];

export const journeyStages: JourneyStage[] = [
  {
    id: "pre-arrival",
    title: "Pre-arrival",
    window: "Before landing",
    summary:
      "Most of this stage is complete. Keep your arrival folder organized so the first week stays light.",
    progress: 88,
    tasks: [
      {
        id: "upload-docs",
        title: "Upload your immigration and identity folder",
        status: "done",
        urgency: "Closed",
        eta: "15 min",
        description:
          "All travel, visa, and admission files live in one place for quick access.",
        steps: [
          "Keep digital copies of passport, I-20, visa page, and BU admission letter.",
          "Save offline copies to your phone in case airport Wi-Fi fails.",
          "Share the folder with one trusted family member.",
        ],
        note:
          "This is one of the best stress reducers because every future form asks for the same documents.",
      },
      {
        id: "housing-plan",
        title: "Confirm your move-in and first grocery run",
        status: "done",
        urgency: "Closed",
        eta: "20 min",
        description:
          "Arriving with a mini plan lowers the first-night scramble dramatically.",
        steps: [
          "Save your housing check-in instructions and building contact.",
          "Identify one nearby grocery store and one pharmacy.",
          "Pin your route from campus to housing in Google Maps.",
        ],
        note:
          "Knowing your first 24 hours is often more calming than trying to plan the whole month.",
      },
    ],
  },
  {
    id: "first-week",
    title: "First week",
    window: "Days 1 to 7",
    summary:
      "This is your current operating zone: admin basics, one academic anchor, and one belonging moment.",
    progress: 64,
    tasks: [
      {
        id: "bank-account",
        title: "Open and verify your bank account",
        status: "next",
        urgency: "High leverage today",
        eta: "20 min",
        description:
          "This removes payment friction and gives you a clean foundation for part-time pay and daily spending.",
        steps: [
          "Bring passport, I-20 copy, BU ID, and local address details.",
          "Confirm whether your debit card is mailed or ready for pickup.",
          "Enable mobile alerts so the first transactions feel safe.",
        ],
        note:
          "Do this before optional errands. It is one of the few tasks that can quietly create problems later if delayed.",
      },
      {
        id: "academic-anchor",
        title: "Create one academic anchor routine",
        status: "next",
        urgency: "Do within 48 hours",
        eta: "25 min",
        description:
          "Choose one professor, one office hour slot, and one study block that repeats every week.",
        steps: [
          "Identify the course that feels most unfamiliar right now.",
          "Email the professor or TA with one useful question.",
          "Block a recurring study session in your calendar.",
        ],
        note:
          "International students often over-focus on admin. One academic routine balances the semester quickly.",
      },
      {
        id: "welcome-event",
        title: "Attend one low-pressure community event",
        status: "upcoming",
        urgency: "Tonight is ideal",
        eta: "60 min",
        description:
          "Pick a room where you can meet peers without needing to network aggressively.",
        steps: [
          "Choose an event that already matches your program or identity.",
          "Arrive with one simple question: 'How are you settling in?'",
          "Leave with two names and one group chat invite.",
        ],
        note:
          "Belonging compounds. One small event now is more useful than endlessly browsing campus groups.",
      },
    ],
  },
  {
    id: "first-month",
    title: "First month",
    window: "Weeks 2 to 4",
    summary:
      "Once the basics are stable, the goal shifts to confidence: routines, support systems, and early career clarity.",
    progress: 37,
    tasks: [
      {
        id: "budget-rhythm",
        title: "Build a simple monthly budget rhythm",
        status: "upcoming",
        urgency: "Next week",
        eta: "25 min",
        description:
          "Use one spending review habit instead of trying to micromanage every purchase.",
        steps: [
          "Split your budget into rent, food, transit, and buffer.",
          "Set a weekly review reminder every Sunday evening.",
          "Track only the categories that cause anxiety, not everything.",
        ],
        note:
          "A light budget is easier to sustain, especially when exchange-rate stress is already in the background.",
      },
      {
        id: "career-visibility",
        title: "Get visible to career services early",
        status: "upcoming",
        urgency: "Before Apr 15",
        eta: "30 min",
        description:
          "Start by understanding opportunities that match your visa rules rather than applying blindly.",
        steps: [
          "Activate Handshake and complete your headline.",
          "Attend one international-student career session.",
          "Save two roles that fit on-campus work or future CPT goals.",
        ],
        note:
          "Early clarity prevents a lot of CPT and OPT confusion later.",
      },
    ],
  },
  {
    id: "ongoing",
    title: "Ongoing",
    window: "The rest of semester one",
    summary:
      "After the initial setup, your companion becomes a weekly prioritization tool instead of a task dump.",
    progress: 22,
    tasks: [
      {
        id: "weekly-plan",
        title: "Run a weekly focus reset every Sunday",
        status: "upcoming",
        urgency: "Weekly",
        eta: "10 min",
        description:
          "Use one short planning session to decide what matters before Monday starts.",
        steps: [
          "Choose one academic win, one admin task, and one social action.",
          "Check for deadlines in the next seven days.",
          "Move anything non-essential out of your main list.",
        ],
        note:
          "The goal is clarity, not productivity theater. Three meaningful priorities is enough.",
      },
      {
        id: "work-authorization",
        title: "Maintain a CPT and OPT readiness notebook",
        status: "upcoming",
        urgency: "Monthly",
        eta: "15 min",
        description:
          "Keep rules, deadlines, and career notes in one place so you are not rebuilding context later.",
        steps: [
          "Save official office links and workshop dates.",
          "Track internships or roles that might need work authorization questions.",
          "Write down every rule you hear and verify it later with ISSO.",
        ],
        note:
          "This turns immigration and career prep into one steady habit instead of a panic cycle.",
      },
    ],
  },
];

export const belongingRecommendations: BelongingRecommendation[] = [
  {
    id: "global-product-club",
    title: "Global Product Club",
    category: "Career + peers",
    reason:
      "Popular among BU graduate students in CS and Information Systems who want low-pressure networking.",
    time: "Wednesday, 6:30 PM",
    vibe: "Small discussion circles",
    members: "120 active students",
    tags: ["Tech", "International", "Career"],
  },
  {
    id: "issso-peer-cafe",
    title: "ISSO Peer Cafe",
    category: "International community",
    reason:
      "Designed specifically for students still figuring out housing, banking, and first-week routines.",
    time: "Friday, 4:00 PM",
    vibe: "Casual, no sign-up pressure",
    members: "Hosted weekly",
    tags: ["Support", "New students", "Graduate"],
  },
  {
    id: "women-in-computing",
    title: "Women in Computing Night",
    category: "Identity + mentoring",
    reason:
      "Based on your academic path and interest in finding senior students who have already navigated BU systems.",
    time: "Tuesday, 7:00 PM",
    vibe: "Mentorship and honest advice",
    members: "80 regular attendees",
    tags: ["Mentorship", "CS", "Community"],
  },
  {
    id: "fenway-walk",
    title: "Fenway Weekend Walk Group",
    category: "Life outside class",
    reason:
      "Recommended because low-commitment social routines usually feel safer than joining five clubs at once.",
    time: "Sunday, 10:00 AM",
    vibe: "Easy social entry point",
    members: "Open drop-in",
    tags: ["Wellbeing", "Boston", "Friends"],
  },
];

export const lifeSetupTracks: LifeSetupTrack[] = [
  {
    id: "banking",
    title: "Banking setup",
    description:
      "Turn a confusing account-opening process into a short, document-ready sequence.",
    estimate: "20 min",
    bestMoment: "Best done before lunch today",
    status: "Ready now",
    icon: "wallet",
    steps: [
      "Gather passport, I-20, BU ID, and your local Boston address.",
      "Choose whether you want a branch visit or campus partner appointment.",
      "Ask how long debit card activation and online banking usually take.",
      "Enable purchase alerts and save support numbers before leaving.",
    ],
    outcomes: [
      "No payroll or reimbursement delay",
      "Confidence using local payments immediately",
      "Lower fraud risk with alerts enabled",
    ],
  },
  {
    id: "transportation",
    title: "Transportation",
    description:
      "Build a reliable movement plan so commuting never feels like guesswork.",
    estimate: "15 min",
    bestMoment: "Weekend or after classes",
    status: "Can wait until tomorrow",
    icon: "map",
    steps: [
      "Add CharlieCard or contactless payment options to your phone.",
      "Save your most common routes: housing, campus, grocery store, and pharmacy.",
      "Check late-evening return options for events or study sessions.",
      "Store one backup rideshare option for bad weather days.",
    ],
    outcomes: [
      "Fewer late arrivals and missed check-ins",
      "Less stress navigating Boston after dark",
      "More confidence saying yes to events",
    ],
  },
  {
    id: "insurance",
    title: "Health insurance",
    description:
      "Get clear on your coverage choice before it becomes a deadline problem.",
    estimate: "18 min",
    bestMoment: "Before Monday, April 13",
    status: "Deadline approaching",
    icon: "heart",
    steps: [
      "Open the SHIP portal and verify whether you are confirming or waiving coverage.",
      "Compare your current plan against BU requirements before submitting anything.",
      "Screenshot your confirmation page and save it with your student records.",
      "Learn where to go for urgent care versus routine campus health questions.",
    ],
    outcomes: [
      "No surprise fees or missed waiver deadlines",
      "Better decisions when you actually need care",
      "One less system to decode later",
    ],
  },
];

export const companionPrompts: CompanionPrompt[] = [
  {
    id: "focus-week",
    label: "What should I focus on this week?",
    hint: "Prioritize the moves that reduce stress fastest.",
    response: {
      title: "This week, reduce admin risk first and social pressure second",
      summary:
        "Your biggest stress reducer is finishing two institutional tasks before layering on optional commitments. Once those are closed, pick one academic anchor and one easy community event.",
      note: "I am optimizing for clarity and emotional energy, not task volume.",
      cards: [
        {
          title: "Protect your admin runway",
          detail:
            "Finish bank verification and the health insurance portal so money and care access are not hanging over you.",
          tag: "Today",
        },
        {
          title: "Create one academic anchor",
          detail:
            "Email one professor or TA and pick one recurring study block so classes stop feeling abstract.",
          tag: "48 hours",
        },
        {
          title: "Choose one belonging moment",
          detail:
            "Attend a smaller event with graduate international students instead of trying to sample everything.",
          tag: "This week",
        },
      ],
      actions: [
        {
          title: "Open bank setup flow",
          detail: "Guided checklist with the exact documents you already have.",
          cta: "Start flow",
          icon: "wallet",
        },
        {
          title: "Preview your first-week checklist",
          detail: "See what is urgent, what can wait, and what is optional.",
          cta: "Open journey",
          icon: "calendar",
        },
        {
          title: "See a low-pressure community option",
          detail: "One event tonight that fits your program and stage.",
          cta: "View recommendation",
          icon: "users",
        },
      ],
      links: [
        {
          label: "Jump to your journey flow",
          href: "#journey",
          caption: "See stage-based tasks with explanations",
        },
        {
          label: "Review today’s alerts",
          href: "#alerts",
          caption: "Deadlines and events sorted by impact",
        },
      ],
    },
  },
  {
    id: "cpt-opt",
    label: "Explain CPT and OPT in simple terms",
    hint: "Turn visa language into plain-English career guidance.",
    response: {
      title: "Think of CPT as during-school work authorization and OPT as degree-linked work authorization around graduation",
      summary:
        "CPT is generally for practical training that connects to your studies while you are still in your program. OPT is typically used for work experience related to your degree closer to graduation or after finishing.",
      note:
        "Never treat summaries as official approval. Always verify with ISSO before accepting off-campus work.",
      cards: [
        {
          title: "CPT",
          detail:
            "Used while you are still a student, usually when the work experience ties back to your academic program.",
          tag: "During program",
        },
        {
          title: "OPT",
          detail:
            "Used for degree-related work experience near or after graduation, with separate application timing and rules.",
          tag: "Near graduation",
        },
        {
          title: "What matters now",
          detail:
            "You do not need to master every rule today. Start by learning which campus offices handle what.",
          tag: "Right now",
        },
      ],
      actions: [
        {
          title: "Meet career services early",
          detail:
            "Get role ideas that make sense for your status before you start applying.",
          cta: "Book intro",
          icon: "briefcase",
        },
        {
          title: "Save verified policy links",
          detail:
            "Keep one note with official office pages and workshop dates.",
          cta: "Create notebook",
          icon: "shield",
        },
        {
          title: "Map your career timeline",
          detail: "See when career prep becomes relevant in semester one.",
          cta: "View timeline",
          icon: "map",
        },
      ],
      links: [
        {
          label: "Add work authorization to your ongoing stage",
          href: "#journey",
          caption: "Turn uncertainty into a monthly habit",
        },
        {
          label: "See the first-month career checklist",
          href: "#journey",
          caption: "Start early without spiraling",
        },
      ],
    },
  },
  {
    id: "social-reset",
    label: "How do I avoid feeling isolated here?",
    hint: "Find a belonging strategy that feels manageable.",
    response: {
      title: "Do not aim for instant belonging. Aim for repeatable contact.",
      summary:
        "The fastest route to feeling grounded is usually one recurring group, one practical peer connection, and one routine outside class. You do not need a huge network in week two.",
      note: "Low-pressure repetition beats one high-pressure networking event.",
      cards: [
        {
          title: "Pick one recurring room",
          detail:
            "Weekly spaces such as peer cafes or mentoring circles make it easier to recognize faces over time.",
          tag: "Weekly habit",
        },
        {
          title: "Use practical questions",
          detail:
            "Ask about housing, classes, or favorite study spots. Practical questions lower the social barrier.",
          tag: "Conversation opener",
        },
        {
          title: "Choose a soft social routine",
          detail:
            "Walk groups, volunteer shifts, and student cafes often feel more natural than club fairs.",
          tag: "Low pressure",
        },
      ],
      actions: [
        {
          title: "Review belonging recommendations",
          detail: "They are already filtered for your stage and program.",
          cta: "See picks",
          icon: "users",
        },
        {
          title: "Add one event to your week",
          detail: "A single commitment is enough to create momentum.",
          cta: "Add event",
          icon: "calendar",
        },
        {
          title: "Find a wellbeing routine",
          detail:
            "A neighborhood walk or weekly cafe visit can anchor the week.",
          cta: "Explore routine",
          icon: "heart",
        },
      ],
      links: [
        {
          label: "Open the belonging section",
          href: "#belonging",
          caption: "Personalized clubs, events, and communities",
        },
        {
          label: "Check tonight’s social alert",
          href: "#alerts",
          caption: "See the easiest entry point this week",
        },
      ],
    },
  },
];

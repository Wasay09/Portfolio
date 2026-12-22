export const profile = {
  firstName: 'Wasayuddin',
  lastName: 'Syed',
  fullName: 'Wasayuddin Syed',
  role: 'Software Engineering Student (Co-op)',
  specialization: 'Specialization in Cybersecurity',
  university: 'University of Guelph',
  campusLocation: 'Guelph, ON',
  graduation: 'Expected April 2029',
  honor: "Dean's List",
  location: 'Mississauga, ON',
  email: 'wasaysyed09@outlook.com',
  phone: '(647) 643-3196',
  phoneHref: 'tel:+16476433196',
  github: 'https://github.com/Wasay09',
  // Replace with your exact LinkedIn profile URL to display a direct LinkedIn link
  linkedin: 'https://www.linkedin.com/in/wasay-syed-2b3500331/',
  summary:
    'I love building things that solve real problems, whether its a cool app, a new AI-powered tool, or something that makes everyday life easier. I am always curious about new technologies, experimenting with ideas, and finding new ways to turn them into something real.',
}

export const stats = [
  { num: "Dean's", label: 'Honour Roll · U of G' },
  { num: '10GB+',  label: 'Data Processed' },
  { num: '100+',   label: 'Automated C Tests' },
  { num: '137',    label: 'Weighted Triage Questions' },
]

export const featuredProjects = {
  cura: {
    badge: 'Flagship · Healthcare AI',
    year: '2026',
    name: 'Cura',
    tagline: 'Mobile-first ER triage platform replacing FIFO waiting rooms with dynamic CTAS priority queueing.',
    problem:
      'Walk-in emergency rooms rely on single FIFO queues where critical patients wait blindly beside low-acuity complaints, while triage nurses act as the manual bottleneck.',
    solution:
      'Patients self-check-in on mobile by scanning their Ontario OHIP health card and answering 5–10 adaptive questions. Cura computes a CTAS tier (1–5) on-device, ranks them dynamically in a live staff queue, and generates a 2–3 sentence clinical summary for physicians.',
    metrics: [
      { value: '137', label: 'Clinical questions' },
      { value: '21', label: 'Complaint categories' },
      { value: 'CTAS 1–5', label: 'Acuity tiers' },
      { value: '5–10', label: 'Adaptive prompts' },
    ],
    tags: [
      'React Native',
      'Expo',
      'TypeScript',
      'Supabase Realtime',
      'PostgreSQL',
      'Claude Haiku 4.5',
      'Zustand',
      'Zod',
    ],
    highlights: [
      'Adaptive on-device triage engine with early stopping once ≥2 high-weight signals (≥8) are detected — finishing most intakes in 3–6 minutes.',
      'Claude Vision OCR parses Ontario OHIP health cards into name, DOB, and card number; Haiku drafts concise physician pre-read summaries from patient Q&A.',
      'Dynamic priority aging prevents low-acuity starvation via priorityScore + minutesWaiting × WAIT_WEIGHT[ctas], synced live across staff dashboards with Supabase Realtime.',
      'Full clinical workflow: interactive tap-to-select body map, search & status filters, patient detail view, tier escalation, and calibrated wait-time estimation.',
    ],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/Benguin25/Cura', primary: true },
      { label: 'Devpost', href: 'https://devpost.com/software/cura-cu7q1p' },
      { label: 'Live Patient App', href: 'https://firstaid-theta.vercel.app/' },
      { label: 'Staff Dashboard', href: 'https://firstaid-theta.vercel.app/dashboard' },
    ],
  },
  focusIn: {
    badge: 'GDSC Hackathon · AI Extension',
    year: '2025',
    name: 'FocusIn',
    tagline: 'Chrome extension that blocks distracting sites and unlocks focus through AI-generated recall quizzes.',
    problem:
      'Standard site blockers rely on willpower alone — easy to bypass and offering no active learning reinforcement during study sessions.',
    solution:
      'FocusIn intercepts distracting websites at the browser level and challenges students with dynamically generated Gemini AI quiz questions before granting access, shipped end-to-end in 48 hours.',
    metrics: [
      { value: '48 hrs', label: 'Hackathon build' },
      { value: '4-person', label: 'Engineering team' },
      { value: 'Gemini AI', label: 'Quiz generation' },
    ],
    tags: [
      'JavaScript',
      'HTML',
      'CSS',
      'Gemini API',
      'Chrome Extension API',
      'Chrome Storage API',
    ],
    highlights: [
      'Integrated Google’s Gemini AI API to dynamically generate topic-specific quiz questions, debugging structured API response formatting for a reliable UX.',
      'Built persistent site-blocking rules and user state with the Chrome Extensions API and Chrome Storage API.',
      'Collaborated in a four-person team using GitHub for version control to ship a fully functional tool inside a 48-hour hackathon.',
    ],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/Wasay09/FocusIn', primary: true },
    ],
  },
}

export const otherProjects = [
  {
    num: '03',
    year: '2026',
    name: 'Treasure Runner',
    subtitle: 'C & Python Systems Game · MVC Architecture',
    metric: '3,500+ LOC · 100+ Tests',
    github: 'https://github.com/Wasay09/Treasure-Runner',
    desc: 'Multi-room dungeon game pairing a high-performance C backend (2,500+ lines) with a Python curses frontend (1,000+ lines) following clean MVC separation.',
    tags: ['C', 'Python', 'ctypes', 'curses', 'JSON', 'Make', 'Valgrind', 'Docker'],
    highlights: [
      'Wrapped 20+ C functions via ctypes for player movement, treasure collection, pushable physics, portal traversal, single-step undo, and room-specific reset.',
      'Developed an adaptive curses terminal UI with real-time rendering, dynamic status bar, splash screens, and JSON profile persistence.',
      'Wrote 100+ automated C unit tests using the Check framework and verified edge cases with Valgrind memory analysis.',
    ],
  },
  {
    num: '04',
    year: '2025',
    name: 'Job Vacancies Data Project',
    subtitle: 'Statistics Canada Analytics Pipeline',
    metric: '10GB+ → 30KB',
    github: 'https://github.com/Wasay09/Job-Vacancies',
    desc: 'Python analytics tool built to process massive Statistics Canada CSV datasets and surface national and provincial labour market trends.',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Agile Methodologies'],
    highlights: [
      'Designed Pandas preprocessing pipelines to clean and compress 10GB+ raw datasets down to 30KB for fast dynamic queries by education, experience, region, and occupation.',
      'Collaborated in a four-person agile team running sprint planning and milestone demos to ship on schedule.',
      'Delivered clear Matplotlib visualizations translating complex provincial vacancy trends into actionable findings.',
    ],
  },
]

export const skills = [
  {
    cat: 'Languages',
    code: '01',
    items: ['Python', 'C', 'HTML', 'CSS', 'SQL', 'Java', 'JavaScript'],
  },
  {
    cat: 'Frameworks & Libraries',
    code: '02',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'OpenCV', 'Flask'],
  },
  {
    cat: 'Development Tools',
    code: '03',
    items: ['Git', 'GitLab', 'GitHub', 'VS Code', 'Docker', 'Linux', 'Windows', 'UNIX', 'REST APIs'],
  },
  {
    cat: 'Software Skills',
    code: '04',
    items: ['MS Word', 'MS Excel', 'MS PowerPoint', 'MS Project'],
  },
]

export const experience = [
  {
    role: 'Project Assistant',
    company: 'Elemech Industrial Supplies Inc.',
    location: 'Mississauga, ON',
    period: 'June 2022 – August 2023',
    bullets: [
      'Tracked 15+ project milestones using Microsoft Project and Excel, maintaining Gantt charts and organizing documentation in SharePoint for version control.',
      'Coordinated cross-functional meetings, prepared agendas, recorded minutes, and distributed action items via Outlook and Teams to ensure on-time task completion.',
      'Compiled weekly status reports in Excel to flag schedule risks, enabling data-driven adjustments to keep deliverables aligned with client expectations.',
    ],
  },
]

export const courses = [
  'Data Structures',
  'Object-Oriented Programming',
  'Operating Systems',
  'Analysis & Design of Computer Algorithms',
  'Statistics',
]

import type { Profile } from '@/types/profile'

export const profile: Profile = {
  name: 'Niranjan Sivakumar',
  title: 'AI Technical Product Analyst',
  summary:
    'AI Technical Product Analyst with over two years building enterprise AI, including the last year and a half owning discovery, prioritisation, requirements and technical planning. A former AI engineer, so the specs are written to be built, not just approved.',

  nav: [
    { label: 'Products', href: '#products' },
    { label: 'How I ship', href: '#how-i-ship' },
    { label: 'Journey', href: '#journey' },
    { label: 'Intro', href: '#intro' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    badge: 'AI products for enterprise and defence',
    firstName: 'Niranjan',
    lastName: 'Sivakumar',
    roles: ['AI Technical Product Analyst · former AI engineer'],
    pitch:
      'I turn rough AI ideas into products people use. I started as an AI engineer, so I can judge what is worth building, write specs engineers can build from, and see the work through to delivery. So far: 8 AI products for enterprise clients, the Indian Army and the Indian Navy.',
    hotspots: [
      {
        id: 'problem',
        title: 'Problem first',
        detail: "Starts with the user's problem, not the technology",
        x: 64,
        y: 24,
        side: 'right',
      },
      {
        id: 'prioritiser',
        title: 'Clear prioritiser',
        detail: 'Says no to most ideas, so the right ones get built',
        x: 34,
        y: 60,
        side: 'left',
      },
      {
        id: 'bridge',
        title: 'Bridge between teams',
        detail: 'Speaks both engineering and business, and keeps the two aligned',
        x: 68,
        y: 62,
        side: 'right',
      },
      {
        id: 'outcomes',
        title: 'Outcome-driven',
        detail: 'Measures success by what reaches users, not by roadmaps',
        x: 36,
        y: 26,
        side: 'left',
      },
    ],
  },

  stats: [
    {
      id: 'shipped',
      value: 8,
      label: 'AI products delivered',
      detail: 'For enterprise clients, the Indian Army and the Indian Navy',
      accent: 'iris',
    },
    {
      id: 'prioritised',
      value: 10,
      suffix: '+',
      label: 'ideas prioritised',
      detail: 'Leadership pitches narrowed down to 5 products, each fully specified and delivered',
      accent: 'lagoon',
    },
    {
      id: 'resolved',
      value: 75,
      suffix: '%',
      label: 'of recurring issues fixed at the root',
      // TODO(real result): add the base, e.g. "75% of the 40 recurring issues logged in 2025".
      detail: 'Using a root-cause process I wrote, now used across the company',
      accent: 'sun',
    },
    {
      id: 'recognitions',
      value: 2,
      label: 'defence recognitions',
      detail: 'Indian Army Best Innovation Award and Indian Navy Flight Safety Recognition',
      accent: 'rose',
    },
  ],

  process: [
    {
      id: 'discover',
      title: 'Discover',
      headline: 'Problem first',
      detail: 'Confirm who has the problem and what it costs before building anything.',
    },
    {
      id: 'prioritise',
      title: 'Prioritise',
      headline: 'Pick the few',
      detail: 'Compare every idea on the same evidence, and drop the ones without real demand.',
    },
    {
      id: 'define',
      title: 'Define',
      headline: 'Make it buildable',
      detail: 'Specs, user flows and architecture, ready before the first sprint.',
    },
    {
      id: 'prove',
      title: 'Prove',
      headline: 'Prototype early',
      detail: 'Test a working prototype with stakeholders before writing production code.',
    },
    {
      id: 'ship',
      title: 'Ship',
      headline: 'Deliver',
      detail: 'Hand it to the client with compliance, support and sales materials in place.',
    },
  ],

  principles: [
    {
      id: 'prioritisation',
      area: 'Focus',
      headline: 'Say no to most ideas.',
      proof: '10+ → 5',
      proofLabel: 'ideas to products',
      detail: 'Only ideas with proven demand make it onto the roadmap.',
      accent: 'iris',
    },
    {
      id: 'backlog',
      area: 'Quality',
      headline: 'Fix the cause, not the symptom.',
      proof: '75%',
      proofLabel: 'of recurring issues fixed at the root',
      detail: 'I wrote a root-cause process for recurring bugs, and the whole company now uses it.',
      accent: 'lagoon',
    },
    {
      id: 'shipping',
      area: 'Engineering depth',
      headline: 'Write specs that get built.',
      proof: '2+ yrs',
      proofLabel: 'building AI systems',
      detail: 'As a former AI engineer, I know what is feasible and can prototype ideas myself.',
      accent: 'sun',
    },
  ],

  products: [
    {
      id: 'talk-to-db',
      name: 'Talk to DB',
      shortName: 'Talk to DB',
      tagline: 'An AI assistant that answers data questions in plain English.',
      client: 'Xerago',
      sector: 'Enterprise',
      status: 'Delivered · in user testing',
      problem: 'Business teams waited on analysts to write SQL for every question.',
      solution: 'Type a question in plain English; it writes safe SQL and returns the answer.',
      // TODO(real result): once testing ends, swap the targets for measured numbers (answer rate, queries a week, users).
      result: { value: '100%', label: 'of unsafe queries blocked (design target) · usable answers to 70%+ of questions (target)' },
      twinSummary:
        'Talk to DB is an AI assistant he built for Xerago. Instead of waiting on analysts to write SQL, business teams just ask a question in plain English and get the answer. It is designed to block every unsafe query, and the target is a usable answer for at least 70% of questions. It is in user testing now.',
      tags: ['LLM', 'Text-to-SQL', 'Guardrails'],
      accent: 'iris',
      icon: 'database',
      keywords: ['talk to db', 'sql', 'database', 'text to sql', 'db'],
      inFunnel: true,
    },
    {
      id: 'quality-tester',
      name: 'AI-Powered Quality Tester',
      shortName: 'Quality Tester',
      tagline: 'One platform that tells you whether a release is ready to launch.',
      client: 'Xerago',
      sector: 'Enterprise',
      status: 'Delivered',
      problem: 'Security, performance, accessibility and AI-safety checks lived in separate tools.',
      solution: 'Runs all four checks together and combines them into one launch-readiness score.',
      // TODO(real result): add audit time before vs after, or releases checked so far.
      result: { value: '4 → 1', label: 'separate checks combined into one launch-readiness score' },
      twinSummary:
        'The AI-Powered Quality Tester tells a team whether a release is ready to launch. It runs security, performance, accessibility and AI-safety checks together and rolls them into one launch-readiness score, instead of four separate audits. He built it for Xerago.',
      tags: ['Security', 'Accessibility', 'AI safety'],
      accent: 'lagoon',
      icon: 'shield',
      keywords: ['quality', 'tester', 'qa', 'security', 'accessibility', 'audit'],
      inFunnel: true,
    },
    {
      id: 'journey-assister',
      name: 'Customer Journey Assister',
      shortName: 'Journey Assister',
      tagline: 'Real-time AI that helps stop customers dropping off.',
      client: 'Xerago',
      sector: 'BFSI · E-commerce · Healthcare',
      status: 'Delivered',
      problem: 'Businesses lose customers to friction on their sites, and analytics spot it too late.',
      solution: 'Spots hesitation as it happens and adapts the page. Self-hosted, so data stays private.',
      // TODO(real result): add a measured conversion change from a client pilot.
      result: { value: 'Private', label: 'self-hosted, so customer data stays on the client’s own servers' },
      twinSummary:
        'The Customer Journey Assister stops customers from quietly dropping off. It notices hesitation on a page as it happens and adapts the experience, and it is self-hosted, so customer data stays on the client’s own servers.',
      tags: ['Real-time', 'Privacy-first', 'Personalisation'],
      accent: 'sun',
      icon: 'route',
      keywords: ['journey', 'conversion', 'drop', 'funnel', 'friction', 'customer journey'],
      inFunnel: true,
    },
    {
      id: 'hiring-assistant',
      name: 'AI Hiring Assistant',
      shortName: 'Hiring Assistant',
      tagline: 'AI that takes a role from job post to shortlist.',
      client: 'Xerago',
      sector: 'HR',
      status: 'Delivered',
      problem: 'Writing job posts and screening resumes took hours, and judgement varied.',
      solution: 'Writes the post, sources candidates and screens resumes. A person makes the final call.',
      // TODO(real result): add hours saved per role or roles filled with it.
      result: { value: '~70%', label: 'less manual recruiting work (design estimate)' },
      twinSummary:
        'The AI Hiring Assistant takes a role from job post to shortlist. It writes the post, finds candidates and screens resumes, while a person always makes the final call. It is designed to cut manual recruiting work by about 70%.',
      tags: ['AI agents', 'Human-in-the-loop'],
      accent: 'rose',
      icon: 'people',
      keywords: ['hiring', 'recruit', 'resume screen', 'job post', 'job description'],
      inFunnel: true,
    },
    {
      id: 'cctv-analytics',
      name: 'Smart CCTV Analytics',
      shortName: 'CCTV Analytics',
      tagline: 'Campus security AI that works even without internet.',
      client: 'Xerago',
      sector: 'Education',
      status: 'Delivered',
      problem: 'A school needed alerts for unknown people on campus, without false alarms.',
      solution: 'Recognises people by face, body or gait, and sends unsure cases to a person.',
      // TODO(real result): add false alarms per week before vs after.
      result: { value: 'Offline', label: 'alerts keep working without internet, and unsure matches go to a person' },
      twinSummary:
        'Smart CCTV Analytics keeps a school campus safe. It recognises people by face, body or even the way they walk, and hands unsure cases to a person, to cut down false alarms. Alerts keep working even without internet.',
      tags: ['Computer vision', 'Offline-capable', 'Gait recognition'],
      accent: 'iris',
      icon: 'camera',
      keywords: ['cctv', 'camera', 'school', 'face', 'gait', 'surveillance'],
      inFunnel: true,
    },
    {
      id: 'sara',
      name: 'SARA: voice assistant for regimental history',
      shortName: 'SARA',
      tagline: 'A voice assistant for 85 years of regimental history.',
      client: 'Indian Army',
      sector: 'Defence',
      status: 'Delivered',
      problem: '85 years of regimental history sat in static, confidential archives.',
      solution: 'Personnel ask questions aloud and get answers from the archive, which stays confidential.',
      result: { value: '85 yrs', label: 'of history searchable by voice for the first time' },
      twinSummary:
        'SARA is a voice assistant he built for the Indian Army. Personnel ask questions out loud and get answers from 85 years of regimental history, searchable by voice for the first time, while the archive stays confidential.',
      tags: ['Voice', 'RAG', 'Confidential data'],
      accent: 'lagoon',
      icon: 'mic',
      keywords: ['sara', 'voice', 'heritage', 'regiment', 'records'],
    },
    {
      id: 'examiner',
      name: 'Examiner Intelligence System',
      shortName: 'Examiner',
      tagline: 'AI that creates, proctors and scores exams.',
      client: 'Indian Army',
      sector: 'Defence',
      status: 'Delivered · Award-winning',
      problem: 'Creating, marking and recording tests was entirely manual.',
      solution: 'Generates questions from source documents, then automates proctoring and scoring.',
      result: { value: '50–60%', label: 'less marking effort (estimated) · Best Innovation Award, Eastern Command' },
      twinSummary:
        'The Examiner Intelligence System helps the Indian Army run exams. It writes questions from source documents, then handles proctoring and scoring automatically, cutting marking effort by an estimated 50–60%. It won the Best Innovation Award from Eastern Command.',
      tags: ['NLP', 'LLM', 'Assessment'],
      accent: 'sun',
      icon: 'exam',
      keywords: ['examiner', 'exam', 'test', 'assessment', 'proctor'],
    },
    {
      id: 'pilot-fatigue',
      name: 'Pilot Fatigue & Mission Planning',
      shortName: 'Pilot Fatigue',
      tagline: 'AI that plans naval flights around pilot fatigue.',
      client: 'Indian Navy',
      sector: 'Defence',
      status: 'Delivered · Recognised',
      problem: 'Pilot fatigue was checked by hand before every sortie.',
      solution: 'Analyses pilot and mission data to recommend safe sortie schedules.',
      // TODO(real result): add planning time saved per sortie.
      result: {
        value: 'Faster',
        label: 'sortie planning than checking fatigue by hand · recognised by the Flight Safety Inspection Committee, Indian Naval Aviation',
      },
      twinSummary:
        'Pilot Fatigue & Mission Planning helps the Indian Navy plan safer flights. Instead of checking fatigue by hand before every sortie, it analyses pilot and mission data and recommends safe schedules. It was recognised by the Flight Safety Inspection Committee of Indian Naval Aviation.',
      tags: ['Predictive AI', 'Decision support'],
      accent: 'rose',
      icon: 'plane',
      keywords: ['pilot', 'fatigue', 'navy', 'mission', 'sortie', 'flight'],
    },
  ],

  roles: [
    {
      id: 'xerago-analyst',
      period: 'Jul 2025 – Present',
      title: 'AI Technical Product Analyst',
      company: 'Xerago, Chennai',
      highlights: [
        'Own discovery, requirements and architecture for enterprise AI products.',
        'Turned 10+ leadership ideas into 5 delivered products.',
        'Wrote a root-cause process, now used company-wide, that fixed 75% of recurring issues.',
      ],
    },
    {
      id: 'xerago-engineer',
      period: 'Feb 2025 – Jul 2025',
      title: 'AI Engineer',
      company: 'Xerago, Chennai',
      highlights: [
        // TODO(real result): give the before and after, e.g. "from 12% to 7% of answers".
        'Built RAG pipelines and LLM integrations that lowered the hallucination rate by 5%.',
        'Built React frontends that connect AI services to products.',
      ],
    },
    {
      id: 'bonbloc-engineer',
      period: 'Jul 2024 – Feb 2025',
      title: 'AI Engineer',
      company: 'BonBloc Technologies, Chennai',
      highlights: [
        'Built OCR + RAG systems that turn documents into structured data.',
        'Trained YOLO and CNN vision models and built Tableau dashboards.',
      ],
    },
  ],

  education: {
    degree: 'M.Sc. Applied Data Science & Statistics',
    school: 'SRM University, Chennai',
    period: 'Aug 2022 – May 2024',
    coursework: 'Machine learning, deep learning, big data and data visualisation.',
  },

  awards: [
    {
      id: 'army',
      title: 'Best Innovation Award',
      issuer: 'Divisional Commander, Eastern Command, Indian Army',
      detail: 'For the AI-powered Examiner Intelligence System.',
      variant: 'iris',
    },
    {
      id: 'navy',
      title: 'Flight Safety Recognition',
      issuer: 'Flight Safety Inspection Committee, Indian Naval Aviation Squadron',
      detail: 'For the Pilot Fatigue & Mission Planning system.',
      variant: 'lagoon',
    },
  ],

  skills: {
    product: [
      'Product Discovery',
      'Problem Framing',
      'PRD Writing',
      'Roadmapping',
      'Prioritisation',
      'Product Strategy',
      'Stakeholder Alignment',
      'Agile Delivery',
      'Market Research',
      'Go-to-Market Enablement',
    ],
    aiProduct: [
      'AI Use-Case Discovery',
      'LLM Product Design',
      'RAG Systems',
      'AI Agents',
      'AI Evals & Quality Metrics',
      'Guardrails & AI Safety',
      'Human-in-the-Loop Design',
      'Responsible AI',
      'Data Governance',
      'Rapid AI Prototyping',
    ],
    analytics: ['Product Analytics', 'KPI Definition', 'Root-Cause Analysis', 'SQL', 'Python', 'Tableau', 'System Architecture'],
  },

  beyond: {
    title: 'PR Coordinator for live events',
    detail:
      'Outside my day job, I manage PR for celebrities and public figures. I plan it the way I would plan a product launch: a clear story, the right channel and the widest reach.',
    numbers: [
      { id: 'artists', value: 30, suffix: '+', label: 'artists coordinated' },
      { id: 'shows', value: 20, suffix: '+', label: 'concerts and shows' },
    ],
    interests: ['📚 Reading', '🎧 Podcasts', '🥾 Hiking'],
  },

  contact: {
    email: 'avm.niranjan123@gmail.com',
    phone: '+91 73584 22517',
    phoneHref: 'tel:+917358422517',
    location: 'Chennai, India',
    linkedin: 'https://www.linkedin.com/in/niranjan-sivakumar-',
    github: 'https://github.com/Niranjan5712',
    // Add your resume: put resume.pdf in public/ and set this to 'resume.pdf'. The Resume buttons appear once it is set.
    resumeUrl: '',
  },
}

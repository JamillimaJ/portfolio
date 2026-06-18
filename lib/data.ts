export type ArchNode = {
  label: string
  entry?: boolean
}

export type Project = {
  id: string
  domain: string
  status: 'Production' | 'Open Source' | 'In Progress'
  name: string
  description: string
  arch: ArchNode[]
  tech: string[]
  github?: string
  company?: string
}

export type Education = {
  institution: string
  degree: string
  graduated: string
  gpa: string
}

export type ExperienceItem = {
  company: string
  role: string
  period: string
  current?: boolean
  bullets: string[]
}

export type StackGroup = {
  label: string
  items: string[]
}

export type ResearchItem = {
  title: string
  status?: string
  description: string
  role?: string
}

export type Stat = {
  value: string
  label: string
}

export const PERSONAL = {
  name: 'Jamil Hasan Rahul',
  initials: 'JHR',
  tagline: 'AI Engineer · RAG · Agentic LLM Systems',
  positioning:
    'Building production AI systems - voice agents, RAG pipelines & agentic LLM workflows.',
  email: 'jamilhasanrahul@protonmail.com',
  github: 'https://github.com/JamillimaJ',
  linkedin: 'https://linkedin.com/in/Jamil-Hasan-Rahul',
  location: 'Dhaka, Bangladesh',
  portfolio: 'https://jamillimaj.github.io/Portfolio',
}

export const STATS: Stat[] = [
  { value: '4', label: 'Production Systems' },
  { value: '3', label: 'Research Projects' },
  { value: '3.88', label: 'GPA / 4.00' },
]

export const PROJECTS: Project[] = [
  {
    id: 'valorpro',
    domain: 'Voice AI',
    status: 'Production',
    name: 'ValorPro',
    description:
      '10-phase multi-agent voice interview system for US veteran VA disability claims - WebRTC/STT/TTS orchestration with real-time WebSocket field confirmation mapped to VA forms.',
    arch: [
      { label: 'Voice Input', entry: true },
      { label: 'VAPI Agent' },
      { label: 'FastAPI' },
      { label: 'PostgreSQL' },
      { label: 'VA Form' },
    ],
    tech: ['VAPI', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Next.js', 'Flutter'],
    github: 'https://github.com/JamillimaJ',
    company: 'Betopia Limited',
  },
  {
    id: 'hr-automation',
    domain: 'Agentic AI',
    status: 'Production',
    name: 'HR Automation',
    description:
      'End-to-end AI recruitment pipeline - PDF ingestion, ATS scoring 0–100, configurable shortlisting thresholds, Google Drive sync, Excel reporting, and multi-channel notifications.',
    arch: [
      { label: 'PDF Ingestion', entry: true },
      { label: 'ATS Scorer' },
      { label: 'Shortlister' },
      { label: 'Drive Sync' },
      { label: 'Notifications' },
    ],
    tech: ['Python', 'FastAPI', 'OpenAI', 'Google Drive API', 'Email', 'WhatsApp'],
    github: 'https://github.com/JamillimaJ',
    company: 'Betopia Limited',
  },
  {
    id: 'monica',
    domain: 'RAG · NLP',
    status: 'Production',
    name: 'Monica',
    description:
      'City-aware concierge AI with geo-filtered knowledge base retrieval, word-boundary matching, dynamic radius search, and contextual quick replies - deployed for a Romanian enterprise client.',
    arch: [
      { label: 'User Query', entry: true },
      { label: 'Geo Filter' },
      { label: 'KB Retrieval' },
      { label: 'LLM' },
      { label: 'Response' },
    ],
    tech: ['Django REST', 'React', 'ChromaDB', 'OpenAI'],
    github: 'https://github.com/JamillimaJ',
    company: 'Betopia Limited',
  },
  {
    id: 'invoice-ocr',
    domain: 'Computer Vision',
    status: 'Production',
    name: 'Invoice OCR Pipeline',
    description:
      'AI-powered invoice processing with a dual-database QA → Production migration workflow, enforcing a ≥90% correctness threshold before promoting structured data from raw image uploads.',
    arch: [
      { label: 'Image Upload', entry: true },
      { label: 'OCR Engine' },
      { label: 'QA Check ≥90%' },
      { label: 'Prod DB' },
    ],
    tech: ['Python', 'OpenCV', 'PostgreSQL', 'FastAPI'],
    github: 'https://github.com/JamillimaJ',
    company: 'Betopia Limited',
  },
  {
    id: 'resumate',
    domain: 'NLP',
    status: 'Open Source',
    name: 'ResuMate',
    description:
      'Automated resume screening tool using keyword-matching algorithms to parse, categorise, and rank CVs against a structured job requirement profile.',
    arch: [
      { label: 'CV Upload', entry: true },
      { label: 'Parser' },
      { label: 'Keyword Match' },
      { label: 'Ranked Output' },
    ],
    tech: ['Python'],
    github: 'https://github.com/JamillimaJ',
  },
  {
    id: 'bdms',
    domain: 'Full-Stack',
    status: 'Open Source',
    name: 'BDMS',
    description:
      'Blood Donation Management System connecting donors, recipients, blood clubs, and hospitals with real-time donor search by blood group and location.',
    arch: [
      { label: 'Donor Search', entry: true },
      { label: 'Blood Filter' },
      { label: 'Location Match' },
      { label: 'Alert' },
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    github: 'https://github.com/JamillimaJ',
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Betopia Limited',
    role: 'AI Engineer',
    period: 'Sept 2025 – Present',
    current: true,
    bullets: [
      'Architected and shipped ValorPro - a 10-phase multi-agent voice interview system for US veteran VA disability claims on VAPI, FastAPI, PostgreSQL, Redis, and Docker.',
      'Built an end-to-end AI recruitment pipeline automating 90% of manual onboarding tasks and eliminating ghost access risks through centralised deprovisioning.',
      'Developed Monica, a city-aware concierge AI with geo-filtered KB retrieval deployed in production for a Romanian enterprise client.',
      'Built an AI-powered invoice OCR pipeline with dual-database QA→Production migration enforcing a ≥90% correctness threshold.',
    ],
  },
  {
    company: 'Bondstein Technologies Limited',
    role: 'Machine Learning Intern',
    period: 'March 2025 – August 2025',
    bullets: [
      'Fine-tuned image classification and object detection models using TensorFlow/Keras and PyTorch.',
      'Built augmentation pipelines to improve model robustness and generalisation.',
      'Integrated CV models into internal evaluation pipelines; benchmarked and optimised inference speed.',
    ],
  },
  {
    company: 'TechnoFAQ',
    role: 'Staff Writer & Web Developer',
    period: '2022 – 2025',
    bullets: [
      'Produced SEO-optimised technical articles on software, hardware, and consumer technology.',
      'Maintained and developed front-end components in HTML, CSS, and JavaScript.',
    ],
  },
]

export const STACK_GROUPS: StackGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'JavaScript', 'SQL', 'HTML/CSS', 'C', 'Java'],
  },
  {
    label: 'LLM & GenAI',
    items: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Llama', 'Mistral', 'Z.ai'],
  },
  {
    label: 'Frameworks',
    items: ['FastAPI', 'Django 4.2+', 'Django REST Framework', 'SQLAlchemy', 'Alembic', 'Celery'],
  },
  {
    label: 'ML / CV',
    items: ['PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV', 'Pandas', 'NumPy'],
  },
  {
    label: 'Vector & Search',
    items: ['FAISS', 'ChromaDB'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'Redis', 'SQLite', 'MySQL'],
  },
  {
    label: 'Infra & DevOps',
    items: ['Docker', 'Linux VPS', 'Nginx', 'Git', 'SSH', 'ngrok', 'AWS/GCP'],
  },
]

export const EDUCATION: Education = {
  institution: 'Green University of Bangladesh',
  degree: 'B.Sc. in Computer Science and Engineering',
  graduated: '2025',
  gpa: '3.88 / 4.00',
}

export const RESEARCH: ResearchItem[] = [
  {
    title: 'Healthcare IoT - MILP Optimisation',
    role: 'Lead',
    description:
      'Priority-aware resource allocation system for IoMT networks, integrating device-to-device offloading and MEC architecture. Proposed an MILP optimisation framework targeting latency and energy efficiency.',
  },
  {
    title: 'Student Mental Health Monitoring',
    status: 'In Progress',
    description:
      'Exploring ML approaches - Random Forest, LLM, GTrXL - on sensor data for student stress and mental health detection.',
  },
  {
    title: 'AQI Forecasting for Bangladesh',
    status: 'In Progress',
    description:
      'Ensemble Learning model for forecasting air quality across major divisions of Bangladesh.',
  },
]

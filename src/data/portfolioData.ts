import type {
  CertificationItem,
  ExperienceItem,
  NavItem,
  ProfileData,
  ProjectItem,
  SkillGroup,
  Specialization,
} from '../types/portfolio';

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const profileData: ProfileData = {
  name: 'Faiaz Khan',
  statusBadge:
    'IT Operations & Technology Professional | Certified Trainer & Assessor (NSDA Level 4)',
  headline:
    'IT Operations, Infrastructure & Technical Training Professional Building AI Automations',
  subHeadline:
    'IT Trainer & Officer at UCEP Bangladesh specializing in ICT infrastructure, networking, competency-based TVET instruction, and practical workflow automation using n8n, AI agents, REST APIs, and webhooks.',
  summary:
    'IT professional with 2+ years of experience in technical training, IT support, computer operations, ICT infrastructure, networking, and applied AI workflow automation. Currently serving as an IT Trainer & Officer at UCEP Bangladesh, focused on streamlining operational processes using n8n, REST APIs, webhooks, and custom AI agents.',
  location: 'Chattogram, Bangladesh',
  email: 'faiaz.khan.engr@gmail.com',
  phones: ['+880 1734-361096', '+880 1670-454206'],
  linkedinUrl: 'https://www.linkedin.com/in/engrfaiazkhan',
  linkedinHandle: 'linkedin.com/in/engrfaiazkhan',
  servicesOffered: [
    'IT Consulting & Support',
    'Network Administration',
    'AI Workflow Automation (n8n)',
    'Corporate & TVET Training',
    'ICT Lab Setup & Repair',
    'Application Development',
    'Digital Marketing',
  ],
};

export const coreSpecializations: Specialization[] = [
  {
    id: 'it-support',
    title: 'IT Operations & Infrastructure',
    description:
      'Managing two ICT laboratories (~50 computers) and 60+ infrastructure devices, including LAN/IP/router/switch configurations, CCTV systems, and IT procurement.',
    iconName: 'Server',
    highlights: [
      '2 ICT Labs (~50 PCs) & 60+ Devices',
      'LAN, Router & Switch Configuration',
      'Asset & Procurement Management',
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI Automation & Workflows',
    description:
      'Building event-driven n8n workflows, custom AI agents (Telegram/WhatsApp), Apify data pipelines, and REST API/webhook integrations.',
    iconName: 'Bot',
    highlights: [
      'n8n Workflows & Webhooks',
      'Custom AI Agents & Prompting',
      'Apify & Sheets Automation',
    ],
  },
  {
    id: 'tech-training',
    title: 'Technical Training & Assessment',
    description:
      'NSDA Level 4 Certified Trainer & Assessor delivering accredited courses in IT Support, Computer Operation, and Digital Marketing (RTO & RPL).',
    iconName: 'GraduationCap',
    highlights: [
      'NSDA CB&TAM Level 4 Certified',
      'CBC & CBLM Material Design',
      'Competency-Based Assessment',
    ],
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    description:
      'Building software solutions and automation scripts backed by core programming foundations in Python, C/C++, OOP, Data Structures, and MySQL.',
    iconName: 'Code2',
    highlights: [
      'Python, C/C++ & Node.js',
      'OOP & Data Structures',
      'MySQL & Systems Design',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'automation-ai',
    category: 'AI & Workflow Automation',
    subtitle: 'Workflow orchestration, AI agents, and API integrations',
    iconName: 'Workflow',
    skills: [
      'n8n Automation',
      'AI Agents (Telegram / WhatsApp)',
      'Prompt Engineering',
      'REST APIs & Webhooks',
      'Gemini, Claude, ChatGPT & OpenRouter',
      'Apify & JSON Processing',
    ],
  },
  {
    id: 'it-network',
    category: 'IT Support & Networking',
    subtitle: 'Infrastructure, LAN/WAN networking, and system administration',
    iconName: 'Network',
    skills: [
      'LAN/WAN, Routers & Switches',
      'Static IP, Subnetting & Gateways',
      'Cisco Packet Tracer',
      'Hardware & OS Troubleshooting',
      'Backup, Recovery & Security',
      'IT Asset & Inventory Control',
    ],
  },
  {
    id: 'training-soft',
    category: 'Technical Training & Operations',
    subtitle: 'Accredited TVET delivery, curriculum design, and coordination',
    iconName: 'GraduationCap',
    skills: [
      'CBT&A Training & Assessment',
      'Curriculum (CBC) & CBLM Design',
      'ICT Lab Management',
      'MIS & Multi-Site Coordination',
      'IT Procurement Lifecycle',
    ],
  },
  {
    id: 'cs-software',
    category: 'Programming & Databases',
    subtitle: 'Software engineering foundations and database management',
    iconName: 'Terminal',
    skills: [
      'Python, C & C++',
      'Node.js',
      'OOP & Data Structures',
      'MySQL Databases',
      'Systems Design & SDLC',
    ],
  },
  {
    id: 'office-collab',
    category: 'Productivity & Remote Support',
    subtitle: 'Office automation and remote diagnostic tools',
    iconName: 'Briefcase',
    skills: [
      'Microsoft 365',
      'Excel Automation & Macros',
      'Google Workspace',
      'TeamViewer, AnyDesk & Zoom',
    ],
  },
  {
    id: 'digital-creative',
    category: 'Digital Marketing & Design',
    subtitle: 'Search optimization, web publishing, and graphics',
    iconName: 'Globe',
    skills: [
      'SEO & SEM',
      'SEMrush & Ubersuggest',
      'WordPress',
      'Photoshop & Illustrator',
    ],
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    id: 'proj-linkedin-job-automation',
    title: 'LinkedIn Job Search & Alert Automation',
    category: 'AI & Workflow Automation',
    summary:
      'Automated job discovery pipeline in n8n that accepts search parameters via webhook, triggers an Apify scraper, and logs structured leads into Google Sheets.',
    problemAndApproach:
      'Connected webhook triggers to an Apify Actor via REST API, monitored execution state, parsed JSON datasets, and automated row creation in Google Sheets.',
    technologies: ['n8n', 'Apify', 'Webhooks', 'REST APIs', 'Google Sheets', 'JSON'],
    linkedinRefUrl: 'https://www.linkedin.com/in/engrfaiazkhan',
  },
  {
    id: 'proj-telegram-travel-agent',
    title: 'Telegram Travel Support AI Agent',
    category: 'AI & Workflow Automation',
    summary:
      'Conversational AI customer support agent built on n8n and Telegram for a simulated travel agency (ExploreWorld Travels Ltd.).',
    problemAndApproach:
      'Integrated Telegram webhooks with an AI Agent node in n8n using prompt engineering and business rules to answer queries on office hours, payments, and cancellations.',
    technologies: [
      'n8n',
      'Telegram API',
      'AI Agents',
      'Prompt Engineering',
      'Webhooks',
    ],
    linkedinRefUrl: 'https://www.linkedin.com/in/engrfaiazkhan',
  },
  {
    id: 'proj-excel-cleaning',
    title: 'Automated Excel Data Cleaning Workflow',
    category: 'AI & Workflow Automation',
    summary:
      'Automated n8n data-processing pipeline designed to standardize and clean raw spreadsheet files for operational reporting.',
    problemAndApproach:
      'Built file-handling and transformation nodes in n8n to eliminate manual spreadsheet preparation and output structured datasets.',
    technologies: [
      'n8n',
      'Microsoft Excel',
      'Workflow Automation',
      'Data Processing',
    ],
    linkedinRefUrl: 'https://www.linkedin.com/in/engrfaiazkhan',
  },
  {
    id: 'proj-unsplash-agent',
    title: 'Unsplash Image Search API Agent',
    category: 'AI & Workflow Automation',
    summary:
      'Webhook-driven workflow in n8n that queries the Unsplash REST API and returns formatted image payloads to external interfaces.',
    problemAndApproach:
      'Configured an incoming webhook to capture search queries, executed HTTP requests against the Unsplash API, and transformed JSON responses.',
    technologies: [
      'n8n',
      'Unsplash API',
      'Webhooks',
      'HTTP Requests',
      'REST API',
    ],
    linkedinRefUrl: 'https://www.linkedin.com/in/engrfaiazkhan',
  },
  {
    id: 'proj-cisco-networking',
    title: 'Cisco Packet Tracer Enterprise LAN Topologies',
    category: 'Networking & Infrastructure',
    summary:
      'Network engineering simulations and topology designs covering multi-router LAN architectures and IP addressing schemes.',
    problemAndApproach:
      'Designed and troubleshot network topologies in Cisco Packet Tracer including router configurations, static IP routing, subnetting, gateways, and LAN switching.',
    technologies: [
      'Cisco Packet Tracer',
      'Router Configuration',
      'IP Subnetting',
      'Gateways',
      'LAN Switching',
    ],
    linkedinRefUrl: 'https://www.linkedin.com/in/engrfaiazkhan',
  },
  {
    id: 'proj-guitar-elearning',
    title: 'Interactive Guitar E-Learning Platform',
    category: 'Software Engineering',
    summary:
      'Web development project designing a structured online learning environment for interactive guitar instruction.',
    problemAndApproach:
      'Applied Software Development Life Cycle (SDLC) and web engineering principles to structure interactive lessons and digital learning modules.',
    technologies: ['Software Engineering', 'Web Development', 'E-Learning', 'SDLC'],
    linkedinRefUrl: 'https://www.linkedin.com/in/engrfaiazkhan',
  },
];

export const experienceList: ExperienceItem[] = [
  {
    id: 'exp-ucep',
    role: 'IT Trainer & Officer (Regional Project Focal Person)',
    organization: 'UCEP Bangladesh',
    location: 'Chattogram, Bangladesh',
    durationBadge: '2 Years+ Experience',
    focusArea: 'IT Operations, ICT Infrastructure, Network Admin & Technical Training',
    responsibilities: [
      'Deliver NSDA- and BTEB-accredited TVET courses in IT Support, Computer Operation, and Digital Marketing using CBT&A methodology (RTO & RPL).',
      'Manage 2 ICT laboratories (~50 computers) and 60+ infrastructure devices, overseeing OS deployment, hardware repairs, and server-room equipment.',
      'Configure and troubleshoot LANs, routers, network switches, IP addressing, and CCTV surveillance systems.',
      'Coordinate multi-site project operations, MIS reporting, and documentation across 3 regional project sites as Focal Person.',
      'Execute full IT procurement lifecycle (PRs, GRNs, Bills, Challans, Vouchers) and maintain Fixed Asset & Inventory registers with zero audit discrepancies.',
    ],
  },
];

export const certificationList: CertificationItem[] = [
  {
    id: 'cert-itsupport3',
    title: 'IT Support Service — Level 3',
    issuer: 'National Skills Development Authority (NSDA)',
    issued: 'October 2025',
    expiry: 'October 2030',
    category: 'Core Technical & TVET',
    focusTopics: ['Hardware', 'Windows Admin', 'Networking', 'Backup & Recovery'],
  },
  {
    id: 'cert-cbtam4',
    title: 'Competency Based Trainer and Assessor (CB&TAM) — Level 4',
    issuer: 'National Skills Development Authority (NSDA)',
    issued: 'May 2025',
    expiry: 'May 2030',
    category: 'Core Technical & TVET',
    focusTopics: ['CBT&A', 'Technical Assessment', 'TVET Methodology'],
  },
  {
    id: 'cert-cbc-cblm',
    title: 'Competency-Based Curriculum & Learning Material Development',
    issuer: 'UCEP Bangladesh',
    issued: 'January 2025',
    category: 'Core Technical & TVET',
    focusTopics: ['Competency Standards', 'Curriculum (CBC)', 'CBLM Design'],
  },
  {
    id: 'cert-digmkt-nsda3',
    title: 'Digital Marketing for Freelancing — Level 3',
    issuer: 'National Skills Development Authority (NSDA)',
    issued: 'January 2025',
    expiry: 'January 2030',
    category: 'Core Technical & TVET',
    focusTopics: ['SEO & SEM', 'Social Media', 'Keyword Research'],
  },
  {
    id: 'cert-compop-nsda3',
    title: 'Computer Operation — Level 3',
    issuer: 'National Skills Development Authority (NSDA)',
    issued: 'November 2024',
    expiry: 'November 2029',
    category: 'Core Technical & TVET',
    focusTopics: ['Microsoft 365', 'Google Workspace', 'Office Automation'],
  },
  {
    id: 'cert-digmkt-bteb4',
    title: 'Digital Marketing — Level IV',
    issuer: 'Bangladesh Technical Education Board (BTEB)',
    issued: 'June 2024',
    expiry: 'June 2029',
    category: 'Core Technical & TVET',
    focusTopics: ['Digital Strategy', 'YouTube Marketing', 'Analytics'],
  },
  {
    id: 'cert-graphic-bteb2',
    title: 'Graphic Design — Level II',
    issuer: 'Bangladesh Technical Education Board (BTEB)',
    issued: 'May 2024',
    expiry: 'May 2029',
    category: 'Core Technical & TVET',
    focusTopics: ['Photoshop', 'Illustrator', 'Visual Design'],
  },
  {
    id: 'cert-compop-bteb3',
    title: 'Computer Operation — Level III',
    issuer: 'Bangladesh Technical Education Board (BTEB)',
    issued: 'April 2024',
    category: 'Core Technical & TVET',
    focusTopics: ['Computer Operations', 'Documentation', 'Spreadsheets'],
  },
  {
    id: 'cert-phitron',
    title: 'CSE Fundamentals',
    issuer: 'Phitron',
    issued: 'December 2022',
    category: 'Core Technical & TVET',
    focusTopics: ['Python', 'C & C++', 'OOP', 'DSA', 'MySQL'],
  },
  {
    id: 'cert-bitm-graphic',
    title: 'Graphic Design for Freelancing',
    issuer: 'BASIS Institute of Technology & Management (BITM)',
    issued: 'January 2020',
    category: 'Additional & Co-Curricular',
    focusTopics: ['Visual Design', 'Freelancing'],
  },
  {
    id: 'cert-kobita',
    title: 'Poetry Recitation, Elocution & Presentation',
    issuer: 'Kobita (Literary Organization)',
    issued: 'January 2025',
    category: 'Additional & Co-Curricular',
    focusTopics: ['Public Speaking', 'Presentation'],
  },
  {
    id: 'cert-vbd',
    title: 'Ride for CO-2: Environmental Sustainability',
    issuer: 'Volunteers for Bangladesh',
    issued: 'February 2025',
    category: 'Additional & Co-Curricular',
    focusTopics: ['Sustainability', 'Community Leadership'],
  },
];

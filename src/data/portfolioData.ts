import { AgencyPipelineStep, ProjectItem, SkillItem, TimelineEntry } from '../types/portfolio';

export const PERSONAL_INFO = {
  brandName: 'PRAKASH.',
  projectName: 'PRAKASH — DIGITAL DIMENSION',
  tagline: 'Engineering Intelligent Agents. Building Digital Experiences.',
  fullName: 'Prakash Annadurai',
  roleTitle: 'Independent AI Agent Developer',
  heroSubtitle: 'I engineer intelligent AI agents and build modern digital experiences.',
  portraitUrl: '/assets/prakash-portrait.jpg',
  heroFloatingPortraitUrl: '/assets/prakash-hero-floating.jpg',
  prtechLogoUrl: '/assets/prtech-logo.png',
  resumePdfUrl: '/assets/Prakash_A_Resume.pdf',
  resumeFileName: 'Prakash_A_Resume.pdf',
  email: 'prakashclever43@gmail.com',
  socials: {
    github: 'https://github.com/PrakashWebDevX',
    linkedin: 'https://linkedin.com/in/prakashrue',
    prtech: 'https://prtech.netlify.app/',
    instagram: 'https://www.instagram.com/prtech.ai',
    x: 'https://x.com/PRAKASH92816074',
  },
};

export const ABOUT_DATA = {
  heading: 'MORE THAN JUST CODE.',
  subtitle: 'A journey of curiosity, engineering and innovation.',
  paragraphs: [
    'I am Prakash Annadurai, a third-year B.Tech student in Artificial Intelligence and Data Science at RVS Institute of Technology.',
    'I am passionate about Artificial Intelligence, Agentic AI, full-stack development, and building intelligent digital products.',
    'My journey involves exploring new technologies, experimenting with AI systems, and transforming ideas into practical applications.',
  ],
  focusAreas: [
    'AI Agent Development',
    'Full-Stack Development',
    'LLM Engineering',
    'RAG Applications',
    'Interactive Web Experiences',
    'Product Development',
  ],
  verifiedStats: [
    { value: '05', label: 'Featured Products & Systems' },
    { value: '02', label: 'Industry Internships & Trainings' },
    { value: '01', label: 'Founded Agency — PRTECH.AI' },
    { value: '3rd Yr', label: 'B.Tech AI & Data Science' },
  ],
};

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'rvs-btech',
    type: 'Education',
    period: '2024–2028',
    title: 'B.Tech — Artificial Intelligence and Data Science',
    organization: 'RVS Institute of Technology',
    subtitle: 'Currently pursuing third year',
    description:
      'Undergraduate engineering program focused on Artificial Intelligence, Data Science, software foundations, and applied intelligent systems.',
    technologies: ['python', 'javascript', 'postgresql', 'git'],
  },
  {
    id: 'sparkout-internship',
    type: 'Internship',
    period: '3 Months',
    title: 'AI Agent Development Intern',
    organization: 'SparkOut Tech Solutions (Pvt.) Ltd.',
    subtitle: 'Duration: 3 Months',
    description:
      'Hands-on internship focused on AI agent development, agentic workflows, and applied LLM engineering.',
    technologies: ['python', 'langchain', 'langgraph', 'openai', 'fastapi'],
    note: 'Verified experience entry (no external certificate uploaded).',
  },
  {
    id: 'rinex-training',
    type: 'Course & Training',
    period: '3 Months',
    title: 'Full-Stack Web Development & AI Development',
    organization: 'RineX',
    subtitle: 'Duration: 3 Months',
    description:
      'Structured intensive training covering full-stack web application engineering alongside practical AI development.',
    technologies: ['react', 'nodejs', 'javascript', 'python', 'tailwindcss'],
    note: 'Verified training program (no external certificate uploaded).',
  },
];

export const SKILLS_DATA: SkillItem[] = [
  // Programming
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    role: 'Core AI & Backend Language',
    description: 'Primary language for LLM orchestration, FastAPI backends, RAG pipelines, and multi-agent architectures.',
    accent: '#3776AB',
    isBrandIcon: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming',
    role: 'Web & Runtime Foundation',
    description: 'Interactive frontend engineering, async browser workflows, and Node.js server integration.',
    accent: '#F7DF1E',
    isBrandIcon: true,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Programming',
    role: 'Type-Safe Engineering',
    description: 'Strict static typing across React interfaces, WebGL scenes, and scalable full-stack applications.',
    accent: '#3178C6',
    isBrandIcon: true,
  },

  // Frontend
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    role: 'Component UI Architecture',
    description: 'Modular component systems, state orchestration, and interactive product interfaces.',
    accent: '#61DAFB',
    isBrandIcon: true,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    role: 'Full-Stack React Framework',
    description: 'Production web applications, SSR/SSG routing, and modern AI agency interfaces.',
    accent: '#FFFFFF',
    isBrandIcon: true,
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    role: 'Semantic Markup',
    description: 'Accessible, SEO-structured semantic document architecture.',
    accent: '#E34F26',
    isBrandIcon: true,
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    role: 'Visual Styling & Layout',
    description: 'Modern Grid/Flexbox layouts, glassmorphism effects, and responsive design rules.',
    accent: '#1572B6',
    isBrandIcon: true,
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    category: 'Frontend',
    role: 'Utility Design System',
    description: 'Rapid design-system implementation with custom tokens, responsive grids, and clean precision.',
    accent: '#06B6D4',
    isBrandIcon: true,
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    role: 'JavaScript Server Runtime',
    description: 'Backend APIs, creative AI platform orchestration, and real-time service integrations.',
    accent: '#5FA04E',
    isBrandIcon: true,
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend',
    role: 'High-Performance Python APIs',
    description: 'Typed async REST endpoints powering RAG knowledge assistants and AI agent services.',
    accent: '#009688',
    isBrandIcon: true,
  },
  {
    id: 'restapi',
    name: 'REST APIs',
    category: 'Backend',
    role: 'Service Communication',
    description: 'Structured HTTP API contracts connecting frontend apps, databases, and LLM backends.',
    accent: '#38BDF8',
    isBrandIcon: false,
  },

  // AI & Agent Engineering
  {
    id: 'langchain',
    name: 'LangChain',
    category: 'AI & Agent Engineering',
    role: 'LLM Application Framework',
    description: 'Composable chains, tool calling, document loaders, and retrieval pipelines.',
    accent: '#1C3C3C',
    isBrandIcon: true,
  },
  {
    id: 'langgraph',
    name: 'LangGraph',
    category: 'AI & Agent Engineering',
    role: 'Stateful Agent Graphs',
    description: 'Cyclic multi-agent state machines for structured autonomous research and reasoning.',
    accent: '#22D3EE',
    isBrandIcon: false,
  },
  {
    id: 'rag',
    name: 'RAG',
    category: 'AI & Agent Engineering',
    role: 'Retrieval-Augmented Generation',
    description: 'Grounded Q&A systems retrieving contextual knowledge from vector and relational stores.',
    accent: '#60A5FA',
    isBrandIcon: false,
  },
  {
    id: 'aiagents',
    name: 'AI Agents',
    category: 'AI & Agent Engineering',
    role: 'Autonomous Goal Execution',
    description: 'Tool-using intelligent agents capable of planning, querying, and synthesizing outcomes.',
    accent: '#3B82F6',
    isBrandIcon: false,
  },
  {
    id: 'multiagent',
    name: 'Multi-Agent Systems',
    category: 'AI & Agent Engineering',
    role: 'Collaborative Agent Teams',
    description: 'Specialized agent roles cooperating across research, architecture, coding, and review.',
    accent: '#A78BFA',
    isBrandIcon: false,
  },
  {
    id: 'llmorchestration',
    name: 'LLM Orchestration',
    category: 'AI & Agent Engineering',
    role: 'Prompt & Model Routing',
    description: 'Structured prompting, memory management, guardrails, and deterministic workflow control.',
    accent: '#34D399',
    isBrandIcon: false,
  },
  {
    id: 'openai',
    name: 'OpenAI',
    category: 'AI & Agent Engineering',
    role: 'Frontier Model APIs',
    description: 'Reasoning models, embeddings, and function-calling workflows for intelligent applications.',
    accent: '#FFFFFF',
    isBrandIcon: true,
  },
  {
    id: 'gemini',
    name: 'Gemini',
    category: 'AI & Agent Engineering',
    role: 'Multimodal Intelligence',
    description: 'Google Gemini API integration for multimodal understanding and fast agentic generation.',
    accent: '#8E75B2',
    isBrandIcon: true,
  },

  // Database
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Database',
    role: 'Postgres & Vector Backend',
    description: 'Managed PostgreSQL, pgvector retrieval, authentication, and instant backend APIs.',
    accent: '#3ECF8E',
    isBrandIcon: true,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    role: 'Relational Data Engine',
    description: 'Structured relational schemas, indexing, and reliable transactional persistence.',
    accent: '#4169E1',
    isBrandIcon: true,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    role: 'Structured SQL Storage',
    description: 'Relational database modeling and query optimization for web applications.',
    accent: '#4479A1',
    isBrandIcon: true,
  },

  // Cloud & Development
  {
    id: 'awss3',
    name: 'AWS S3',
    category: 'Cloud & Development',
    role: 'Object Storage',
    description: 'Scalable cloud object storage for media assets, documents, and application artifacts.',
    accent: '#569A31',
    isBrandIcon: true,
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Cloud & Development',
    role: 'Version Control',
    description: 'Branching workflows, clean commit history, and collaborative software iteration.',
    accent: '#F05032',
    isBrandIcon: true,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Cloud & Development',
    role: 'Code Collaboration',
    description: 'Repository hosting, open-source sharing, and continuous project shipping.',
    accent: '#FFFFFF',
    isBrandIcon: true,
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'Cloud & Development',
    role: 'Next-Gen Build Tool',
    description: 'Instant HMR development and optimized production bundle chunking.',
    accent: '#646CFF',
    isBrandIcon: true,
  },

  // 3D & Interaction
  {
    id: 'threejs',
    name: 'Three.js',
    category: '3D & Interaction',
    role: 'WebGL 3D Engine',
    description: 'Real-time 3D scenes, lighting, particle systems, and spatial web experiences.',
    accent: '#FFFFFF',
    isBrandIcon: true,
  },
  {
    id: 'r3f',
    name: 'React Three Fiber',
    category: '3D & Interaction',
    role: 'Declarative 3D for React',
    description: 'Composable Three.js scene graphs integrated directly into React component lifecycles.',
    accent: '#22D3EE',
    isBrandIcon: false,
  },
  {
    id: 'gsap',
    name: 'GSAP',
    category: '3D & Interaction',
    role: 'Motion & ScrollTrigger',
    description: 'Timeline choreography, scroll-linked motion, and cinematic reveal sequences.',
    accent: '#88CE02',
    isBrandIcon: true,
  },
  {
    id: 'framermotion',
    name: 'Framer Motion',
    category: '3D & Interaction',
    role: 'UI Physics & Transitions',
    description: 'Spring-based micro-interactions, layout transitions, and interactive modals.',
    accent: '#0055FF',
    isBrandIcon: true,
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    number: '01',
    slug: 'prtech-ai',
    title: 'PRTECH.AI',
    category: 'AI & Software Development Agency',
    position: 'Founder / Independent Developer',
    shortDescription:
      'A premium AI and software development agency focused on building intelligent AI agents, AI-powered applications, and modern web experiences.',
    overview:
      'PRTECH.AI is my independent AI and software development agency built to deliver custom AI agent systems, RAG-powered knowledge apps, and high-craft modern web experiences.',
    problemStatement:
      'Businesses and startups need more than isolated AI prompts — they need structured, reliable agent workflows paired with refined user-facing web interfaces.',
    solution:
      'Built PRTECH.AI as a focused engineering studio combining autonomous multi-agent orchestration with modern full-stack web architecture and cinematic frontend design.',
    technologies: ['nextjs', 'react', 'aiagents'],
    techLabels: ['Next.js', 'React', 'AI'],
    features: [
      'Custom AI Agent & Multi-Agent System Development',
      'RAG-Based AI Applications & Automation Workflows',
      'Modern Interactive Web Design & Full-Stack Delivery',
      'Structured 8-Stage Agentic Engineering Pipeline',
    ],
    learnings: [
      'Translating client product goals into reliable multi-step AI agent specifications',
      'Balancing futuristic agency visual storytelling with clear service communication',
      'Structuring reusable frontend and agent templates for faster delivery',
    ],
    links: [{ label: 'Visit PRTECH.AI', url: 'https://prtech.netlify.app/', primary: true }],
    visibilityBadge: 'Live Agency',
    accentColor: '#3B82F6',
    previewVariant: 'prtech',
  },
  {
    number: '02',
    slug: 'rp-vision-ai',
    title: 'RP VISION AI',
    category: 'AI Creative Platform',
    shortDescription:
      'An AI-powered creative platform offering image generation, background removal, and image upscaling.',
    overview:
      'RP Vision AI unifies essential AI visual creation and enhancement workflows — image generation, instant background removal, and image upscaling — inside a clean web application.',
    problemStatement:
      'Creators often juggle multiple fragmented tools to generate artwork, isolate subjects, and upscale outputs for production quality.',
    solution:
      'Engineered an integrated React and Node.js creative platform connecting real-time AI visual models behind a fast, responsive web workspace.',
    technologies: ['react', 'nodejs'],
    techLabels: ['React', 'Node.js'],
    features: [
      'Prompt-driven AI image generation workflow',
      'Automated subject isolation & background removal',
      'High-resolution AI image upscaling',
      'Dual live deployments across Vercel and Netlify',
    ],
    learnings: [
      'Handling asynchronous media generation states gracefully in React',
      'Designing Node.js API bridges for visual inference pipelines',
      'Optimizing media previews and responsive canvas layouts for creators',
    ],
    links: [
      { label: 'Live Demo (Vercel)', url: 'https://rp-vision-ai.vercel.app/', primary: true },
      { label: 'Live Mirror (Netlify)', url: 'https://rpvisionai.netlify.app/' },
    ],
    visibilityBadge: 'Live Platform',
    accentColor: '#06B6D4',
    previewVariant: 'rpvision',
  },
  {
    number: '03',
    slug: 'codex-campus-ai',
    title: 'CODEX CAMPUS AI',
    category: 'AI Knowledge Assistant',
    shortDescription:
      'A RAG-powered college knowledge assistant designed to retrieve and deliver relevant campus information through an intelligent question-answering experience.',
    overview:
      'Codex Campus AI is a Retrieval-Augmented Generation (RAG) assistant engineered to make campus policies, academic resources, and institutional information instantly searchable via natural language.',
    problemStatement:
      'Students frequently struggle to locate accurate campus information scattered across circulars, PDFs, and administrative notices.',
    solution:
      'Architected a FastAPI backend paired with Supabase storage and vector retrieval to ground LLM answers directly in indexed campus documents.',
    technologies: ['fastapi', 'supabase', 'rag'],
    techLabels: ['FastAPI', 'Supabase'],
    features: [
      'Retrieval-Augmented Generation (RAG) question-answering pipeline',
      'FastAPI async query endpoints for low-latency retrieval',
      'Supabase database and document chunk indexing',
      'Context-grounded responses reducing hallucination',
    ],
    learnings: [
      'Chunking and embedding strategies for structured institutional documents',
      'Integrating FastAPI services cleanly with Supabase vector workflows',
      'Evaluating retrieval relevance before final answer synthesis',
    ],
    links: [],
    visibilityBadge: 'Case Study',
    accentColor: '#8B5CF6',
    previewVariant: 'codex',
  },
  {
    number: '04',
    slug: 'ai-business-research-agent',
    title: 'AI BUSINESS RESEARCH AGENT',
    category: 'Agentic AI',
    shortDescription:
      'A multi-agent AI research application that uses LangGraph and RAG to support structured business research and information gathering.',
    overview:
      'AI Business Research Agent orchestrates specialized autonomous agents in a stateful LangGraph workflow, combining retrieval-augmented context with structured synthesis for business intelligence.',
    problemStatement:
      'Manual market and business research requires repetitive multi-source querying, cross-checking, and report structuring.',
    solution:
      'Designed a stateful multi-agent graph in Python using LangGraph and RAG so planner, researcher, and synthesizer nodes collaborate systematically.',
    technologies: ['python', 'langgraph', 'rag'],
    techLabels: ['Python', 'LangGraph', 'RAG'],
    features: [
      'Stateful LangGraph multi-agent orchestration graph',
      'RAG-enhanced context retrieval and verification',
      'Automated structured research breakdown and synthesis',
      'Modular Python agent node architecture',
    ],
    learnings: [
      'Designing deterministic state transitions and retry loops in LangGraph',
      'Separating research gathering from structured report synthesis roles',
      'Managing context budgets across multi-step agent hops',
    ],
    links: [],
    visibilityBadge: 'Private Project',
    accentColor: '#2563EB',
    previewVariant: 'research',
  },
  {
    number: '05',
    slug: 'pulsechat',
    title: 'PULSECHAT',
    category: 'Communication Platform',
    shortDescription:
      'A modern real-time chat application frontend built for speed, scalability and seamless user experience.',
    overview:
      'PulseChat is a communication platform interface crafted for responsive real-time messaging, clean visual hierarchy, and frictionless user interactions.',
    problemStatement:
      'Many messaging interfaces feel cluttered or sluggish under rapid message streams and multi-device viewports.',
    solution:
      'Built a streamlined React frontend focused on low-latency UI responsiveness, crisp message threading, and scalable component architecture.',
    technologies: ['react', 'tailwindcss', 'typescript'],
    techLabels: ['Frontend Development', 'React'],
    features: [
      'High-speed real-time chat frontend architecture',
      'Clean conversation threading and active presence cues',
      'Responsive desktop and mobile communication layout',
      'Smooth micro-interactions for rapid message composition',
    ],
    learnings: [
      'Structuring chat state updates to avoid unnecessary re-renders',
      'Designing intuitive keyboard and scroll-to-bottom ergonomics',
      'Maintaining visual clarity across dense real-time conversation views',
    ],
    links: [],
    visibilityBadge: 'Case Study',
    accentColor: '#22D3EE',
    previewVariant: 'pulsechat',
  },
];

export const AGENCY_DATA = {
  heading: 'BUILDING INTELLIGENT DIGITAL FUTURES.',
  name: 'PRTECH.AI',
  tagline: 'Engineering Intelligent Agents.',
  description:
    'PRTECH.AI is my independent AI and software development initiative focused on building AI agents, intelligent automation systems, and modern web experiences.',
  services: [
    'Custom AI Agent Development',
    'Multi-Agent AI Systems',
    'RAG-Based AI Applications',
    'AI-Powered Web Applications',
    'Full-Stack Web Development',
    'Modern Website Design',
    'Interactive Website Experiences',
  ],
  pipeline: [
    {
      id: 'planner',
      stage: 'PLANNER',
      role: 'Objective Decomposition',
      summary: 'Breaks complex product goals into structured execution tasks and agent milestones.',
    },
    {
      id: 'research',
      stage: 'RESEARCH',
      role: 'Context & Retrieval',
      summary: 'Gathers domain documentation, API specifications, and grounded RAG knowledge.',
    },
    {
      id: 'architect',
      stage: 'ARCHITECT',
      role: 'System Blueprint',
      summary: 'Defines service boundaries, component hierarchy, and scalable data contracts.',
    },
    {
      id: 'database',
      stage: 'DATABASE',
      role: 'Schema & Vector Store',
      summary: 'Structures PostgreSQL, Supabase, and embedding indexes for reliable state.',
    },
    {
      id: 'coder',
      stage: 'CODER',
      role: 'Autonomous Implementation',
      summary: 'Generates clean, modular TypeScript, Python, and API integrations.',
    },
    {
      id: 'qa',
      stage: 'QA',
      role: 'Verification & Testing',
      summary: 'Validates edge cases, response schemas, and UI responsiveness.',
    },
    {
      id: 'reviewer',
      stage: 'REVIEWER',
      role: 'Quality & Guardrails',
      summary: 'Audits security, performance, and prompt reliability before release.',
    },
    {
      id: 'memory',
      stage: 'MEMORY',
      role: 'Persistent State',
      summary: 'Retains architectural decisions and execution insights for continuous improvement.',
    },
  ] as AgencyPipelineStep[],
};

export const LEARNING_INTERESTS = [
  {
    title: 'Advanced Agentic AI',
    ring: 'Inner Orbit',
    focus: 'Autonomous planning, tool orchestration, and goal-driven execution loops.',
  },
  {
    title: 'Multi-Agent Architectures',
    ring: 'Inner Orbit',
    focus: 'Specialized agent graphs coordinating across research, coding, and review.',
  },
  {
    title: 'Advanced RAG',
    ring: 'Inner Orbit',
    focus: 'Hybrid retrieval, reranking, and context-grounded enterprise knowledge.',
  },
  {
    title: 'LLM Integrations',
    ring: 'Mid Orbit',
    focus: 'Structured outputs, function calling, and reliable model routing.',
  },
  {
    title: 'AI Automation',
    ring: 'Mid Orbit',
    focus: 'End-to-end intelligent workflows connecting APIs, data, and actions.',
  },
  {
    title: 'AI Product Engineering',
    ring: 'Mid Orbit',
    focus: 'Shipping user-centered AI interfaces from prototype to production.',
  },
  {
    title: 'Cloud Deployment',
    ring: 'Outer Orbit',
    focus: 'Scalable hosting, object storage, and resilient full-stack delivery.',
  },
  {
    title: 'Advanced Three.js',
    ring: 'Outer Orbit',
    focus: 'Custom shaders, post-processing, and optimized WebGL spatial worlds.',
  },
  {
    title: 'Interactive Web Experiences',
    ring: 'Outer Orbit',
    focus: 'Cinematic motion choreography merging GSAP, Lenis, and WebGL.',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'agency', label: 'Agency' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

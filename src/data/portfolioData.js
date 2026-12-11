export const PROFILE = {
  brand: 'tanmay',
  fullName: 'Tanmay Saxena',
  location: 'Pune, India',
  tagline:
    'Full-stack, iOS & AI engineer crafting minimal, high-performance products from first commit to launch.',
  email: 'tanmaysaxena2404@gmail.com',
  github: 'https://github.com/Tanmay240405',
  linkedin: 'https://www.linkedin.com/in/tanmay-saxena-1389802b1/',
  website: 'https://tanmaysaxena.me',
  resumeUrl: '/Tanmay_Saxena_Resume.pdf',
}

export const SKILLS_GROUPS = [
  {
    index: '01',
    category: 'Languages',
    items: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'Swift'],
  },
  {
    index: '02',
    category: 'Frameworks & Libraries',
    items: [
      'React.js',
      'React Native',
      'Node.js',
      'Express.js',
      'Bun',
      'Hono',
      'FastAPI',
      'Django',
      'Flask',
      'PyTorch',
      'TensorFlow',
      'scikit-learn',
    ],
  },
  {
    index: '03',
    category: 'Tools, Cloud & AI',
    items: [
      'Git',
      'AWS',
      'Google Cloud (GCS)',
      'Figma',
      'Xcode',
      'Jira',
      'Generative AI',
      'LLMs',
      'RAG',
      'Cursor',
      'Claude Code',
    ],
  },
]

export const PROJECTS = [
  {
    index: '01',
    title: 'devops-incident-copilot',
    stack: 'FastAPI / React / Pinecone / RAG / LLMs',
    year: '2026',
    summary:
      'GenAI incident copilot with retrieval-augmented generation and LLM-powered root-cause synthesis over operational telemetry.',
    image: null,
    github: 'https://github.com/Tanmay240405',
    live: null,
  },
  {
    index: '02',
    title: 'API Analyzer',
    stack: 'FastAPI / React 19 / TypeScript / OpenAPI / Transformers',
    year: '2026',
    summary:
      'API governance and semantic-diffing platform pairing recursive OpenAPI parsing with Transformer drift detection — improving F1-score by 83.8% over structural diffing.',
    image: null,
    github: 'https://github.com/Tanmay240405',
    live: null,
  },
  {
    index: '03',
    title: 'Paint-By-Numbers',
    stack: 'Python / OpenCV / K-Means / Computer Vision',
    year: '2025',
    summary:
      'Full-stack computer-vision platform converting uploaded photos into paint-by-numbers templates via image segmentation, color quantization, and contour extraction.',
    image: '/PaintbyNumbers.png',
    github: 'https://github.com/Tanmay240405/Paint-By-Number-web.git',
    live: 'https://paint-by-numbers.tanmaysaxena.me',
  },
  {
    index: '04',
    title: 'GolfForGood',
    stack: 'React / Node.js / Prisma / Supabase',
    year: '2025',
    summary:
      'Subscription web platform merging golf Stableford score tracking with automated charitable giving and a custom monthly prize-pool draw engine.',
    image: '/G4G.png',
    github: 'https://github.com/Tanmay240405/Golf4Good',
    live: 'https://golf4-good-evwd.vercel.app/',
  },
  {
    index: '05',
    title: 'ResumeForge AI',
    stack: 'React / Vite / NLP / PDF',
    year: '2025',
    summary:
      'AI resume builder delivering ATS-optimized phrasing, real-time scoring, tailored bullet generation, and dynamic PDF export.',
    image: '/ResumeForgeAI.png',
    github: 'https://github.com/Tanmay240405/ResumeForgeAI.git',
    live: 'https://resume-forge-ai.tanmaysaxena.me',
  },
  {
    index: '06',
    title: 'F1 Experience',
    stack: 'React / GSAP / AWS S3',
    year: '2025',
    summary:
      'Neo-brutalist Formula 1 interactive web experience with scroll-triggered GSAP sequences and S3-backed media delivery.',
    image: '/F1.Experience.png',
    github: 'https://github.com/Tanmay240405/F1.experience.git',
    live: 'https://f1.experience.tanmaysaxena.me/',
  },
  {
    index: '07',
    title: 'ABCD',
    stack: 'Swift / Vision / PencilKit / CoreImage',
    year: '2025',
    summary:
      'Native iOS app guiding portrait drawing through Apple Vision facial landmark detection, PencilKit input, and real-time CoreImage processing.',
    image: null,
    github: 'https://github.com/Tanmay240405/ABCD_AnyBodyCanDraw.git',
    live: null,
  },
]

export const JOURNEY = [
  {
    period: 'Oct 2026',
    role: 'Research Paper (Accepted)',
    org: '10th ICICC 2027 · Springer LNNS',
    location: 'Publication',
    detail:
      'Authored "A Comparative Experimental Study of Deduplication, Differentially Private Training, and Machine Unlearning for Reducing Memorization and Privacy Leakage in Language Models."',
  },
  {
    period: 'Jul 2026 — Present',
    role: 'Founding Engineer',
    org: 'Rad',
    location: 'Remote',
    detail:
      'Built and shipped a React Native grocery app to the App Store and Play Store covering discovery and cart flows, plus an AI recommendation engine using collaborative filtering and behavior analytics.',
  },
  {
    period: 'Apr 2026',
    role: 'App Developer Intern',
    org: 'Infosys',
    location: 'Mysore, India',
    detail:
      'Engineered a production native iOS app using MVVM, role-based routing, Vision OCR, an 18-wheel axle-wear degradation algorithm, local-first caching, WidgetKit extensions, and MapKit vehicle dispatch.',
  },
  {
    period: '2025',
    role: 'iOS Student Developer Program',
    org: 'Apple & Infosys (MIT-WPU)',
    location: 'Top 100 Selected',
    detail:
      'Selected among the top 100 students to build production-quality native iOS applications from ideation to deployment under industry mentorship.',
  },
  {
    period: '2023 — Present',
    role: 'B.Tech in Computer Science',
    org: 'MIT World Peace University',
    location: 'Pune, India · CGPA 8.68',
    detail:
      'Core computer science coursework alongside Algo University (DSA + Web Development) and Google Developer Groups Cloud Campaign 2025.',
  },
]

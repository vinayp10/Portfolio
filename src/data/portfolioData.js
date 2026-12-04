export const PROFILE = {
  name: 'Vinay Panchal',
  initials: 'VP',
  brand: 'Vinay.dev',
  role: 'Full-Stack Developer (MERN, Django)',
  subtitle: 'B.Tech (CSE) • 3rd Year • Parul University',
  location: 'Vadodara, Gujarat, India',
  email: 'VinayPanchal.vp1010@gmail.com',
  phone: '+91 9824774956',
  avatarUrl: 'https://avatars.githubusercontent.com/u/198070020?v=4',
  resumeUrl: '/Vinay_Panchal_Resume.pdf',
  availability: 'Software Engineering Intern Candidate',
  bio: 'Computer Science undergraduate (B.Tech CSE, 3rd Year) and full-stack developer building web applications with React, Node.js, Express.js, Django REST Framework, Socket.IO, MongoDB, and PostgreSQL.',
  extendedBio:
    'I enjoy building end-to-end web applications — from real-time Socket.IO messaging apps and peer-to-peer lending ledgers to RESTful backends with JWT / Bearer-token authentication. Alongside full-stack projects, I practice Data Structures & Algorithms consistently on LeetCode.',
  links: {
    github: 'https://github.com/Vinayp10/',
    linkedin: 'https://www.linkedin.com/in/vinay-panchal-82020a339/',
    leetcode: 'https://leetcode.com/u/Vinaypanchal/',
    dsaRepo: 'https://github.com/vinayp10/DSA',
  },
};

export const EDUCATION = {
  degree: 'B.Tech in Computer Science & Engineering',
  school: 'Parul University',
  location: 'Vadodara, Gujarat',
  year: '3rd Year (May 2024 – Expected 2028)',
  cgpa: '6.89 CGPA',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming (OOP)',
    'Database Management Systems (DBMS)',
    'Operating Systems (OS)',
    'Computer Networks',
    'Software Engineering',
  ],
};

export const HIGHLIGHTS = [
  { label: 'Education', value: '6.89', detail: 'CGPA • B.Tech CSE (3rd Yr)' },
  { label: 'LeetCode Solved', value: '138', detail: '44 Easy • 83 Med • 11 Hard' },
  { label: 'Core Stack', value: 'MERN', detail: 'React • Node • Django • SQL' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Languages & Frontend',
    description: 'Building responsive, accessible interfaces with React, modern JS, and real-time clients.',
    items: [
      { name: 'JavaScript (ES6+)', level: 'Core' },
      { name: 'React.js', level: 'Core' },
      { name: 'HTML5', level: 'Core' },
      { name: 'CSS3', level: 'Core' },
      { name: 'Vite & React Hooks', level: 'Core' },
      { name: 'Python', level: 'Proficient' },
      { name: 'Java', level: 'Proficient' },
      { name: 'C++', level: 'Proficient' },
      { name: 'Socket.IO Client', level: 'Proficient' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    description: 'Designing MVC REST APIs, WebSocket rooms, authentication flows, and relational/NoSQL schemas.',
    items: [
      { name: 'Node.js', level: 'Core' },
      { name: 'Express.js', level: 'Core' },
      { name: 'Django REST Framework', level: 'Proficient' },
      { name: 'RESTful APIs & MVC', level: 'Core' },
      { name: 'JWT / Bearer Auth', level: 'Core' },
      { name: 'WebSockets / Socket.IO', level: 'Proficient' },
      { name: 'MongoDB Atlas & Mongoose', level: 'Core' },
      { name: 'PostgreSQL', level: 'Proficient' },
      { name: 'MySQL', level: 'Proficient' },
    ],
  },
  {
    id: 'cs',
    title: 'Core CS Fundamentals',
    description: 'Strong academic and practical grounding in algorithms, systems, and database design.',
    items: [
      { name: 'Data Structures & Algorithms', level: 'Core' },
      { name: 'OOP', level: 'Core' },
      { name: 'DBMS (Schema & Indexing)', level: 'Core' },
      { name: 'Operating Systems', level: 'Core' },
      { name: 'Computer Networks', level: 'Core' },
      { name: 'Software Engineering', level: 'Core' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools, Cloud & Integrations',
    description: 'Deployment, API debugging, version control, and payment/auth SDKs.',
    items: [
      { name: 'Git & GitHub', level: 'Core' },
      { name: 'Postman', level: 'Proficient' },
      { name: 'Vercel & Railway', level: 'Proficient' },
      { name: 'Firebase Auth', level: 'Proficient' },
      { name: 'Razorpay & PayPal Sandbox', level: 'Project' },
      { name: 'MongoDB Compass', level: 'Proficient' },
      { name: 'VS Code & Bash', level: 'Core' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'real-time-chat',
    title: 'Real-Time-Chat',
    badge: 'Live Demo • Socket.IO',
    description:
      'WhatsApp-inspired multi-user real-time chat application with persistent Socket.IO connections, room-based messaging, debounced typing indicators, and end-to-end encryption.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'JavaScript'],
    highlights: [
      'Room-based events (join-room, send-message, connect/disconnect)',
      'Debounced typing indicator & end-to-end encryption support',
      'Live deployment on Vercel',
    ],
    github: 'https://github.com/vinayp10/Real-Time-Chat',
    live: 'https://real-time-chat-app-seven-phi.vercel.app',
  },
  {
    id: 'mini-ledger',
    title: 'Mini-Ledger',
    badge: 'Full Stack • Fintech',
    description:
      'Peer-to-peer lending and debt reconciliation platform featuring animated KPI summaries, overdue highlighting, Razorpay checkout for partial/full settlements, Firebase Google Auth, and an admin audit portal.',
    tech: ['React 19', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Razorpay', 'Firebase'],
    highlights: [
      'Dual authentication (Mobile OTP simulation + Google OAuth)',
      'Automatic in-memory DB fallback for zero-config local dev',
      '32/32 passing Jest tests & receipt proof attachments',
    ],
    github: 'https://github.com/vinayp10/Mini-Ledger',
    live: null,
  },
  {
    id: 'edge-ai-copilot',
    title: 'Edge AI Test & Validation Copilot',
    badge: 'Hackathon • Real-Time Telemetry',
    description:
      'Built during a hackathon as a copilot for EV powertrain testing with real-time telemetry dashboards and live data streaming over Socket.IO.',
    tech: ['React (Vite)', 'Node.js', 'Socket.IO', 'JavaScript'],
    highlights: [
      'Real-time telemetry dashboard for EV powertrain validation',
      'Low-latency live data streaming via Socket.IO',
    ],
    github: null,
    live: null,
  },
  {
    id: 'todo-list',
    title: 'Todo-List',
    badge: 'MERN Stack • REST API',
    description:
      'Full-stack task management application with MVC CRUD REST APIs on MongoDB Atlas, Mongoose schemas, and structured validation for empty inputs, duplicates, and HTTP error status codes.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose'],
    highlights: [
      'MVC architecture with Mongoose schema validation',
      'Clean error handling for duplicates, empty inputs, and HTTP status codes',
    ],
    github: 'https://github.com/vinayp10/Todo-List',
    live: null,
  },
  {
    id: 'ecommerce-react',
    title: 'E-Commerce Web App (Vinay Mart)',
    badge: 'MERN Stack • Commerce',
    description:
      'Full-stack e-commerce platform with Firebase Google Sign-In, PayPal Sandbox payment integration, JWT authentication, cart & checkout, and admin management.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'PayPal Sandbox'],
    highlights: [
      'Firebase Authentication (Google Sign-In) & PayPal Sandbox checkout',
      'Protected admin panel & JWT/bcryptjs backend security',
    ],
    github: 'https://github.com/vinayp10/E-commerce-react',
    live: null,
  },
  {
    id: 'weather-app',
    title: 'Weather-App',
    badge: 'Live Demo • React + Vite',
    description:
      'Responsive weather forecast application built with React and Vite, deployed on Vercel with environment-variable API key protection.',
    tech: ['React', 'Vite', 'JavaScript', 'REST API', 'Vercel'],
    highlights: [
      'Live deployment on Vercel with secure environment variables',
      'Fast city-level search & clean responsive UI',
    ],
    github: 'https://github.com/vinayp10/Weather-App',
    live: 'https://weather-app-one-beta-17.vercel.app',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ibm-web',
    title: 'HTML, CSS & JavaScript',
    issuer: 'IBM',
    category: 'Web Development',
    details: 'ES6+, promises, async/await, semantic HTML, modern CSS, DOM manipulation, and event handling.',
  },
  {
    id: 'ibm-python',
    title: 'Python Programming',
    issuer: 'IBM',
    category: 'Programming',
    details: 'Object-oriented programming (OOP), file handling, data types, and Python scripting.',
  },
  {
    id: 'cpp-cert',
    title: 'C++ Participation Certificate',
    issuer: 'Certification',
    category: 'Programming',
    details: 'Core C++ syntax, memory & control flow, and algorithmic problem-solving foundations.',
  },
  {
    id: 'dsa-abdul-bari',
    title: 'Data Structures & Algorithms',
    issuer: 'Abdul Bari',
    category: 'Computer Science',
    details: 'Graphs, trees, recursion, dynamic programming, and asymptotic complexity analysis.',
  },
];

export const LEETCODE_STATS = {
  username: 'Vinaypanchal',
  totalSolved: 138,
  ranking: '1,306,711',
  breakdown: [
    { difficulty: 'Easy', count: 44, tone: 'easy' },
    { difficulty: 'Medium', count: 83, tone: 'medium' },
    { difficulty: 'Hard', count: 11, tone: 'hard' },
  ],
  focusAreas: [
    'Arrays & Hashing',
    'Two Pointers & Sliding Window',
    'Trees & Recursion',
    'Linked Lists & Stacks',
    'Dynamic Programming',
    'Graphs & BFS/DFS',
  ],
};

export const CURRENT_FOCUS = [
  'Building scalable MERN & Django REST backends',
  'Real-time WebSocket architectures with Socket.IO',
  'Consistent LeetCode & DSA practice (138+ solved)',
  'Seeking Software Engineering Internship opportunities',
];

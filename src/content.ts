export type ProjectCategory = 'app' | 'website'

export type Project = {
  name: string
  type: string
  category: ProjectCategory
  description: string
  stack: string[]
  note: string
  link?: string
  linkLabel?: string
  repo?: string
  repoLabel?: string
  image?: string
  imageAlt?: string
  featured?: boolean
}

export type ProjectFilter = 'all' | ProjectCategory

export type IconName = 'arrow' | 'check' | 'copy' | 'moon' | 'sun'

export const contact = {
  email: 'gomoekeneji@gmail.com',
  phone: '+263 78 303 1650',
  phoneHref: 'tel:+263783031650',
  github: 'https://github.com/Ekeneji21',
  linkedin: 'https://www.linkedin.com/in/ekeneji-gomo-26088b336',
  location: 'Harare, Zimbabwe',
  cv: '/ekeneji-cv-preview.png',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'support', label: 'IT support' },
  { id: 'skills', label: 'Skills' },
]

export const engineeringAreas: {
  title: string
  description: string
  tags: string[]
  proof: string
}[] = [
  {
    title: 'Full stack web apps',
    description:
      'Responsive front ends in React and Next.js, backed by Node.js, Django REST and serverless APIs.',
    tags: ['React 19', 'TypeScript', 'Next.js 15', 'Node.js', 'Django REST'],
    proof: 'MediCrest · Crestline SmartHR · ARGOM Group',
  },
  {
    title: 'Data & databases',
    description:
      'Schemas, migrations and SQL for apps that handle money and records, from payroll runs to patient histories.',
    tags: ['PostgreSQL', 'Prisma', 'Knex', 'Supabase', 'SQL'],
    proof: 'Crestline SmartHR · MediCrest · AfriGenius',
  },
  {
    title: 'Security & access',
    description:
      'Role-based permissions, row-level security, encrypted fields, two-step verification and audit trails.',
    tags: ['RBAC', 'Row Level Security', 'JWT & sessions', 'Audit logs'],
    proof: 'SmartHR · AfriGenius portal · ARGOM admin',
  },
  {
    title: 'Payments & integrations',
    description:
      'Connecting apps to the services businesses run on: mobile money, SMS, email and real-time updates.',
    tags: ['Paynow · EcoCash', "Africa's Talking SMS", 'Resend email', 'Socket.io'],
    proof: 'MediCrest · CrestMart',
  },
  {
    title: 'AI features',
    description:
      'Practical AI inside real products, such as symptom triage and prescription checks, always with a person able to review the result.',
    tags: ['Gemini API', 'Python', 'Human review'],
    proof: 'MediCrest · MediPrescribe · Credit Scoring',
  },
  {
    title: 'Mobile & PWA',
    description:
      'The same React code shipped as Android and iOS apps, plus installable web apps that work on any phone.',
    tags: ['Capacitor', 'PWA', 'Flutter', 'Java', 'C#'],
    proof: 'MediCrest apps · SmartHR PWA',
  },
  {
    title: 'Deployment & hosting',
    description:
      'Shipping to production and keeping it running: builds, environments, domains, DNS and tunnels.',
    tags: ['Vercel', 'Netlify', 'Cloudflare', 'Docker', 'DNS & domains'],
    proof: 'SmartHR · newdreamglass.co.zw · this portfolio',
  },
  {
    title: 'Robotics & embedded',
    description:
      'Arduino and ESP32 robots with sensors, motor drivers, servos and RFID, programmed in C/C++.',
    tags: ['Arduino', 'ESP32', 'C/C++', 'Sensors', 'Motor drivers'],
    proof: 'AfriGenius robotics lab',
  },
]

export type Robot = {
  title: string
  description: string
  tech: string[]
  image?: string
  imageAlt?: string
  /** Text shown on a drawn LCD screen when there is no photo yet. */
  lcd?: [string, string]
}

export const robots: Robot[] = [
  {
    // Drop the photo at public/robotics/area-monitor.jpg and add
    // image + imageAlt here to show it instead of the drawn LCD.
    lcd: ['Area is Empty', ' '],
    title: 'Area monitor with a servo gate',
    description:
      'Watches a space and reports on a 16×2 LCD whether it’s empty or occupied. A green or red LED and a buzzer signal the change, and a servo moves the gate.',
    tech: ['Arduino Uno', 'I2C 16×2 LCD', 'SG90 servo', 'Buzzer', 'LEDs', 'Breadboard'],
  },
  {
    image: '/robotics/rover-rfid.jpg',
    imageAlt:
      'Mecanum-wheel robot with an RFID-RC522 reader and a blue LCD reading System Locked, Scan RFID/PIN',
    title: 'Rover with a card lock',
    description:
      'It won’t move until you tap the right RFID card or type the PIN. Mecanum wheels let it drive sideways and turn on the spot.',
    tech: ['Arduino', 'RFID-RC522', '16×2 LCD', 'L298N driver', 'Mecanum wheels'],
  },
  {
    image: '/robotics/robot-ultrasonic.jpg',
    imageAlt: 'Two orange four-wheel robots with ultrasonic sensors mounted on servo motors',
    title: 'Obstacle-avoiding robot',
    description:
      'An ultrasonic sensor on a servo looks left and right, and the robot drives whichever way is clear.',
    tech: ['Arduino Uno', 'HC-SR04 sensor', 'SG90 servo', '4 gear motors'],
  },
  {
    image: '/robotics/robot-camera-bots.jpg',
    imageAlt: 'Two orange robot cars next to their red and black wireless gamepads',
    title: 'Gamepad robot cars',
    description:
      'The first build for new learners: assemble the 4WD car, wire the motors and drive it with a wireless gamepad.',
    tech: ['4WD chassis', 'Wireless gamepad', 'Motor driver', 'Li-ion pack'],
  },
]

export const roboticsSkills = [
  'Arduino (C/C++)',
  'ESP32',
  'Ultrasonic & RFID sensors',
  'Motor drivers & servos',
  'Mecanum drive',
  'Wireless control',
  'IoT farm sensors',
  'Teaching & curriculum',
]

export const roboticsFacts = [
  { value: '6', label: 'Programmes' },
  { value: '27', label: 'Lessons in the portal' },
  { value: '4', label: 'Competitions' },
]

export const supportAreas = [
  {
    code: 'ACCOUNTS',
    title: 'Sign-in & account access',
    description:
      'Password resets, locked accounts, group membership and permission changes, handled with the right identity checks.',
    tools: ['Active Directory', 'Microsoft 365', 'Access control'],
  },
  {
    code: 'M365',
    title: 'Email, Teams & SharePoint',
    description:
      'Outlook profiles and mailbox issues, Teams calls and chat, SharePoint access and file sharing problems.',
    tools: ['Outlook', 'Microsoft Teams', 'SharePoint'],
  },
  {
    code: 'DESKTOP',
    title: 'Windows & Linux desktops',
    description:
      'Slow or crashing PCs, software installs, updates and configuration on Windows 10/11 and Ubuntu.',
    tools: ['Windows 10 / 11', 'Ubuntu Linux', 'Debugging'],
  },
  {
    code: 'NETWORK',
    title: 'Connectivity & printers',
    description:
      'No internet, Wi-Fi and LAN faults, shared printers and drives, worked through step by step with network diagnostics.',
    tools: ['TCP/IP', 'LAN setup', 'Printer configuration'],
  },
  {
    code: 'HARDWARE',
    title: 'Hardware & peripherals',
    description:
      'Diagnosing faulty devices, monitors, keyboards and docks, and preparing machines for new users.',
    tools: ['Hardware troubleshooting', 'Device setup'],
  },
  {
    code: 'SECURITY',
    title: 'Security & data recovery',
    description:
      'Antivirus checks, suspicious activity, firewall basics and restoring lost files from backup.',
    tools: ['Antivirus tools', 'Firewall fundamentals', 'Backup & recovery'],
  },
]

export const servicePrinciples = [
  {
    title: 'Acknowledge fast',
    description:
      'Reply quickly, confirm I have understood the problem and say exactly what happens next.',
  },
  {
    title: 'Speak their language',
    description:
      'Explain the fix in the user’s words, not mine, so they leave confident rather than confused.',
  },
  {
    title: 'Own it to the end',
    description:
      'Stay with the issue until it is resolved, or hand it over with notes so nobody asks twice.',
  },
  {
    title: 'Close the loop',
    description:
      'Check the fix really worked, then write it up so the same problem is quicker next time.',
  },
]

export const ticketSteps = [
  {
    title: 'Listen & log',
    description:
      'Understand what the user was trying to do, capture the error, device and impact, and set clear expectations.',
  },
  {
    title: 'Diagnose',
    description:
      'Reproduce the problem, check the obvious first, then narrow it down methodically instead of guessing.',
  },
  {
    title: 'Resolve or escalate',
    description:
      'Fix it remotely where possible, or escalate with complete notes so nobody has to ask the user again.',
  },
  {
    title: 'Document & follow up',
    description:
      'Confirm the fix with the user, record the steps taken and turn repeat issues into simple how-to guides.',
  },
]

export const remoteNotes = [
  {
    label: 'COMMUNICATION',
    value: 'Teams, Outlook & email',
    detail: 'Plain-language updates for users, precise technical notes for the team.',
  },
  {
    label: 'DOCUMENTATION',
    value: 'Written first',
    detail: 'Clear ticket notes, step-by-step guides and handover summaries.',
  },
  {
    label: 'WORKING STYLE',
    value: 'Independent, accountable',
    detail: 'Comfortable working on my own and keeping the team in the loop.',
  },
]

export const skills = [
  {
    title: 'Software engineering',
    description: 'Building, deploying and supporting full stack applications.',
    items: [
      'TypeScript',
      'JavaScript',
      'React 19',
      'Next.js 15',
      'Node.js & Express',
      'Python & Django REST',
      'REST APIs',
      'AI API integration',
      'Tailwind CSS',
      'Capacitor & PWA',
      'Java',
      'C#',
      'Flutter',
      'Testing',
      'Deployment',
    ],
  },
  {
    title: 'Databases & data',
    description: 'Designing, querying and protecting structured data.',
    items: [
      'PostgreSQL',
      'MySQL',
      'Supabase',
      'Prisma',
      'Knex migrations',
      'Row Level Security',
      'Data modelling',
    ],
  },
  {
    title: 'Robotics & electronics',
    description: 'Hands-on builds with microcontrollers and sensors.',
    items: [
      'Arduino (C/C++)',
      'ESP32',
      'Ultrasonic & RFID sensors',
      'Motor drivers & servos',
      'IoT sensors',
      'Circuit wiring',
    ],
  },
  {
    title: 'Help desk & end-user support',
    description: 'Day-to-day support that keeps people productive.',
    items: [
      'Helpdesk support',
      'Remote desktop support',
      'Hardware troubleshooting',
      'Windows 10 / 11',
      'Ubuntu Linux',
      'Backup & recovery',
    ],
  },
  {
    title: 'Client services & communication',
    description: 'Looking after the person, not just the problem.',
    items: [
      'User-focused support',
      'Technical communication',
      'Clear written replies',
      'Setting expectations',
      'User onboarding',
      'How-to guides',
    ],
  },
  {
    title: 'Microsoft 365 & identity',
    description: 'Workplace collaboration tools and user accounts.',
    items: [
      'Microsoft 365',
      'Microsoft Teams',
      'Outlook & SharePoint',
      'Active Directory',
      'Role-based access control',
    ],
  },
  {
    title: 'Networking & security',
    description: 'Foundational network setup, access control and reliability.',
    items: [
      'TCP/IP',
      'LAN setup',
      'Network diagnostics',
      'Printer configuration',
      'Access control',
      'Firewall fundamentals',
      'Antivirus tools',
      'Cloudflare DNS & tunnels',
    ],
  },
  {
    title: 'Ways of working',
    description: 'How I approach problems and people.',
    items: [
      'Problem-solving',
      'Technical documentation',
      'Git & GitHub',
      'Agile methodology',
      'Independent working',
      'Team collaboration',
    ],
  },
]

export const projects: Project[] = [
  {
    name: 'MediCrest & MediFind',
    type: 'Telemedicine & online pharmacy',
    category: 'app',
    description:
      'Video consultations, safe e-prescribing with interaction, allergy and dose checks, an AI symptom checker and MediFind, an online pharmacy with stock, prices and delivery. Patients pay with EcoCash through Paynow, and it ships as Android and iOS apps.',
    stack: ['React 19', 'Express', 'PostgreSQL', 'Socket.io', 'Paynow', 'Gemini AI', 'Capacitor'],
    link: 'https://medicrest.vercel.app',
    linkLabel: 'Live demo',
    image: '/projects/medicrest.jpg',
    imageAlt: 'Screenshot of the MediCrest home page: See a doctor today, from anywhere in Zimbabwe',
    note: 'Live demo',
    featured: true,
  },
  {
    name: 'Crestline SmartHR',
    type: 'HR & payroll SaaS',
    category: 'app',
    description:
      'Multi-company HR and payroll for Zimbabwe: employees, leave, attendance, loans and expense claims, with a payroll engine for PAYE, AIDS Levy and NSSA in USD and ZiG, PDF payslips and approval workflows. In production on its own domain.',
    stack: ['React 18', 'TypeScript', 'Django 5', 'DRF', 'PostgreSQL', 'Celery', 'PWA'],
    link: 'https://hr.crestlinesystems.co.zw',
    linkLabel: 'Visit app',
    image: '/projects/smarthr.jpg',
    imageAlt: 'Screenshot of Crestline SmartHR: Simplify HR. Get Payroll Right. with a sample payslip',
    note: 'In production',
    featured: true,
  },
  {
    name: 'AfriGenius STEM Academy',
    type: 'Robotics academy platform',
    category: 'app',
    description:
      'Public website plus a portal with a workspace for each role: students, coaches, school leads and admins. It handles registers, attendance, fee payments, expenses with receipts, weekly reports, lessons, certificates with public verification, and a kit shop.',
    stack: ['React 19', 'TypeScript', 'Supabase', 'PostgreSQL RLS', 'Storage'],
    link: 'https://afrigenus.vercel.app',
    linkLabel: 'Visit site',
    image: '/projects/afrigenius-app.jpg',
    imageAlt: 'Screenshot of the AfriGenius site: Robotics and coding lessons where kids build the robot themselves',
    note: 'Live platform',
    featured: true,
  },
  {
    name: 'ARGOM Group',
    type: 'Corporate site & admin dashboard',
    category: 'website',
    description:
      'Corporate platform for a group with minerals, agriculture and schools divisions: public site, careers with CV uploads, enquiry and farm-planning forms, and a role-based admin dashboard with server-side permission checks.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Zod'],
    link: 'https://argom-group.vercel.app',
    linkLabel: 'Visit site',
    image: '/projects/argom.jpg',
    imageAlt: 'Screenshot of the ARGOM Group home page: Building Industries. Shaping Generations.',
    note: 'Live website',
  },
  {
    name: 'Zimbabwe Youth Pathways',
    type: 'Skills & jobs platform',
    category: 'app',
    description:
      'Connects young Zimbabweans with training, verified Skills Passports and real work opportunities, with separate accounts for young people, employers and training providers, skills assessments and email sign-in codes.',
    stack: ['JavaScript', 'Supabase', 'PostgreSQL', 'Auth', 'Realtime'],
    image: '/projects/youth-pathways.jpg',
    imageAlt: 'Screenshot of Zimbabwe Youth Pathways: Your Skills. Real Opportunities.',
    note: 'Built · launching soon',
  },
  {
    name: 'MediPrescribe & MediScribe',
    type: 'Healthcare platforms',
    category: 'app',
    description:
      'E-prescription and telemedicine platforms with role-based access, patient records, audit trails, JWT authentication and AI-assisted drug interaction checks.',
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'JWT', 'AI integration'],
    link: 'https://eprescribe.netlify.app',
    linkLabel: 'Live demo',
    repo: 'https://github.com/Ekeneji21/Mediscribe-',
    repoLabel: 'GitHub',
    image: '/projects/mediprescribe.jpg',
    imageAlt: 'Screenshot of the MediPrescribe patient dashboard',
    note: 'Live demo',
  },
  {
    name: 'Crestline Systems',
    type: 'Software & IT services website',
    category: 'website',
    description:
      'A Zimbabwe-focused software and IT services website covering business applications, web development, AI, networking and support services.',
    stack: ['Next.js', 'Vercel', 'Cloudflare DNS'],
    link: 'https://crestlinesystems.co.zw',
    linkLabel: 'Visit site',
    image: '/projects/crestline-site.png',
    imageAlt: 'Crestline Systems website preview',
    note: 'Live website',
  },
  {
    name: 'AI-Based Credit Scoring System',
    type: 'Data-driven application',
    category: 'app',
    description:
      'A credit assessment application using data-driven scoring algorithms and structured database design.',
    stack: ['Python', 'PostgreSQL'],
    link: 'https://credit-score-lilac.vercel.app',
    linkLabel: 'Live demo',
    image: '/projects/credit-scoring-live.png',
    imageAlt: 'Screenshot of the Pamoja AI credit scoring dashboard',
    note: 'Live demo',
  },
  {
    name: 'GreenToken',
    type: 'Environmental technology',
    category: 'app',
    description:
      'A carbon credit platform for issuing and tracking credits, with reporting for environmental impact analytics.',
    stack: ['React.js', 'Node.js'],
    link: 'https://apexmountaintechnologies.netlify.app',
    linkLabel: 'Live demo',
    image: '/projects/greentoken-live.png',
    imageAlt: 'Screenshot of the GreenToken sign-in page',
    note: 'Live demo',
  },
  {
    name: 'CrestMart',
    type: 'Zimbabwe-focused marketplace',
    category: 'app',
    description:
      'A marketplace prototype with product search, categories, cart and checkout flows, delivery zones, gift orders and seller pages.',
    stack: ['React', 'JavaScript', 'React Router'],
    repo: 'https://github.com/Ekeneji21/crestmart',
    repoLabel: 'GitHub',
    image: '/projects/crestmart-live.png',
    imageAlt: 'Screenshot of the CrestMart storefront',
    note: 'Open source',
  },
  {
    name: 'AgriSense Zimbabwe',
    type: 'Agriculture dashboard',
    category: 'app',
    description:
      'A smart agriculture dashboard with crop health, weather, disease detection, advisory and marketplace screens.',
    stack: ['React', 'Dashboard UI', 'Agriculture technology'],
    link: 'https://crestlinesystems.co.zw/agrisense',
    linkLabel: 'View project',
    image: '/projects/agrisense.jpg',
    imageAlt: 'Screenshot of the AgriSense Zimbabwe farmer dashboard',
    note: 'Featured on Crestline Systems',
  },
  {
    name: 'New Dream Glass & Aluminium',
    type: 'Business website',
    category: 'website',
    description:
      'A live website for a glass and aluminium business on its own domain, showcasing entrance doors, windows, shopfronts and partition work, with quote requests.',
    stack: ['React', 'Vite', 'Custom domain & DNS'],
    link: 'https://newdreamglass.co.zw',
    linkLabel: 'Visit site',
    image: '/projects/new-dream-site.jpg',
    imageAlt: 'Screenshot of the New Dream Glass & Aluminium website',
    note: 'Live website',
  },
  {
    // The live domain returned 404 when last checked, so the card has no outbound link.
    name: 'Titfaz Construction',
    type: 'Construction website',
    category: 'website',
    description:
      'A website for a Zimbabwean construction company, presenting its services and completed projects.',
    stack: ['Business website', 'Responsive design'],
    image: '/projects/titfaz-project-cover.svg',
    imageAlt: 'Illustrated cover for the Titfaz Construction website',
    note: 'Client website',
  },
]

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'app', label: 'Applications' },
  { id: 'website', label: 'Websites' },
]

export const roleGroups = [
  {
    title: 'Software engineering',
    roles: [
      'Remote software engineer',
      'Full stack developer (React / Node / Django)',
      'Frontend developer (React, Next.js)',
      'AI integration developer',
      'Technical support engineer for SaaS apps',
      'Freelance web apps, websites & maintenance',
    ],
  },
  {
    title: 'IT support & client services',
    roles: [
      'Remote help desk / service desk analyst',
      'IT support technician',
      'Client services & customer support',
      'Technical support specialist',
      'Microsoft 365 & desktop support',
      'Junior systems or network support',
    ],
  },
  {
    title: 'Robotics & STEM',
    roles: ['Online robotics & coding instructor', 'STEM curriculum & EdTech developer'],
  },
]

export const coursework = [
  'Operating systems',
  'Networking & data communications',
  'Database systems',
  'Software design & architecture',
  'Web and mobile application development',
  'Object-oriented programming',
  'Software project management',
  'Human-computer interaction',
]

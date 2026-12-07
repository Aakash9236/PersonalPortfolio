export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  sortOrder: number;
  overview: string;
  problemStatement: string;
  solution: string;
  architecture: string;
  techStack: string[];
  features: string[];
  contributions: string[];
  challenges: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
  screenshots: string[];
  videos: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  metrics?: Record<string, string> | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExperienceRecord {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  overview: string;
  responsibilities: string[];
  technologies: string[];
  architecture: string;
  contribution: string;
  challenges: string;
  solutions: string;
  businessImpact: string;
  sortOrder: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPostRecord {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  coverImage?: string | null;
  readTime: string;
  published: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface ResumeRecord {
  id: string;
  title: string;
  fileUrl: string;
  fileName: string;
  downloads: number;
  updatedAt: string;
}

export interface ContactRecord {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  subject?: string | null;
  message: string;
  status: string;
  createdAt: string;
}

export interface AnalyticsRecord {
  id: string;
  type: string;
  path: string;
  target?: string | null;
  referrer?: string | null;
  userAgent?: string | null;
  createdAt: string;
}

const now = new Date().toISOString();

export const defaultProjects: ProjectRecord[] = [
  {
    id: 'proj-sports-booking',
    slug: 'sports-booking-platform',
    title: 'Sports Booking Platform',
    subtitle: 'Flagship Real-Time Turf, Court & Tournament Reservation Ecosystem',
    category: 'Flagship Production Platform',
    featured: true,
    sortOrder: 1,
    overview:
      'A multi-role mobile and web platform connecting players, venue owners, and facility managers for real-time sports court discovery, dynamic slot locking, split payments, and automated match notifications.',
    problemStatement:
      'Local sports arenas relied on phone calls and manual registers, causing double-bookings during peak evening hours, high no-show rates, and fragmented payment reconciliation.',
    solution:
      'Engineered an end-to-end reservation engine with optimistic slot locking, geo-radius venue search via Google Maps, automated payment gateway webhooks, and instant push confirmations.',
    architecture:
      'Flutter Mobile Clients & React Admin Console -> REST API Gateway (JWT + RBAC) -> Node.js/Express & Go Micro-handlers -> PostgreSQL Transactional Slot Ledger + Firebase FCM Push Pipeline',
    techStack: [
      'Flutter',
      'React.js',
      'Go',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Google Maps API',
      'Payment Gateway',
      'Firebase FCM',
      'RBAC',
    ],
    features: [
      'Real-time geo-located venue discovery with interactive Google Maps clusters & distance filtering',
      'Atomic time-slot reservation with 5-minute checkout lock to eliminate double-bookings',
      'Integrated payment gateway with webhook signature verification, refunds, and split settlement tracking',
      'Role-Based Access Control (Player, Venue Manager, Super Admin) with granular facility permissions',
      'Automated Firebase push notifications for slot reminders, rain cancellations, and booking receipts',
    ],
    contributions: [
      'Architected the cross-platform Flutter client UI, state management, and real-time slot availability grid',
      'Implemented Google Maps SDK integration with custom venue pins, travel-time estimates, and deep-link navigation',
      'Built idempotent payment checkout & webhook verification endpoints preventing duplicate charge states',
      'Designed RBAC middleware and venue analytics endpoints in PostgreSQL for peak-hour utilization tracking',
    ],
    challenges: [
      'Concurrent booking collisions when two users tapped the same 7 PM turf slot within milliseconds',
      'Handling dropped mobile network connections between payment capture and booking confirmation',
    ],
    lessonsLearned: [
      'Database-level unique constraints combined with short-lived reservation locks are non-negotiable for booking integrity',
      'Idempotency keys and server-side payment webhooks must be the single source of truth over client callbacks',
    ],
    futureImprovements: [
      'AI-driven dynamic off-peak pricing recommendations for venue partners',
      'Live WebSocket matchmaking lobby for solo players looking to join open turf games',
    ],
    screenshots: ['mockup://sports-home', 'mockup://sports-slots', 'mockup://sports-checkout'],
    videos: ['demo://sports-booking-flow'],
    liveUrl: 'https://github.com/Aakash9236',
    githubUrl: 'https://github.com/Aakash9236',
    metrics: {
      'Slot Lock Accuracy': '99.98%',
      'Checkout Latency': '< 320ms',
      'User Roles': '3 RBAC Tiers',
      'Production Status': 'Live & Active',
    },
    published: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'proj-knpis',
    slug: 'knpis-school-management-system',
    title: 'KNPIS (School Management System)',
    subtitle: 'Full-Scale Institutional ERP for Academics, Fees, Attendance & Parent Comms',
    category: 'Enterprise EdTech ERP',
    featured: false,
    sortOrder: 2,
    overview:
      'Production-grade school management suite uniting school administrators, teachers, parents, and students with automated attendance, fee billing, exam reporting, and instant announcements.',
    problemStatement:
      'School operations suffered from disconnected spreadsheets for fee collection, paper attendance registers, and delayed parent communication for notices and report cards.',
    solution:
      'Delivered a unified mobile + web ERP powered by strict RBAC, automated fee payment links, real-time attendance sync, and segmented push notifications.',
    architecture:
      'Flutter Parent/Teacher Apps + React Admin Web -> Express REST APIs -> PostgreSQL Relational Academic Schema -> Firebase Cloud Messaging',
    techStack: [
      'Flutter',
      'React.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Firebase',
      'Payment Gateway',
      'RBAC',
    ],
    features: [
      'Multi-role portals for Principal, Teachers, Accountants, Parents, and Students',
      'One-tap classroom attendance with instant absent alerts dispatched to parent devices via FCM',
      'Online fee installments, receipt PDF generation, and payment reconciliation dashboard',
      'Homework, timetable, and exam gradebook workflows with offline-friendly caching',
    ],
    contributions: [
      'Developed core Flutter modules for attendance marking, parent fee portal, and notice feeds',
      'Collaborated directly with school stakeholders for requirement gathering and live rollout support',
      'Resolved production edge cases around academic year promotion and multi-child parent accounts',
    ],
    challenges: [
      'Morning attendance spikes across 40+ classrooms creating concurrent write bursts at 8:30 AM',
      'Supporting complex fee concession rules and partial installment calculations accurately',
    ],
    lessonsLearned: [
      'Batching classroom attendance submissions reduced server write contention significantly',
      'Early stakeholder walkthroughs catch domain-specific billing rules before code freeze',
    ],
    futureImprovements: [
      'Live school bus GPS telemetry stream for parents',
      'Automated WhatsApp & SMS fallback for critical emergency alerts',
    ],
    screenshots: ['mockup://knpis-dashboard', 'mockup://knpis-attendance'],
    videos: [],
    liveUrl: 'https://github.com/Aakash9236',
    githubUrl: 'https://github.com/Aakash9236',
    metrics: {
      'Modules Shipped': '12+ Core Modules',
      'Notification Delivery': 'Real-Time FCM',
      'Access Tiers': '5 Institutional Roles',
    },
    published: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'proj-hrms',
    slug: 'hrms-biometric-workforce-suite',
    title: 'HRMS (Workforce & Biometric Attendance Suite)',
    subtitle: 'Face-Verified Attendance, Geo-Fenced Check-Ins & Leave Management Platform',
    category: 'Enterprise HR SaaS',
    featured: false,
    sortOrder: 3,
    overview:
      'An enterprise Human Resource Management System featuring on-device face detection & verification, geo-fenced check-ins, leave approvals, and payroll-ready timesheet exports.',
    problemStatement:
      'Distributed field and office teams struggled with proxy check-ins and inaccurate manual timesheets across remote client sites.',
    solution:
      'Built a tamper-resistant check-in pipeline combining live camera face detection, facial embedding verification, and Google Maps geo-fence boundary checks.',
    architecture:
      'React Native / Flutter Mobile Client (On-Device Face Detection) -> Secure REST API -> Face Verification Service + PostgreSQL Audit Logs',
    techStack: [
      'Flutter',
      'React Native',
      'Face Detection',
      'Face Verification',
      'Google Maps API',
      'Node.js',
      'PostgreSQL',
      'RBAC',
    ],
    features: [
      'Real-time camera face detection with liveness/angle guidance before capturing verification frame',
      'GPS geo-fenced office & field site validation via Google Maps geofencing',
      'Multi-level leave approval workflows, shift rosters, and holiday calendars',
      'HR admin portal for employee onboarding, attendance anomaly flags, and monthly export',
    ],
    contributions: [
      'Integrated mobile face detection & verification flow reducing false rejections in low light',
      'Implemented geo-fence radius validation and location spoofing guardrails',
      'Built leave request workflows, push approval alerts, and production bug fixes',
    ],
    challenges: [
      'Balancing facial verification accuracy across varied Android camera sensors and lighting conditions',
      'Preventing mock GPS apps from bypassing field attendance boundaries',
    ],
    lessonsLearned: [
      'Guided frame quality checks (lighting, centering) on the client dramatically improve verification match rates',
      'Audit trails with timestamped metadata make HR dispute resolution effortless',
    ],
    futureImprovements: [
      'Automated shift-swap marketplace with manager auto-approval rules',
      'Direct payroll tax & statutory deduction engine',
    ],
    screenshots: ['mockup://hrms-face', 'mockup://hrms-geo'],
    videos: [],
    liveUrl: 'https://github.com/Aakash9236',
    githubUrl: 'https://github.com/Aakash9236',
    metrics: {
      'Verification Pipeline': 'Face + Geo-Fence',
      'Proxy Prevention': 'Biometric Lock',
      'Platform': 'iOS, Android & Web',
    },
    published: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'proj-rotary-club',
    slug: 'rotary-club-community-platform',
    title: 'Rotary Club',
    subtitle: 'Member Directory, Event Ticketing, Donations & Push Engagement App',
    category: 'Community & Civic Platform',
    featured: false,
    sortOrder: 4,
    overview:
      'A dedicated digital hub for Rotary Club chapters enabling verified member networking, charity event RSVPs, online donations, and real-time community broadcasts.',
    problemStatement:
      'Chapter leaders relied on fragmented chat groups to coordinate charity drives, track event attendance, and collect member dues.',
    solution:
      'Delivered a structured mobile community platform with searchable member directories, payment-integrated event registrations, and push-driven engagement.',
    architecture:
      'Flutter Mobile App -> Express REST APIs + JWT -> PostgreSQL Member Ledger -> Payment Gateway & Firebase FCM',
    techStack: [
      'Flutter',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Firebase',
      'Payment Gateway',
      'REST APIs',
    ],
    features: [
      'Verified member directory with committee roles, business tags, and direct contact actions',
      'Charity drive & event management with QR check-ins and payment gateway donations',
      'Targeted push notifications by chapter committee and upcoming event reminders',
      'Photo galleries and impact reports for completed community service initiatives',
    ],
    contributions: [
      'Owned end-to-end feature implementation from client requirement calls to store-ready builds',
      'Integrated payment workflows for membership renewals and charitable event passes',
      'Maintained production reliability with rapid hotfixes during live chapter events',
    ],
    challenges: [
      'Designing an ultra-intuitive UI accessible to non-technical senior club members',
    ],
    lessonsLearned: [
      'Typography clarity, generous tap targets, and concise onboarding matter more than dense UI',
    ],
    futureImprovements: [
      'Cross-chapter inter-club event discovery and volunteer hour leaderboards',
    ],
    screenshots: ['mockup://rotary-events'],
    videos: [],
    liveUrl: 'https://github.com/Aakash9236',
    githubUrl: 'https://github.com/Aakash9236',
    metrics: {
      'Engagement': 'FCM Event Alerts',
      'Payments': 'Dues & Donations',
    },
    published: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'proj-homehive',
    slug: 'homehive-property-services-platform',
    title: 'HomeHive',
    subtitle: 'Smart Residential & Property Discovery, Service Requests & Resident Portal',
    category: 'PropTech Mobile & Web',
    featured: false,
    sortOrder: 5,
    overview:
      'A modern PropTech platform connecting property seekers, residents, and facility managers through map-first discovery, verified listings, maintenance ticketing, and digital payments.',
    problemStatement:
      'Residents and prospective tenants faced opaque property details, slow maintenance resolution, and manual rent/service payment follow-ups.',
    solution:
      'Built an interactive map-driven discovery interface paired with resident service workflows, real-time ticket updates, and secure online billing.',
    architecture:
      'React Native / React.js Clients -> Go & Node.js REST Services -> PostgreSQL + Google Maps + Firebase',
    techStack: [
      'React Native',
      'React.js',
      'Go',
      'Node.js',
      'PostgreSQL',
      'Google Maps API',
      'Firebase',
      'RBAC',
    ],
    features: [
      'Map-first property & neighborhood exploration with custom amenity markers',
      'Resident maintenance ticket lifecycle with photo attachments and status notifications',
      'Role-based views for Tenants, Property Owners, and Maintenance Staff',
      'Recurring service fee tracking and digital invoice history',
    ],
    contributions: [
      'Built responsive mobile screens and interactive Google Maps property filter views',
      'Collaborated on REST API contracts, RBAC permissions, and real-time push alerts',
      'Resolved UI performance bottlenecks in image-heavy property carousels',
    ],
    challenges: [
      'Keeping map marker clustering smooth while applying multiple live price and amenity filters',
    ],
    lessonsLearned: [
      'Debouncing viewport queries and caching geo-bounds keeps map interactions consistently at 60 FPS',
    ],
    futureImprovements: [
      'Virtual 3D walkthrough embeds and smart-lock visitor pass generation',
    ],
    screenshots: ['mockup://homehive-map'],
    videos: [],
    liveUrl: 'https://github.com/Aakash9236',
    githubUrl: 'https://github.com/Aakash9236',
    metrics: {
      'Map UX': '60 FPS Clustered Pins',
      'Workflow': 'Ticket + Billing',
    },
    published: true,
    createdAt: now,
    updatedAt: now,
  },
];

export const defaultExperiences: ExperienceRecord[] = [
  {
    id: 'exp-sde-production',
    company: 'Production Software Engineering',
    role: 'Software Development Engineer (Full-Stack & Mobile)',
    period: '2025 — Present (1+ Years Production)',
    location: 'Greater Noida / Remote',
    overview:
      'Led full-lifecycle engineering across 5+ production mobile and web products spanning SportsTech, EdTech (KNPIS), Enterprise HR (HRMS), PropTech (HomeHive), and Community platforms (Rotary Club).',
    responsibilities: [
      'Architected and shipped production cross-platform mobile apps in Flutter and React Native alongside React.js admin dashboards',
      'Developed scalable REST APIs using Node.js/Express.js and Go with PostgreSQL relational data modeling and RBAC security',
      'Integrated third-party ecosystems including Google Maps SDK, Payment Gateways, Firebase FCM Push Notifications, and Biometric Face Detection/Verification',
      'Owned direct client communication, requirement gathering, sprint estimation, QA verification, and post-launch production support',
    ],
    technologies: [
      'Flutter',
      'React Native',
      'React.js',
      'Go',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Firebase',
      'Google Maps',
      'Face Verification',
      'Payment Gateways',
    ],
    architecture:
      'Designed clean multi-tier architectures separating cross-platform clients, stateless JWT/RBAC API layers, transactional PostgreSQL ledgers, and event-driven FCM notification workers.',
    contribution:
      'Delivered core flagship modules end-to-end—most notably the Sports Booking Platform checkout & slot-locking engine and HRMS face-verified geo-attendance.',
    challenges:
      'Managing tight client release cycles across multiple concurrent production codebases while maintaining zero regression on live payment and attendance workflows.',
    solutions:
      'Standardized reusable API client layers, defensive server-side validation, idempotent webhook handlers, and structured release smoke-testing checklists.',
    businessImpact:
      'Replaced error-prone manual registers across sports venues, schools, and enterprises with reliable, real-time digital operations serving thousands of daily interactions.',
    sortOrder: 1,
    published: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'exp-mobile-fullstack-foundation',
    company: 'B.Tech Computer Science & Engineering Projects',
    role: 'Mobile & Web Systems Developer',
    period: '2021 — 2025',
    location: 'Dronacharya Group Of Institutions, Greater Noida',
    overview:
      'Built strong computer science fundamentals in Data Structures, DBMS, OS, and Android/Web engineering (SGPA 7.64/10.0), transitioning rapidly into production-ready mobile and backend systems.',
    responsibilities: [
      'Engineered native Android applications using Java, Kotlin, XML, RecyclerView, and RESTful public APIs',
      'Progressed from native mobile UI into cross-platform Flutter, React Native, React.js, and backend services in Node.js, Go, and PostgreSQL',
      'Participated in technical problem solving, schema design, and full-stack prototype-to-production transitions',
    ],
    technologies: ['Java', 'Kotlin', 'XML', 'SQL', 'Firebase', 'JavaScript', 'HTML5', 'CSS3'],
    architecture:
      'Applied MVC/MVVM separation in Android and clean REST client-server patterns for real-time data synchronization.',
    contribution:
      'Built foundational Android apps (Contact Management System, Crypto Rate Tracker, Recipe Discovery) that cemented mobile UX instincts.',
    challenges:
      'Bridging academic theory with the concurrency, authentication, and reliability constraints of real-world multi-user apps.',
    solutions:
      'Invested heavily in hands-on backend engineering with PostgreSQL, JWT security, and Go/Node.js APIs.',
    businessImpact:
      'Enabled seamless transition into a production SDE role shipping multi-platform client software from day one.',
    sortOrder: 2,
    published: true,
    createdAt: now,
    updatedAt: now,
  },
];

export const defaultBlogs: BlogPostRecord[] = [
  {
    id: 'blog-slot-locking',
    slug: 'preventing-double-bookings-in-sports-platforms',
    title: 'Preventing Double-Bookings at Peak Hours: Atomic Slot Locking with PostgreSQL & Go',
    excerpt:
      'How we engineered a sub-second reservation lock and idempotent payment webhook pipeline for a live multi-venue Sports Booking Platform.',
    content: `When two players tap the exact same 7:00 PM turf slot within milliseconds of each other, naive "check-then-insert" backend code fails catastrophically.

In our Sports Booking Platform, we solved this with a three-layer defense:

1. **Short-Lived Pending Locks in PostgreSQL**: Before opening the payment gateway sheet, the API creates a \`PENDING_HOLD\` row with a 5-minute TTL backed by a partial unique index on \`(venue_id, court_id, slot_start)\` where status is \`CONFIRMED\` or unexpired \`PENDING_HOLD\`.
2. **Idempotent Payment Webhooks**: Mobile networks drop constantly during UPI/card redirects. Instead of trusting the client success callback, our Go/Node webhook handler verifies the gateway signature and transitions the lock atomically inside a database transaction.
3. **Automatic Expiry Sweeper**: Unpaid holds automatically release back into the live pool, pushing real-time availability updates to browsing clients.`,
    tags: ['PostgreSQL', 'Go', 'Architecture', 'Payments'],
    coverImage: null,
    readTime: '6 min read',
    published: true,
    views: 142,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'blog-face-geo-hrms',
    slug: 'combining-face-verification-and-geofencing-in-hrms',
    title: 'Engineering Tamper-Resistant Mobile Attendance: Face Verification + Geo-Fencing',
    excerpt:
      'Lessons from building biometric check-in pipelines across diverse Android devices in an enterprise HRMS.',
    content: `Proxy check-ins and GPS spoofing are the two hardest edge cases in enterprise field-force HRMS apps.

To keep UX fast (< 3 seconds per check-in) without compromising security, we designed a two-stage verification flow:

- **On-Device Quality Gate**: Before hitting the server, the mobile camera pipeline validates face alignment, minimum bounding-box coverage, and single-face presence—eliminating blurry uploads and wasted bandwidth.
- **Server Verification + Geo-Fence Cross-Check**: The payload combines the verified facial match score with fused GPS coordinates, mock-location heuristics, and RBAC shift windows stored in PostgreSQL.`,
    tags: ['Flutter', 'React Native', 'Face Detection', 'Google Maps'],
    coverImage: null,
    readTime: '5 min read',
    published: true,
    views: 98,
    createdAt: now,
    updatedAt: now,
  },
];

export const defaultResume: ResumeRecord = {
  id: 'active-resume',
  title: 'Aakash Kumar Gupta — Software Development Engineer Resume',
  fileUrl: '/api/resume/download',
  fileName: 'Aakash_Kumar_Gupta_SDE_Resume.pdf',
  downloads: 0,
  updatedAt: now,
};

// All content mirrors the CV. Edit here to update the whole site.

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

const CV_ID = "1evLbSPrZdb4IKjsPAWE_IbuGHNQezZaS";

export const profile = {
  name: "MD. Nazmus Sadat Numan",
  shortName: "Sadat Numan",
  role: "Associate Software Engineer",
  company: "Byte Innovations",
  companyUrl: "https://www.b-innovations.com/",
  location: "Bashundhara R/A, Dhaka, Bangladesh",
  email: "nazmussadatnuman92@gmail.com",
  phone: "+880 1724-972425",
  phoneHref: "tel:+8801724972425",
  github: "https://github.com/sadatnuman",
  linkedin: "https://www.linkedin.com/in/nazmussadatnuman/",
  facebook: "https://www.facebook.com/nazmussadatnuman",
  instagram: "https://www.instagram.com/nazmussadatnuman/",
  x: "https://x.com/sadat_numan2003",
  whatsapp: "https://wa.me/8801724972425",
  whatsappLabel: "+880 1724-972425",
  cvId: CV_ID,
  cvView: `https://drive.google.com/file/d/${CV_ID}/view?usp=sharing`,
  cvDownload: `https://drive.google.com/uc?export=download&id=${CV_ID}`,
  photo: "/images/numan.webp",
  summary:
    "Software Engineer and final-year BSc Computer Science and Engineering student at American International University-Bangladesh, majoring in Software Engineering (CGPA 3.68/4.00). During a three-month internship at Byte Innovations, designed, built and deployed the Expert ATS recruitment platform, redesigned and extended the SHOCHOL HR system, implemented the company website and the Expert POS landing page, and started an EV charging app. Skilled in full-stack web development, REST APIs, relational and document databases, and deployment, with academic research in reinforcement learning and requirements engineering.",
};

export const description =
  "MD. Nazmus Sadat Numan is an Associate Software Engineer at Byte Innovations in Dhaka, Bangladesh. He built and deployed Expert ATS, extended SHOCHOL HRMS, and works across Next.js, NestJS, Laravel, PostgreSQL and MongoDB.";

export type Project = {
  slug: string;
  /** One sentence used for the card, meta description and AI answers. */
  summary: string;
  role: string;
  context: string;
  year?: string;
  kind: "work" | "academic";
  schemaType: "SoftwareApplication" | "WebSite" | "SoftwareSourceCode";
  /** Detail sections shown on the project page. */
  features?: { title: string; items: string[] }[];
  title: string;
  category: string;
  highlights: string[];
  status?: string;
  links: { label: string; href: string }[];
  tech: string[];
  points: string[];
  image?: { src: string; alt: string; width: number; height: number };
};

export const roles = [
  {
    title: "Associate Software Engineer",
    company: "Byte Innovations",
    place: "Dhaka, Bangladesh",
    period: "December 2026 – Present",
    start: "2026-12",
    current: true,
  },
  {
    title: "Software Engineering Intern",
    company: "Byte Innovations",
    place: "Dhaka, Bangladesh",
    period: "1 September 2026 – 30 November 2026 (3-month internship)",
    start: "2026-09",
    end: "2026-11",
    current: false,
  },
];

export const workProjects: Project[] = [
  {
    slug: "expert-ats",
    summary:
      "Expert ATS is a recruitment platform for companies in Bangladesh that MD. Nazmus Sadat Numan designed, built and deployed at Byte Innovations; it went live on 10 November 2026.",
    role: "Full-stack engineer, from design to deployment",
    context: "Byte Innovations product",
    year: "2026",
    kind: "work",
    schemaType: "SoftwareApplication",
    features: [
      {
        title: "What the product does",
        items: [
          "Branded career pages and a public job board, with source tracking for LinkedIn, Bdjobs, Facebook and referrals.",
          "A hiring pipeline board where recruiters move candidates between stages, with interview panels and scorecards.",
          "AI-assisted CV reading that scores CVs against a rubric and points to the matching lines; recruiters make every shortlist, reject and hire decision.",
          "Interview scheduling, online assessments and collected feedback.",
          "Offers and onboarding with approvals and onboarding tasks for new hires.",
          "Funnel, time-to-hire and source reports.",
          "English and Bangla, salaries in Taka, and local fields such as CGPA and district.",
        ],
      },
      {
        title: "Engineering and delivery",
        items: [
          "Next.js, React and TypeScript frontend with Tailwind CSS; NestJS API with PostgreSQL and Prisma.",
          "Google Gemini for AI-assisted CV reading and advisory candidate matching.",
          "Jenkins pipeline, Cloudflare and DigitalOcean; deployed and taken live by me.",
        ],
      },
    ],
    category: "Professional · Live",
    highlights: ["Recruitment Platform", "English & Bangla", "AI-assisted CV Reading", "Self-deployed"],
    title: "Expert ATS",
    status: "Live",
    links: [{ label: "expertats.com", href: "https://www.expertats.com/" }],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Google Gemini",
      "Jenkins",
      "Cloudflare",
      "DigitalOcean",
    ],
    points: [
      "Designed and built the whole recruitment platform for companies in Bangladesh: career pages, a public job board, hiring pipeline, interviews, offers and onboarding, in English and Bangla.",
      "Added AI-assisted CV reading and advisory candidate matching in which recruiters make every decision; deployed the product myself and took it live on 10 November 2026.",
    ],
    image: {
      src: "/images/expert-ats-dark.webp",
      alt: "Expert ATS homepage in night mode: applicant tracking system and recruitment software built for Bangladesh",
      width: 2400,
      height: 1260,
    },
  },
  {
    slug: "shochol-hrms",
    summary:
      "SHOCHOL HRMS is Byte Innovations' HR system for growing companies; Sadat Numan redesigned it and extended it for many client companies, adding attendance, leave, payroll with Bangladesh income tax and certificates.",
    role: "Full-stack engineer, redesign and extension",
    context: "Byte Innovations product",
    year: "2026",
    kind: "work",
    schemaType: "SoftwareApplication",
    features: [
      {
        title: "What I added",
        items: [
          "Client onboarding so the system serves many client companies.",
          "Office, hybrid and remote attendance with a location check.",
          "A multi-step leave workflow with approvals.",
          "Payroll with Bangladesh income-tax calculation, payslips and Excel import.",
          "Certificate requests that produce branded PDFs, and email notifications.",
        ],
      },
      {
        title: "What the product offers",
        items: [
          "Staff clock in from any phone within a set office radius, with daily records and monthly reports.",
          "Leave requests, manager approvals and live balances, including half-day leave.",
          "Monthly salary calculation with deductions, slab-based income tax and payslip PDFs.",
          "Employment, visa and experience letters issued as PDFs once approved.",
          "Employee records, role-based access, self-service and announcements.",
        ],
      },
    ],
    category: "Professional · Redesign & Extension",
    highlights: ["Multi-company HRMS", "Location-checked Attendance", "Payroll & Income Tax", "Branded PDFs"],
    title: "SHOCHOL HRMS",
    status: "Redesign and extension",
    links: [{ label: "shochol.xyz", href: "https://shochol.xyz/" }],
    tech: ["Laravel", "PHP", "Vue 3", "TypeScript", "Inertia.js", "Tailwind CSS", "MySQL", "Docker"],
    points: [
      "Redesigned an existing HR system and extended it for many client companies, with client onboarding, office, hybrid and remote attendance with a location check, and a multi-step leave workflow.",
      "Built payroll with Bangladesh income-tax calculation, payslips, Excel import, certificate requests with branded PDFs, and email notifications.",
    ],
    image: {
      src: "/images/shochol.webp",
      alt: "SHOCHOL HRMS by Byte Innovations: a simpler way to a stronger workplace",
      width: 1400,
      height: 559,
    },
  },
  {
    slug: "byte-innovations-website",
    summary:
      "The Byte Innovations corporate website, implemented by Sadat Numan from the UI/UX team's Figma designs, with live job listings, CV uploads, contact forms, Google Analytics and SEO.",
    role: "Web developer, Figma to production",
    context: "Byte Innovations company website",
    year: "2026",
    kind: "work",
    schemaType: "WebSite",
    features: [
      {
        title: "What I built",
        items: [
          "The full responsive website from Figma: home, services, products, contact and career pages.",
          "Live job listings stored in MongoDB Atlas, and career applications with CV upload.",
          "Validated contact forms that deliver enquiries to the company by email through Nodemailer.",
          "Google Analytics and on-page SEO; deployed on Vercel.",
        ],
      },
    ],
    category: "Professional · Live",
    highlights: ["Figma to Code", "Career Portal", "CV Uploads", "Google Analytics & SEO"],
    title: "Byte Innovations corporate website",
    status: "Live",
    links: [{ label: "b-innovations.com", href: "https://www.b-innovations.com/" }],
    tech: ["Next.js", "React", "JavaScript", "Tailwind CSS", "MongoDB Atlas", "Nodemailer", "Vercel"],
    points: [
      "Implemented the full responsive website from the UI/UX team’s Figma designs, including service, product, contact and career pages, Google Analytics and SEO.",
      "Built live job listings, career applications with CV upload, and contact forms that deliver enquiries to the company by email.",
    ],
    image: {
      src: "/images/byte-innovations.webp",
      alt: "Byte Innovations corporate website: Build Beyond Limits",
      width: 1400,
      height: 787,
    },
  },
  {
    slug: "expert-pos-landing",
    summary:
      "The bilingual Expert POS landing page that Sadat Numan designed and built for Byte Innovations' point-of-sale product, with a validated demo-request form, confirmation emails, SEO and mobile fixes.",
    role: "Designer and developer",
    context: "Byte Innovations product marketing",
    year: "2026",
    kind: "work",
    schemaType: "WebSite",
    features: [
      {
        title: "What I built",
        items: [
          "A new landing page in Bangla and English for the Expert POS point-of-sale product.",
          "A validated demo-request form protected with Google reCAPTCHA, plus confirmation emails.",
          "SEO improvements and mobile layout fixes.",
        ],
      },
    ],
    category: "Professional · Live",
    highlights: ["Bangla & English", "Demo-request Form", "Confirmation Emails", "SEO & Mobile Fixes"],
    title: "Expert POS landing page",
    status: "Live",
    links: [{ label: "expertpos.xyz", href: "https://expertpos.xyz/" }],
    tech: ["Laravel Blade", "HTML", "CSS", "JavaScript", "Google reCAPTCHA"],
    points: [
      "Designed and built the new Bangla and English landing page for the company’s point-of-sale product, with a validated demo-request form, confirmation emails, SEO and mobile fixes.",
    ],
    image: {
      src: "/images/expert-pos.webp",
      alt: "Expert POS: sales, purchase, inventory and expense in one solution",
      width: 1400,
      height: 1091,
    },
  },
  {
    slug: "ev-charging-tracker",
    summary:
      "EV Charging Tracker is an Android app, backend and admin panel that Sadat Numan is building alone at Byte Innovations for recording EV charging sessions and odometer readings.",
    role: "Solo developer: Android app, backend and admin panel",
    context: "Byte Innovations project",
    year: "2026",
    kind: "work",
    schemaType: "SoftwareApplication",
    features: [
      {
        title: "Scope",
        items: [
          "Android app in Flutter for recording EV charging sessions and odometer readings.",
          "Python FastAPI backend with MongoDB Atlas.",
          "Next.js admin panel.",
          "Built from the Project Head's requirements and designs.",
        ],
      },
    ],
    category: "Professional · Ongoing Development",
    highlights: ["Android App", "FastAPI Backend", "Admin Panel", "Solo Development"],
    title: "EV Charging Tracker",
    status: "Ongoing development",
    links: [],
    tech: ["Flutter", "Python", "FastAPI", "MongoDB Atlas", "Next.js"],
    points: [
      "Developing the Android app, backend and admin panel alone from the Project Head’s requirements and designs, for recording EV charging sessions and odometer readings.",
    ],
    image: {
      src: "/images/ev-charging-tracker-app.webp",
      alt: "EV Charging Tracker Android app home screen showing charging sessions, charging time and recent charging history",
      width: 2400,
      height: 1260,
    },
  },
];

export const research = [
  {
    title: "Adaptive Human Recognition via Sequential Reinforcement Learning and Evidence-Driven Module Selection",
    kind: "BSc Thesis, 2026",
    points: [
      "Co-researched a budget-aware human recognition framework using Double-DQN, face, appearance, posture, and scene-context evidence.",
      "Evaluated a 600-identity protocol against seven baselines; the thesis reports 62.0% mean top-1 accuracy over 10 seeds.",
    ],
  },
  {
    title: "RE-M3S: Requirements Engineering Maturity Model for Remote-First SaaS Startups",
    kind: "Research manuscript, 2026",
    points: [
      "Co-designed a five-level, eight-dimension requirements engineering framework for distributed SaaS teams.",
      "Analytically assessed 390,625 possible profiles with a conservative lower-median scoring approach.",
    ],
  },
];

export const academicProjects: Project[] = [
  {
    slug: "doctor-tracker",
    summary:
      "Doctor Tracker is a bilingual online doctor appointment platform by Sadat Numan with admin analytics, doctor schedules, slot booking with five-minute holds, and online payment.",
    role: "Full-stack developer",
    context: "Academic project",
    kind: "academic",
    schemaType: "SoftwareApplication",
    features: [
      {
        title: "Three roles, one sign-in page",
        items: [
          "Admin: manages doctors and patients with search, filters and pagination, plus an analytics dashboard.",
          "Doctor: views schedules and bookings, manages their own patient list and sets consulting hours.",
          "Patient: browses doctors by specialty, books a time slot and pays online (simulated).",
        ],
      },
      {
        title: "Engineering highlights",
        items: [
          "Five-minute slot holds during payment, released automatically, with database constraints that prevent double-booking.",
          "Simulated card, bKash and Nagad payments with receipts and refunds.",
          "English and Bangla throughout, including Bengali numbers and dates.",
          "Short-lived tokens in secure cookies, automatic refresh and role checks on every request.",
          "MongoDB indexes for search, filters and pagination; automated tests.",
        ],
      },
    ],
    category: "Full-Stack · Healthcare",
    highlights: ["Bilingual", "Five-minute Slot Holds", "Online Payment", "Admin Analytics"],
    title: "Doctor Tracker: online doctor appointment platform",
    links: [
      { label: "Live site", href: "https://doctor-tracker-gamma-seven.vercel.app" },
      { label: "Frontend code", href: "https://github.com/sadatnuman/doctor-tracker-frontend" },
      { label: "Backend code", href: "https://github.com/sadatnuman/doctor-tracker-backend" },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB Atlas", "Mongoose"],
    points: [
      "Built a bilingual appointment platform with admin analytics, doctor schedules, specialty browsing, slot booking, and online payment.",
      "Prevented double-booking using database constraints and five-minute slot holds; added secure sessions, indexed search, receipts, refunds, and tests.",
    ],
    image: {
      src: "/images/doctor-tracker.webp",
      alt: "Doctor Tracker: see the right doctor without the waiting room queue",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "solix",
    summary:
      "Solix is a full-stack clothing e-commerce platform for Bangladesh that Sadat Numan developed and deployed alone, with storefront, checkout, order tracking and an RBAC admin studio.",
    role: "Full-stack developer (independent)",
    context: "Academic project",
    kind: "academic",
    schemaType: "SoftwareApplication",
    features: [
      {
        title: "Customer experience",
        items: [
          "Product search, filters, sorting and pagination, with colour and size variants.",
          "Cart, wishlist, recently viewed products and saved addresses.",
          "Coupon validation and server-calculated checkout, Cash on Delivery and bKash / Nagad verification.",
          "Order history, status timeline and courier tracking; cancellation, return and size-exchange requests.",
        ],
      },
      {
        title: "Admin and staff studio",
        items: [
          "Customer, Staff and Admin roles with permissions.",
          "Product, variant, category and collection management with Cloudinary image uploads.",
          "Inventory adjustments, low-stock monitoring and order fulfilment.",
          "Coupon, review, return and support management, store settings and audit logs.",
        ],
      },
    ],
    category: "Full-Stack · E-commerce",
    highlights: ["Cart & Checkout", "Order Tracking", "RBAC Admin Studio", "Audit Logs"],
    title: "Solix Clothing Brand: full-stack e-commerce platform",
    links: [
      { label: "Live demo", href: "https://solix-bangladesh.netlify.app" },
      { label: "Code", href: "https://github.com/sadatnuman/Solix-Clothing-Brand" },
    ],
    tech: ["Next.js 16", "React 19", "NestJS 11", "TypeScript", "MongoDB Atlas", "Mongoose", "Cloudinary", "Netlify", "Render"],
    points: [
      "Independently developed and deployed a full-stack storefront with product discovery, cart, wishlist, checkout, payments, and order tracking.",
      "Built an RBAC admin/staff studio for catalog, inventory, fulfilment, coupons, reviews, support, Cloudinary media, and audit logs.",
    ],
    image: { src: "/images/solix.webp", alt: "Solix Bangladesh storefront: royal elegance, made wearable", width: 1200, height: 627 },
  },
  {
    slug: "newsarchive",
    summary:
      "NewsArchive is an ASP.NET Core MVC news management system by Sadat Numan built on a three-tier architecture with the Repository Pattern, dependency injection and role-based authentication.",
    role: "Developer",
    context: "Academic project",
    kind: "academic",
    schemaType: "SoftwareSourceCode",
    category: "Backend · Web Application",
    highlights: ["3-Tier Architecture", "Repository Pattern", "Dependency Injection", "Role-based Auth"],
    title: "NewsArchive: news management system",
    links: [{ label: "Code", href: "https://github.com/sadatnuman/News-Archive-.Net-Core-MVC-3-tier-Architecture-" }],
    tech: ["ASP.NET Core MVC", "C#", "SQL Server", "3-Tier Architecture"],
    points: [
      "Built a news management platform using three-tier architecture, the Repository Pattern, and dependency injection.",
      "Implemented content CRUD, advanced search, filtering, trending and recommendation features, and role-based authentication.",
    ],
  },
  {
    slug: "university-admission",
    summary:
      "A University Admission Management System database by Sadat Numan in Oracle, with a normalized schema, PL/SQL packages, stored procedures and triggers.",
    role: "Database developer",
    context: "Academic project",
    kind: "academic",
    schemaType: "SoftwareSourceCode",
    category: "Database · Oracle",
    highlights: ["Normalized Schema", "PL/SQL Packages", "Stored Procedures", "Triggers"],
    title: "University Admission Management System",
    links: [{ label: "Code", href: "https://github.com/sadatnuman/University-Admission-Management-System-DBProject" }],
    tech: ["Oracle Database", "SQL", "PL/SQL", "Stored Procedures", "Triggers"],
    points: [
      "Designed a normalized relational database covering applicants, programs, applications, payments, and admission evaluation.",
      "Implemented PL/SQL packages, stored procedures, database triggers, complex queries, and exception handling.",
    ],
  },
  {
    slug: "ai-content-detection",
    summary:
      "An NLP project by Sadat Numan that uses pretrained BERT and RoBERTa models to tell AI-generated text from human-written text, compared on accuracy, precision, recall and F1-score.",
    role: "Developer",
    context: "Academic project",
    kind: "academic",
    schemaType: "SoftwareSourceCode",
    category: "NLP · Machine Learning",
    highlights: ["BERT & RoBERTa", "Text Classification", "Precision / Recall / F1", "Model Comparison"],
    title: "AI Content Detection using BERT and RoBERTa",
    links: [{ label: "Code", href: "https://github.com/sadatnuman/AI-Content-Detection-using-BERT-RoBERTa" }],
    tech: ["Python", "NLP", "Machine Learning", "BERT", "RoBERTa"],
    points: [
      "Developed an NLP text-classification workflow using pretrained BERT and RoBERTa models to distinguish AI-generated from human-written text.",
      "Evaluated model outputs using accuracy, precision, recall, and F1-score for comparative classification analysis.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Programming", items: ["TypeScript", "JavaScript", "Python", "PHP", "C#", "Java", "C++", "SQL", "PL/SQL"] },
  { group: "Frontend & mobile", items: ["React", "Next.js", "Vue 3", "Flutter", "HTML5", "CSS3", "Tailwind CSS"] },
  { group: "Backend", items: ["NestJS", "Laravel", "Node.js", "FastAPI", "ASP.NET Core MVC", "REST APIs", "JWT", "RBAC"] },
  { group: "Data & ORM", items: ["PostgreSQL", "MySQL", "MongoDB", "Oracle Database", "SQL Server", "Prisma", "Eloquent"] },
  {
    group: "Tools & platforms",
    items: ["Git", "GitHub", "GitHub Actions", "Jenkins", "Docker", "Postman", "Vercel", "Cloudflare", "DigitalOcean", "Terminal"],
  },
  { group: "Operating systems", items: ["macOS (Unix-based)", "Windows 11"] },
];

export const education = [
  {
    degree: "BSc in Computer Science and Engineering",
    school: "American International University-Bangladesh (AIUB)",
    schoolUrl: "https://www.aiub.edu/",
    year: "2026 (Final year)",
    detail: "Major: Software Engineering. CGPA 3.68 / 4.00. All courses completed; thesis and internship ended on 30 November 2026.",
  },
  {
    degree: "Higher Secondary Certificate (HSC), Science",
    school: "Trust College, Uttara",
    year: "2021",
    detail: "GPA 5.00 / 5.00",
  },
  {
    degree: "Secondary School Certificate (SSC), Science",
    school: "Pangsha George Govt. Pilot Model High School",
    year: "2014 – 2019",
    detail: "GPA 4.61 / 5.00",
  },
];

export const certifications = [
  { name: "Cisco IT Essentials", year: "2022" },
  { name: "Spoken English & Phonetics", year: "2026" },
  { name: "IEEE Student Member", year: "2025" },
  { name: "IEEE Computer Society Member", year: "2025" },
];

export const certificates = [
  {
    name: "IT Essentials",
    issuer: "Cisco Networking Academy",
    date: "17 December 2022",
    dateIso: "2022-12-17",
    detail: "Certificate of course completion, through American International University-Bangladesh.",
    driveId: "1ApUS7nfBT7XdsVyuetIxyWa0R-PgqGmK",
    pdf: "https://drive.google.com/file/d/1ApUS7nfBT7XdsVyuetIxyWa0R-PgqGmK/view?usp=sharing",
    image: { src: "/images/cisco-it-essentials.webp", width: 1287, height: 910 },
  },
  {
    name: "Spoken English & Phonetics",
    issuer: "Mentors’",
    date: "June – August 2026",
    dateIso: "2026-08",
    detail: "Certificate of achievement for securing 89% in class and test performance. Certificate ID ML-2VQ8-EK-L-2026.",
    driveId: "1q7Ub8_HwPgG7YrovqJuVorlJwog3wXuL",
    pdf: "https://drive.google.com/file/d/1q7Ub8_HwPgG7YrovqJuVorlJwog3wXuL/view?usp=sharing",
    image: { src: "/images/spoken-english.webp", width: 910, height: 1287 },
  },
];

// Short, self-contained answers for people and AI answer engines.
export const faqs = [
  {
    q: "Who is MD. Nazmus Sadat Numan?",
    a: "MD. Nazmus Sadat Numan is a software engineer from Dhaka, Bangladesh. He has been an Associate Software Engineer at Byte Innovations since December 2026, after a three-month software engineering internship there, and is a final-year BSc CSE student at AIUB majoring in Software Engineering.",
  },
  {
    q: "Where does Sadat Numan work?",
    a: "He works at Byte Innovations, a software company in Dhaka, Bangladesh, as an Associate Software Engineer from December 2026. Byte Innovations makes products including Expert ATS, SHOCHOL HRMS and Expert POS.",
  },
  {
    q: "What has he built?",
    a: "He designed, built and deployed Expert ATS, a recruitment platform for companies in Bangladesh that went live on 10 November 2026. He also redesigned and extended SHOCHOL HRMS, implemented the Byte Innovations website and the Expert POS landing page, and is developing an EV charging tracker app.",
  },
  {
    q: "Which technologies does he use?",
    a: "His main stack is TypeScript, Next.js, React, NestJS, Laravel, Vue 3, PostgreSQL, MySQL and MongoDB, with Prisma, Docker, Jenkins, Cloudflare, DigitalOcean and Vercel for delivery. He also works with Flutter, FastAPI, ASP.NET Core MVC and Oracle PL/SQL.",
  },
  {
    q: "What research has he done?",
    a: "His BSc thesis studies budget-aware human recognition with Double-DQN reinforcement learning, reporting 62.0% mean top-1 accuracy on a 600-identity protocol. He also co-designed RE-M3S, a requirements engineering maturity model for remote-first SaaS startups.",
  },
  {
    q: "How can I contact him?",
    a: "Email nazmussadatnuman92@gmail.com, call +880 1724-972425, or message him on WhatsApp at the same number (wa.me/8801724972425). He is also on LinkedIn (linkedin.com/in/nazmussadatnuman), GitHub (github.com/sadatnuman), Facebook, Instagram (@nazmussadatnuman) and X (@sadat_numan2003).",
  },
];

export const typedRoles = [
  "Associate Software Engineer",
  "Full-Stack Developer",
  "Backend Developer",
  "REST API Developer",
  "NestJS & Laravel Developer",
  "Problem Solver",
];

export const proficiency: [string, number][] = [
  ["Backend Development", 92],
  ["Database Design & SQL", 90],
  ["REST API Architecture", 88],
  ["Authentication & Security", 85],
  ["NLP & Machine Learning", 78],
];

export const interests = [
  "Backend Development",
  "Reinforcement Learning",
  "AI & NLP",
  "Database Systems",
  "REST API Architecture",
  "Software Engineering",
  "Requirements Engineering",
  "Continuous Learning",
];

// Brand marks from Devicon (MIT); generic concepts stay text-only.
export const skillLogos: Record<string, string> = {
  JWT: "jsonwebtokens",
  TypeScript: "typescript",
  JavaScript: "javascript",
  Python: "python",
  PHP: "php",
  "C#": "csharp",
  Java: "java",
  "C++": "cplusplus",
  React: "react",
  "Next.js": "nextjs",
  "Vue 3": "vuejs",
  HTML5: "html5",
  CSS3: "css3",
  "Tailwind CSS": "tailwindcss",
  NestJS: "nestjs",
  Laravel: "laravel",
  "Node.js": "nodejs",
  "ASP.NET Core MVC": "dotnetcore",
  PostgreSQL: "postgresql",
  MySQL: "mysql",
  MongoDB: "mongodb",
  "Oracle Database": "oracle",
  "SQL Server": "microsoftsqlserver",
  Prisma: "prisma",
  Git: "git",
  GitHub: "github",
  Postman: "postman",
  Docker: "docker",
  Vercel: "vercel",
  Cloudflare: "cloudflare",
  "macOS (Unix-based)": "apple",
  "Windows 11": "windows11",
};

export const allProjects: Project[] = [...workProjects, ...academicProjects];
export const getProject = (slug: string) => allProjects.find((p) => p.slug === slug);

export const stats = [
  { value: "5", label: "Products at Byte Innovations" },
  { value: "5", label: "Academic projects" },
  { value: "2", label: "Research works" },
  { value: "3.68", label: "CGPA at AIUB" },
];

/**
 * Centralized portfolio data
 * All static content for the portfolio is defined here
 * Update this file to easily modify portfolio content without touching components
 */

// ============================================================================
// PERSONAL INFORMATION
// ============================================================================
export const personalInfo = {
  fullName: "KASHIF KAMRAN",
  headline: "Full-Stack Software Engineer",
  tagline:
    "Full-Stack Software Engineer specializing in JavaScript — MERN — NestJS",
  bio: "Full-stack engineer with 2+ years of experience building production-ready applications. I enjoy tackling complex problems independently, breaking them into manageable parts, and delivering clean, scalable solutions.",
  profileImage:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  quote:
    "The art of development lies not just in writing code, but in engineering a solution that scales.",
  githubUsername: "Kashif-Kamran",
};

// ============================================================================
// PROGRAMMING QUOTES
// ============================================================================
export const programmingQuotes = [
  "Code is poetry written for machines, but it must be readable for humans.",
  "The best code is no code. The second best is code that's easy to understand.",
  "Premature optimization is the root of all evil.",
  "First, make it work. Then, make it right. Finally, make it fast.",
  "A good programmer is someone who always looks both ways before crossing a one-way street.",
  "Quality is not an act, it is a habit.",
  "Simple is better than complex.",
  "In the middle of difficulty lies opportunity.",
];

// ============================================================================
// CONTACT INFORMATION
// ============================================================================
export const contactInfo = {
  phone: "+92-325-2265408",
  email: "kashifkamran.aalvi@gmail.com",
};

// ============================================================================
// SOCIAL LINKS
// ============================================================================
export const socialLinks = {
  github: "https://github.com/Kashif-Kamran",
  linkedin: "https://linkedin.com/in/iamkashifkamran",
  twitter: "https://twitter.com/iamkashifkamran",
  instagram: "https://instagram.com/iamkashifkamran",
};

// ============================================================================
// SERVICES
// ============================================================================
export const services = [
  {
    title: "Full Stack Web Development",
    description:
      "Build complete web applications from frontend to backend. I create scalable, performant solutions using modern tech stack with a focus on clean architecture and maintainable code.",
    icon: "🌐",
    iconBg: "bg-primary/20",
  },
  {
    title: "Mobile App Development",
    description:
      "Develop cross-platform mobile applications with React Native. Deliver native-like experiences for iOS and Android with shared codebase, ensuring consistency and faster time-to-market.",
    icon: "📱",
    iconBg: "bg-blue-500/20",
  },
  {
    title: "N8n AI Automation",
    description:
      "Design and implement intelligent automation workflows using N8n. Connect your tools and systems to automate repetitive tasks, improve efficiency, and integrate AI capabilities seamlessly.",
    icon: "⚙️",
    iconBg: "bg-green-500/20",
  },
];

// ============================================================================
// ABOUT SECTION
// ============================================================================
export const aboutSection = {
  title: "About Me",
  subtitle: "Who I Am",

  highlights: [
    {
      text: "Full-Stack Engineer with {3 years} of experience building production-grade applications",
      highlights: ["3 years"],
    },
    {
      text: "Backend Specialist skilled in creating {scalable and maintainable} applications with focus on performance and security",
      highlights: ["scalable and maintainable"],
    },
    {
      text: "Frontend Developer proficient in {Next.js}, {React}, and {TypeScript}; building high-quality, user-centric web and mobile applications",
      highlights: ["Next.js", "React", "TypeScript"],
    },
    {
      text: "DevOps & Deployment Expert capable of {deploying and maintaining} applications in production environments",
      highlights: ["deploying and maintaining"],
    },
    {
      text: "Photographer with a {good eye for detail} and a passion for creating compelling visual stories",
      highlights: ["good eye for detail"],
    },
    {
      text: "Passionate about {exploring new technologies} and turning ideas into reality through polished, thoughtfully crafted solutions",
      highlights: ["exploring new technologies"],
    },
  ],

  journey: [
    {
      phase: "Foundation",
      description:
        "Started with web fundamentals, rapidly expanded across JavaScript ecosystems, building diverse projects from CLIs to complex web apps.",
      icon: "🌱",
    },
    {
      phase: "Growth",
      description:
        "Stepped into full-stack development, taking ownership of end-to-end projects. Learned to think in systems, not just features.",
      icon: "📈",
    },
    {
      phase: "Mastery",
      description:
        "Focused on high-impact backend engineering—optimizing MongoDB from 10s queries to milliseconds, implementing secure payments, architecting scalable systems.",
      icon: "⚡",
    },
  ],

  secondaryBio: `What drives me isn't just writing code—it's engineering solutions. I obsess over performance, security, and user experience. I've optimized MongoDB queries that were killing the database, implemented payment workflows that handle millions, and built systems that scale from MVP to production with confidence.`,
};

// ============================================================================
// FEATURED PROJECTS
// ============================================================================
export const projects = [
  {
    id: "spiel-rad",
    title: "Spiel Rad",
    description:
      "A multi-tenant web application that helps clinicians create structured radiology reports. Combines customizable templates with AI-driven transcription (speech-to-text, text-to-speech) and ChatGPT-powered assistance, enabling faster, more accurate report generation.",
    icon: "🏥",
    tech: [
      "TypeScript",
      "NestJS",
      "React",
      "MongoDB",
      "AWS EC2",
      "OpenAI",
      "Stripe",
    ],
    link: "#",
    highlights: [
      "Led backend development as sole founding engineer, designing MVP from ground up",
      "Integrated OpenAI Whisper API for speech-to-text automated report generation",
      "Implemented Stripe payments with subscription and one-time flows",
      "Designed scalable database schema and clean architecture for rapid development",
    ],
    gradient: "from-primary/20 to-accent/20",
  },
  {
    id: "farm-pulse",
    title: "Farm Pulse",
    description:
      "A comprehensive farm management system for livestock operations. Tracks animal health, diet, vaccinations, feed inventory, and expenses, while supporting multi-role access for veterinarians, caretakers, nutritionists, and admins.",
    icon: "🌾",
    tech: [
      "NestJS",
      "React",
      "MongoDB",
      "Oracle Cloud",
      "Turborepo",
      "TailwindCSS",
    ],
    github: "https://github.com/Kashif-Kamran",
    highlights: [
      "Built end-to-end as sole full-stack developer from database to deployment",
      "Implemented role-based access control with secure authentication flows",
      "Developed health tracking, diet planning, and inventory management modules",
      "Optimized queries with caching, reducing server load during high-volume operations",
    ],
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot Platform",
    description:
      "An enterprise-grade AI-based chatbot platform with modular React frontend and scalable NestJS backend. Features socket-based indexing workflow for long-running LLM tasks with live notifications.",
    icon: "🤖",
    tech: [
      "React",
      "NestJS",
      "MongoDB",
      "Docker",
      "Socket.io",
      "Turborepo",
      "ShadCN",
    ],
    highlights: [
      "Built full-stack features enabling faster development and cleaner deployments",
      "Set up backend from scratch with clean database schemas and REST API layer",
      "Implemented socket-based workflow for improved client-server stability",
      "Optimized database structures with indexing strategies for better performance",
    ],
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
];

// ============================================================================
// EXPERIENCE
// ============================================================================
export const experiences = [
  {
    id: "softoo",
    title: "Software Engineer III",
    company: "Softoo",
    period: "July 2024 - Present",
    description:
      "Built an AI-based {chatbot platform} with modular React frontend and scalable NestJS backend.",
    highlights: [
      {
        text: "Built {full-stack features} across {React}, {NestJS}, and {MongoDB} for faster development and cleaner deployments.",
        highlights: ["full-stack features", "React", "NestJS", "MongoDB"],
      },
      {
        text: "Set up backend from scratch with {clean database schemas} and {REST API layer}, bootstrapping {caching} with Redux & React Query.",
        highlights: ["clean database schemas", "REST API layer", "caching"],
      },
      {
        text: "Implemented {socket-based indexing workflow} for long-running LLM tasks with {live notifications}.",
        highlights: ["socket-based indexing workflow", "live notifications"],
      },
    ],
    tech: [
      "React",
      "NestJS",
      "MongoDB",
      "Docker",
      "Socket.io",
      "Turborepo",
      "ShadCN",
      "Redux",
      "React Query",
    ],
  },
  {
    id: "nova",
    title: "Software Engineer II",
    company: "NOVA",
    period: "July 2023 - June 2024",
    description:
      "Worked on healthcare and data-centric platforms, optimizing {UX} and {system performance}.",
    highlights: [
      {
        text: "Built crucial modules for {authentication}, {PDF generation}, and {real-time communication} using {Node.js}.",
        highlights: [
          "authentication",
          "PDF generation",
          "real-time communication",
          "Node.js",
        ],
      },
      {
        text: "Collaborated cross-functionally with {product managers} and {frontend teams} to align delivery with requirements.",
        highlights: ["product managers", "frontend teams"],
      },
      {
        text: "Fine-tuned {open-source LLMs} (Mistral, Falcon) to automate web scraping and reduce maintenance costs.",
        highlights: ["open-source LLMs"],
      },
    ],
    tech: [
      "Node.js",
      "React",
      "Socket.io",
      "PDF Generation",
      "MySQL",
      "PostgreSQL",
      "LLM Fine-tuning",
    ],
  },
];

// ============================================================================
// RECENT FOCUS & ADVANCED WORK
// ============================================================================
export const recentFocus = {
  title: "Recent Focus & Advanced Backend Work",
  items: [
    "Introduced advanced MongoDB indexing (including compound and partial indexes) after in-depth research and benchmarking, significantly improving query performance.",
    "Re-architected backend services and database schemas to handle complex workloads, optimizing aggregation pipelines and queries to cut API latency from 10 seconds to sub-second response times.",
    "Implemented payment gateway workflows end-to-end, collaborating directly with CTO to design secure transaction flows and integrate reliable subscription and billing mechanisms.",
    "Strengthened application security posture by identifying performance bottlenecks, mitigating potential DDoS vectors, and hardening critical endpoints for safer high-traffic operations.",
  ],
};

// ============================================================================
// EDUCATION
// ============================================================================
export const education = {
  degree: "Bachelor of Computer Science",
  institution:
    "NUCES - FAST (National University of Computer & Emerging Sciences)",
  period: "2019 - 2023",
  description: "Graduated with specialization in Software Engineering",
  highlights: [
    "Core coursework in Data Structures, Algorithms, Database Systems, and Software Engineering",
    "Hands-on experience with Full-Stack development and cloud technologies",
    "Collaborated on multiple real-world projects demonstrating practical software engineering principles",
    "Developed strong foundation in computer science fundamentals and modern development practices",
  ],
};

// ============================================================================
// TECH STACK / SKILLS
// ============================================================================
export const skillsData = [
  // Languages
  { name: "JavaScript", icon: "💛" },
  { name: "TypeScript", icon: "📘" },
  { name: "Node.js", icon: "⚙️" },

  // Frontend
  { name: "React", icon: "⚛️" },
  { name: "React Native", icon: "📱" },

  // Backend
  { name: "NestJS", icon: "🛡️" },

  // Language
  { name: "Python", icon: "🐍" },

  // Cloud & DevOps
  { name: "AWS", icon: "☁️" },
  { name: "Git", icon: "🌳" },

  // Integrations
  { name: "OpenAI Integration", icon: "🤖" },
  { name: "Stripe Integration", icon: "💳" },

  // Automation & Scraping
  { name: "n8n Automation", icon: "⚙️" },
  { name: "Puppeteer", icon: "🎭" },

  // Container
  { name: "Docker", icon: "🐳" },
];

// ============================================================================
// ARTICLES
// ============================================================================
export const articles = [
  {
    category: "Web Development",
    title: "The Future of State Management in React",
    description:
      "A deep dive into Signals, Zustand, and how modern React patterns are shifting away from traditional Redux boilerplate.",
    date: "2024-10-01",
    icon: "⚛️",
    borderColor: "border-primary",
    bgColor: "bg-primary/20",
    iconBg: "bg-primary/20",
    iconBorder: "border-primary/50",
    categoryColor: "text-primary",
    link: "#",
  },
  {
    category: "Architecture",
    title: "Building Resilient Microservices with Kafka",
    description:
      "Exploring best practices for event-driven architecture, ensuring fault tolerance and scalability across distributed systems.",
    date: "2024-08-25",
    icon: "⚙️",
    borderColor: "border-blue-500",
    bgColor: "bg-blue-500/20",
    iconBg: "bg-blue-500/20",
    iconBorder: "border-blue-500/50",
    categoryColor: "text-blue-400",
    link: "#",
  },
];

// ============================================================================
// NAVIGATION MENU
// ============================================================================
export const navMenu = [
  { label: "Home", id: "hero" },
  { label: "Projects", id: "projects" },
  { label: "About", id: "about", hideOnMobile: false, hideOnTablet: false },
  { label: "Skills", id: "skills", hideOnMobile: true, hideOnTablet: false },
  {
    label: "Services",
    id: "services",
    hideOnMobile: true,
    hideOnTablet: false,
  },
  {
    label: "Articles",
    id: "articles",
    hideOnMobile: true,
    hideOnTablet: false,
  },
  { label: "Contact", id: "contact" },
];

// ============================================================================
// HERO SECTION - TECH HIGHLIGHTS
// ============================================================================
export const heroTechHighlights = [
  "NestJS",
  "React",
  "TypeScript",
  "MongoDB",
  "AWS",
  "Docker",
];

// ============================================================================
// FOOTER
// ============================================================================
export const footerInfo = {
  copyrightYear: 2024,
  builtWith: "React, TypeScript & Tailwind CSS",
};

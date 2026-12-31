import { publicProjects } from "./publicProjects.js";

const origin =
  globalThis.process?.env?.PORTFOLIO_ORIGIN ||
  "https://www.kavindasupun.dev/";
const canonical = new URL(origin);
if (
  canonical.protocol !== "https:" ||
  canonical.href !== canonical.origin + "/"
) {
  throw new Error(
    "PORTFOLIO_ORIGIN must be an HTTPS origin without a path, credentials, query or fragment.",
  );
}
export const site = {
  url: canonical.href,
  title: "Kavinda Supun | Software Engineer & AI Engineer",
  description:
    "Kavinda Supun is a software and AI engineer in Sri Lanka building web and mobile apps, business systems and AI agents for local and remote clients.",
  image: "social-preview.png",
};

export const routes = {
  "/": site,
  "/services/": {
    title: "Software development and AI services | Kavinda Supun",
    description:
      "Hire Kavinda Supun for web and mobile apps, enterprise systems, microservices, AI assistants, new features and ongoing maintenance.",
  },
  "/work/": {
    title: "Software and AI projects | Kavinda Supun",
    description:
      "Explore a university course management system, website research agent, study notes assistant and wildlife alerts with workflows, engineering decisions and source code.",
  },
  "/about/": {
    title: "About Kavinda Supun | Experience and education",
    description:
      "Follow my engineering career at Idasara Digital, technical skills and education in Sri Lanka.",
  },
  "/contact/": {
    title: "Discuss a Project | Kavinda Supun",
    description:
      "Prepare a project brief or contact me directly by email or LinkedIn for independent software and AI work.",
  },
};

export const navigation = [
  ["Services", "/services/"],
  ["Work", "/work/"],
  ["About", "/about/"],
  ["Experience", "/about/#experience"],
];
export const groups = [
  {
    id: "build",
    title: "Build a product",
    summary: "Launch a website, mobile app or business management system.",
    items: [
      {
        id: "web-development",
        title: "Web development",
        description:
          "For retailers, I can deliver a responsive storefront with checkout, a stock database and an API for orders.",
      },
      {
        id: "mobile-development",
        title: "Mobile app development",
        description:
          "For field teams, I can build a Flutter app for Android and iOS with sign-in, a job map and push alerts from your backend.",
        relatedProject: "wildlife-alert-system",
      },
      {
        id: "business-software",
        title: "Enterprise software and management systems",
        description:
          "I build systems that let staff submit requests, managers approve them and teams track progress. I can design separate microservices when teams need to update parts of the system independently.",
        relatedProject: "university-course-management",
        prompt:
          "Who uses the system, what do they manage and which steps need approval?",
        example: {
          title: "Loan management",
          description:
            "I worked on a system where staff process applications, managers approve loans and collection teams record repayments. The system tracks approval and release of funds separately.",
        },
      },
    ],
  },
  {
    id: "improve",
    title: "Improve an existing product",
    summary: "Add features to a live app, connect tools or fix bugs.",
    items: [
      {
        id: "existing-product",
        example: {
          title: "Seller dashboard improvements",
          description:
            "I added features to an existing seller application so staff could review orders in batches and import courier payment statements.",
        },
        title: "Features, integrations and bug fixes",
        description:
          "If customers can’t complete checkout, I can trace the problem in your existing code, fix the payment integration and add tests for failed and successful orders.",
        prompt: "What does the system do today, and what should change?",
      },
    ],
  },
  {
    id: "ai",
    title: "Build an AI solution",
    summary: "Search documents, automate tasks or build an AI agent.",
    items: [
      {
        id: "agentic-ai",
        title: "AI agent platforms",
        description:
          "For research teams, I can build modular agents that use search tools, refine questions and pause for approval before sharing findings.",
        relatedProject: "website-research-agent",
        prompt:
          "What tools and sources should the agent use, and who approves actions?",
      },
      {
        id: "automation",
        title: "Document assistants and automation",
        description:
          "I can build a search assistant for a team’s policy documents or a student’s study notes. It can draft replies with references to the passages it used.",
        relatedProject: "study-notes-assistant",
        prompt: "Which repetitive task or document search takes the most time?",
      },
      {
        id: "machine-learning",
        title: "Machine learning and research engineering",
        description:
          "For researchers, I can prepare data, implement a model and deliver a reproducible experiment with evaluation results and credit for prior work.",
      },
    ],
  },
  {
    id: "support",
    title: "Maintain and monitor a system",
    summary: "Track errors, monitor uptime and plan regular updates.",
    items: [
      {
        id: "maintenance",
        title: "Maintenance and monitoring",
        description:
          "For shop owners, I can set up checkout health checks and alerts, investigate incidents and document dependency updates and deployment steps for agreed maintenance windows.",
        prompt: "Which systems need coverage and what issues recur?",
      },
    ],
  },
];
export const serviceById = (id) =>
  portfolioContent.services.items.find((service) => service.id === id);
export const portfolioContent = {
  upcoming: {
    name: "Wealth Mind LK",
    description: "My next personal project. I’ll share a first look here.",
  },
  profile: {
    name: "Kavinda Supun Dissanayake",
    shortName: "Kavinda Supun",
    positioning: "Software Engineer & AI Engineer",
    lead: "I build web and mobile apps, develop AI agents and improve the software you already use.",
    intro:
      "I’m a Software Engineer at Idasara Digital in Sri Lanka. My freelance work ranges from adding a single feature to maintaining a complete system.",
    about: {
      eyebrow: "About me",
      title: "Curiosity, followed by the work to make it useful.",
      description:
        "I’m a Software Engineer and AI Engineer in Sri Lanka. My development journey began in 2016.",
      paragraphs: [
        "Since then, I’ve explored web and mobile development, backend systems, machine learning, and AI applications. Today, I bring those interests together to build software around practical needs.",
        "Alongside my full-time role at Idasara Digital, I work independently with clients on software and AI development. My focus spans application architecture, API engineering, Agentic AI, retrieval-augmented generation, and technical prototyping.",
        "I hold a BSc in Applied Mathematics and Computing from the Vavuniya Campus of the University of Jaffna and am currently pursuing an MSc in Computer Science at the University of Kelaniya. I value continuous learning, maintainable architecture, and clear communication throughout a project.",
      ],
      values: [
        "Clear communication",
        "Maintainable systems",
        "Practical evaluation",
        "Thoughtful security",
      ],
      philosophy:
        "Start with the problem. Choose technology that fits. Build something people can use and maintain.",
    },
  },
  services: { items: groups.flatMap((group) => group.items) },
  projects: { items: publicProjects },
  experience: {
    eyebrow: "Professional experience",
    title: "Product engineering, with an independent practice alongside it.",
    description:
      "My employment at Idasara Digital and my freelance services are separate professional engagements.",
    company: {
      name: "Idasara Digital (Pvt) Ltd",
      location: "Galle, Southern Province, Sri Lanka",
      workMode: "On-site",
      positions: [
        {
          id: "software-engineer",
          title: "Software Engineer",
          start: "2026-10",
          startLabel: "October 2026",
          end: null,
          endLabel: "Present",
          type: "Full-time",
          current: true,
          description:
            "I develop software and AI features for the company’s products.",
          productContribution:
            "I contribute to the engineering and development of Idasara Academy as part of my role at Idasara Digital.",
        },
        {
          id: "associate-software-engineer",
          title: "Associate Software Engineer",
          start: "2025-11",
          startLabel: "November 2025",
          end: "2026-10",
          endLabel: "October 2026",
          type: "Full-time",
          description:
            "I worked with the engineering team on applications, backend services and AI features.",
        },
        {
          id: "software-engineer-intern",
          title: "Software Engineer Intern",
          start: "2025-10",
          startLabel: "October 2025",
          end: "2025-11",
          endLabel: "November 2025",
          type: "Internship",
          description:
            "I learned the team’s development practices by working with other engineers on software changes.",
        },
      ],
    },
    freelance: {
      title: "Independent software and AI development",
      type: "Independent / Freelance",
      description:
        "I work independently on software engineering and AI development projects, helping clients turn ideas and business requirements into practical digital solutions.",
      detail:
        "My work spans web and mobile applications, backend engineering, role-based access, database integration, AI assistants, machine learning prototypes, and research-oriented technical development.",
      capabilities: [
        "Custom web application development",
        "Mobile application development",
        "AI agents and agentic workflows",
        "RAG and LLM integration",
        "Machine learning solutions",
        "Research engineering and prototyping",
      ],
    },
  },
  academy: {
    name: "Idasara Academy",
    url: "https://academy.idasara.org/",
    eyebrow: "A company product I contribute to",
    title: "AI-powered learning for Sri Lankan students.",
    description:
      "Idasara Academy is an AI-powered learning platform designed to support Sri Lankan students from Grade 6 to Advanced Level (A/L) with their learning journey.",
    attribution:
      "A product of Idasara Digital (Pvt) Ltd. I contribute to its engineering and development through my employment at the company.",
  },
  skillGroups: {
    eyebrow: "Technical capabilities",
    title: "A practical toolkit, chosen for the problem.",
    description:
      "Technologies used across my software projects, AI applications, and engineering work. The stack follows the requirements.",
    groups: [
      {
        icon: "server",
        title: "Backend & Software Engineering",
        items: [
          "Python",
          "Django",
          "Django REST Framework",
          "Go",
          "Gin",
          "PHP",
          "Laravel",
          "Node.js / Express",
          "REST APIs",
          "Authentication & access control",
        ],
      },
      {
        icon: "network",
        title: "AI & Machine Learning",
        items: [
          "Machine learning",
          "scikit-learn",
          "Agentic AI",
          "RAG",
          "LangChain",
          "LangGraph",
          "ChromaDB",
          "LLM integration",
          "Retrieval evaluation",
        ],
      },
      {
        icon: "device",
        title: "Frontend & Mobile",
        items: [
          "React.js",
          "JavaScript",
          "TypeScript",
          "Flutter",
          "Dart",
          "HTML",
          "CSS",
          "Tailwind CSS",
          "Responsive interfaces",
        ],
      },
      {
        icon: "database",
        title: "Databases & Delivery",
        items: [
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "Nginx",
          "Git / GitHub",
          "Postman",
          "Environment configuration",
          "Static deployment",
        ],
      },
    ],
  },
  education: {
    eyebrow: "Education",
    title: "An analytical foundation.",
    description:
      "Mathematics and computing inform the way I approach software and technical problems.",
    items: [
      {
        status: "Completed degree",
        degree: "BSc in Applied Mathematics and Computing",
        institution: "Vavuniya Campus of the University of Jaffna",
        note: "An academic foundation in analytical thinking and computing.",
      },
      {
        status: "Currently pursuing",
        degree: "MSc in Computer Science",
        institution: "University of Kelaniya",
        note: "Continuing postgraduate study alongside my professional software engineering work.",
      },
    ],
  },
  contact: {
    eyebrow: "Start a conversation",
    title: "What would you like to build?",
    description:
      "Tell me about your idea, the problem you’re solving, and the kind of support you need. I welcome suitable software development, AI, machine learning, and research engineering enquiries, including remote collaboration.",
    prompt:
      "A short brief, your preferred timeline, and any existing application or technical requirements are a useful starting point.",
    email: "hello@kavindasupun.dev",
    alternateEmail: "kavindach4@gmail.com",
    location: "Sri Lanka",
    socialLinks: [
      {
        label: "GitHub",
        href: "https://github.com/kavindacena99",
        icon: "github",
        featured: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/kavindasupundissanayake99/",
        icon: "linkedin",
        featured: true,
      },
      {
        label: "Medium",
        href: "https://medium.com/@kavindach4",
        icon: "writing",
        featured: true,
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/kavinda.dissanayake.583",
        icon: "facebook",
      },
      {
        label: "Instagram",
        href: "https://instagram.com/kavindasupun.dev",
        icon: "instagram",
      },
    ],
  },
};

export function contactHref(subject = "Project discussion") {
  return (
    "mailto:" +
    portfolioContent.contact.email +
    "?subject=" +
    encodeURIComponent(subject)
  );
}

export function draftHref(body) {
  return (
    contactHref("Project enquiry") +
    "&body=" +
    encodeURIComponent(body.toWellFormed())
  );
}

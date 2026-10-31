import { publicProjects } from "./publicProjects.js";

export const site = {
  url: "https://kavindasupun-dev.vercel.app/",
  title: "Kavinda Supun | Software Engineer & Freelance AI Engineer in Sri Lanka",
  description: "Software Engineer and Freelance AI Engineer in Sri Lanka. Web and mobile development, Agentic AI, RAG applications, machine learning, and research engineering.",
  image: "social-preview.png",
};

export const portfolioContent = {
  navigation: [
    { label: "Services", href: "#services", sectionId: "services" },
    { label: "Work", href: "#projects", sectionId: "projects" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Skills", href: "#skills", sectionId: "skills" },
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],
  profile: {
    name: "Kavinda Supun Dissanayake",
    shortName: "Kavinda Supun",
    positioning: "Software Engineer | Freelance AI Engineer",
    headline: "Thoughtful software. Practical AI.",
    summary: "I’m a Software Engineer passionate about building modern web and mobile applications, intelligent AI systems, and practical technology solutions. I work across software engineering, Agentic AI, machine learning, and backend development to turn ideas into reliable digital products.",
    audience: "Engineering support for businesses, startups, researchers, and individuals — in Sri Lanka and through remote collaboration.",
    availability: "Open to selected freelance software and AI projects.",
    location: "Sri Lanka",
    quickFacts: [
      { label: "Full-time", value: "Software Engineer at Idasara Digital" },
      { label: "Independent", value: "Freelance AI Engineer" },
      { label: "Approach", value: "From idea to implementation" },
    ],
    about: {
      eyebrow: "About me",
      title: "Curiosity, followed by the work to make it useful.",
      description: "I’m a Software Engineer and Freelance AI Engineer in Sri Lanka. My development journey began in 2016.",
      paragraphs: [
        "Since then, I’ve explored web and mobile development, backend systems, machine learning, and AI applications. Today, I bring those interests together to build software around practical needs.",
        "Alongside my full-time role at Idasara Digital, I work independently with clients on software and AI development. My focus spans application architecture, API engineering, Agentic AI, retrieval-augmented generation, and technical prototyping.",
        "I hold a BSc in Applied Mathematics and Computing from the Vavuniya Campus of the University of Jaffna and am currently pursuing an MSc in Computer Science at the University of Kelaniya. I value continuous learning, maintainable architecture, and clear communication throughout a project.",
      ],
      values: ["Clear communication", "Maintainable systems", "Practical evaluation", "Thoughtful security"],
      philosophy: "Start with the problem. Choose technology that fits. Build something people can use and maintain.",
    },
  },
  services: {
    eyebrow: "Freelance services",
    title: "An idea, a workflow, or a technical challenge. Let’s build from there.",
    description: "Independent software and AI development for businesses, startups, researchers, and individuals. I can help with a complete application, a focused integration, or a technical prototype.",
    items: [
      {
        id: "web-development", icon: "code", title: "Web Application Development",
        description: "Modern, responsive web applications shaped around your business. I connect clear frontend interfaces with backend services and databases to turn requirements into working software.",
        capabilities: ["Custom business applications", "Frontend and backend development", "REST APIs and database integration", "Maintenance and feature development"],
        relatedProject: "website-research-agent",
      },
      {
        id: "mobile-development", icon: "mobile", title: "Mobile Application Development",
        description: "Practical mobile applications with user-friendly interfaces, reliable backend integration, and features designed around the people who use them.",
        capabilities: ["Cross-platform Flutter applications", "API and database connectivity", "Authentication and app workflows", "Mobile application architecture"],
        relatedProject: "wildlife-alert-system",
      },
      {
        id: "agentic-ai", icon: "network", title: "Agentic AI & Intelligent Applications",
        description: "AI applications that combine language models, retrieval, and agent workflows to help people find information and automate knowledge-intensive tasks.",
        capabilities: ["AI agents and multi-agent workflows", "RAG assistants and knowledge systems", "LLM and vector database integration", "Retrieval and response evaluation"],
        relatedProject: "study-notes-assistant",
      },
      {
        id: "machine-learning", icon: "research", title: "Machine Learning & Research Engineering",
        description: "Machine learning implementations and research software that turn technical ideas into reproducible prototypes, with clear assumptions and practical evaluation.",
        capabilities: ["Data preparation and analysis", "Model implementation and integration", "Experimental software prototypes", "Technical evaluation and reproducibility"],
      },
    ],
    researchNote: "Research support focuses on implementation, experimentation, and reproducibility, with clear attribution and academic integrity.",
  },
  projects: {
    eyebrow: "Selected public work",
    title: "Engineering you can explore.",
    description: "Three public projects across AI workflows, retrieval systems, and mobile/backend integration. Explore the source and the engineering behind each application.",
    items: publicProjects,
  },
  experience: {
    eyebrow: "Professional experience",
    title: "Product engineering, with an independent practice alongside it.",
    description: "My employment at Idasara Digital and my freelance services are separate professional engagements.",
    company: {
      name: "Idasara Digital (Pvt) Ltd",
      location: "Galle, Southern Province, Sri Lanka",
      workMode: "On-site",
      positions: [
        { id: "software-engineer", title: "Software Engineer", start: "2026-10", startLabel: "October 2026", end: null, endLabel: "Present", type: "Full-time", current: true, description: "Contributing to software development and AI-powered product engineering at Idasara Digital.", productContribution: "I contribute to the engineering and development of Idasara Academy as part of my role at Idasara Digital." },
        { id: "associate-software-engineer", title: "Associate Software Engineer", start: "2025-11", startLabel: "November 2025", end: "2026-10", endLabel: "October 2026", type: "Full-time", description: "Worked on application development, backend services, and AI-related features through collaborative engineering workflows." },
        { id: "software-engineer-intern", title: "Software Engineer Intern", start: "2025-10", startLabel: "October 2025", end: "2025-11", endLabel: "November 2025", type: "Internship", description: "Gained practical industry experience in software development, engineering practices, and collaborative development workflows." },
      ],
    },
    freelance: {
      title: "Freelance AI Engineer",
      type: "Independent / Freelance",
      description: "I work independently on software engineering and AI development projects, helping clients turn ideas and business requirements into practical digital solutions.",
      detail: "My work spans web and mobile applications, backend engineering, role-based access, database integration, AI assistants, machine learning prototypes, and research-oriented technical development.",
      capabilities: ["Custom web application development", "Mobile application development", "AI agents and agentic workflows", "RAG and LLM integration", "Machine learning solutions", "Research engineering and prototyping"],
    },
  },
  academy: {
    name: "Idasara Academy",
    url: "https://academy.idasara.org/",
    eyebrow: "A company product I contribute to",
    title: "AI-powered learning for Sri Lankan students.",
    description: "Idasara Academy is an AI-powered learning platform designed to support Sri Lankan students from Grade 6 to Advanced Level (A/L) with their learning journey.",
    attribution: "A product of Idasara Digital (Pvt) Ltd. I contribute to its engineering and development through my employment at the company.",
  },
  skillGroups: {
    eyebrow: "Technical capabilities",
    title: "A practical toolkit, chosen for the problem.",
    description: "Technologies used across my software projects, AI applications, and engineering work. The stack follows the requirements.",
    groups: [
      { icon: "server", title: "Backend & Software Engineering", items: ["Python", "Django", "Django REST Framework", "Go", "Gin", "PHP", "Laravel", "Node.js / Express", "REST APIs", "Authentication & access control"] },
      { icon: "network", title: "AI & Machine Learning", items: ["Machine learning", "scikit-learn", "Agentic AI", "RAG", "LangChain", "LangGraph", "ChromaDB", "LLM integration", "Retrieval evaluation"] },
      { icon: "device", title: "Frontend & Mobile", items: ["React.js", "JavaScript", "TypeScript", "Flutter", "Dart", "HTML", "CSS", "Tailwind CSS", "Responsive interfaces"] },
      { icon: "database", title: "Databases & Delivery", items: ["MySQL", "PostgreSQL", "MongoDB", "Nginx", "Git / GitHub", "Postman", "Environment configuration", "Static deployment"] },
    ],
  },
  education: {
    eyebrow: "Education",
    title: "An analytical foundation.",
    description: "Mathematics and computing inform the way I approach software and technical problems.",
    items: [
      { status: "Completed degree", degree: "BSc in Applied Mathematics and Computing", institution: "Vavuniya Campus of the University of Jaffna", note: "An academic foundation in analytical thinking and computing." },
      { status: "Currently pursuing", degree: "MSc in Computer Science", institution: "University of Kelaniya", note: "Continuing postgraduate study alongside my professional software engineering work." },
    ],
  },
  contact: {
    eyebrow: "Start a conversation",
    title: "What would you like to build?",
    description: "Tell me about your idea, the problem you’re solving, and the kind of support you need. I welcome suitable software development, AI, machine learning, and research engineering enquiries, including remote collaboration.",
    prompt: "A short brief, your preferred timeline, and any existing application or technical requirements are a useful starting point.",
    email: "kavindach4@gmail.com",
    location: "Sri Lanka",
    socialLinks: [
      { label: "GitHub", href: "https://github.com/kavindacena99", icon: "github", featured: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kavindasupundissanayake99/", icon: "linkedin", featured: true },
      { label: "Medium", href: "https://medium.com/@kavindach4", icon: "writing", featured: true },
      { label: "Facebook", href: "https://www.facebook.com/kavinda.dissanayake.583", icon: "facebook" },
      { label: "Instagram", href: "https://instagram.com/kavindasupun.dev", icon: "instagram" },
    ],
  },
};

export function contactHref(subject = "Project discussion") {
  return "mailto:" + portfolioContent.contact.email + "?subject=" + encodeURIComponent(subject);
}

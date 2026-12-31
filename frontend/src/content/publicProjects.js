// Explicit public allowlist. Keep unpublished work outside the frontend source.
export const PUBLIC_PROJECT_IDS = Object.freeze([
  "website-research-agent",
  "study-notes-assistant",
  "wildlife-alert-system",
  "university-course-management",
]);

const approvedProjects = {
  "university-course-management": {
    id: "university-course-management",
    topic: "Microservices",
    category: "Enterprise software · Microservices",
    status: "University group project",
    title: "University Course Management System",
    summary:
      "Manage course offerings, student enrolment, assessments and academic reports across departments.",
    contributionLabel: "University group project",
    problem:
      "Students need to know whether a course has space. Lecturers need to know who is eligible to submit work. Both decisions depend on the same enrolment records.",
    contribution:
      "I worked on the team’s Go and React system. I routed requests from the web app through the API gateway and added a review step for releases.",
    flow: [
      "Choose a course",
      "Check capacity",
      "Confirm enrolment",
      "Check assessment eligibility",
    ],
    solution:
      "The React app calls an Nginx gateway. Six Go microservices handle authentication, users, courses, enrolment, assessment and analytics. The assessment service checks eligibility with the enrolment service.",
    decision:
      "Keeping capacity checks and enrolment records together gives the assessment service one place to check who can submit work.",
    stack: ["Go", "React", "PostgreSQL", "Nginx", "Docker Compose"],
    links: {
      github:
        "https://github.com/kavindacena99/University-Course-Management-System",
    },
  },
  "website-research-agent": {
    id: "website-research-agent",
    topic: "AI agents",
    category: "Agentic AI · Full-stack",
    status: "Public project",
    flow: [
      "Bounded crawl",
      "Retrieve evidence",
      "Refine query",
      "Validate answer",
    ],
    decision:
      "A crawl limit keeps the search focused. LangGraph can revisit a query when the evidence is weak.",
    title: "AI Website Research Agent",
    summary:
      "Ask a question about a website and get an answer based on evidence from its pages.",
    problem:
      "When an answer is spread across several pages, the agent searches the site and checks whether the pages support its response.",
    solution:
      "A Django service coordinates bounded crawling, ChromaDB retrieval, and a LangGraph workflow for retrieval grading, query rewriting, and answer validation. React provides the research interface.",
    contributionLabel: "Personal project",
    contribution:
      "I built the React interface and Django service. I used LangGraph to refine searches when the first results were weak and tested the research workflow.",
    engineeringHighlights: [
      "Bounded crawling",
      "LangGraph workflows",
      "Source-grounded answers",
    ],
    stack: [
      "Python",
      "Django REST Framework",
      "LangGraph",
      "ChromaDB",
      "MySQL",
      "React",
    ],
    links: { github: "https://github.com/kavindacena99/Scraping-Agent" },
  },
  "study-notes-assistant": {
    id: "study-notes-assistant",
    topic: "Study assistants",
    category: "Retrieval · Applied AI",
    status: "Learning-focused application",
    flow: ["Import notes", "Retrieve passages", "Generate reply", "Evaluate"],
    decision:
      "Hybrid search and reranking let me compare which passages reach the model.",
    title: "AI Study Notes RAG Assistant",
    summary: "Search your own notes and ask follow-up questions in a chat.",
    problem:
      "Students can ask questions about their own course material. The assistant finds relevant passages in their notes before drafting an answer.",
    solution:
      "Django REST services prepare note content for ChromaDB retrieval and supply relevant context to a supported language model. The application includes authenticated chat sessions and streaming responses.",
    contributionLabel: "Personal project",
    contribution:
      "I built the note importer, search and chat interface. I integrated Gemini and OpenAI models and added tools to evaluate retrieval.",
    engineeringHighlights: [
      "Vector retrieval",
      "Chat and sessions",
      "Evaluation utilities",
    ],
    stack: [
      "Python",
      "Django REST Framework",
      "ChromaDB",
      "Gemini / OpenAI",
      "MySQL",
      "React",
    ],
    links: { github: "https://github.com/kavindacena99/RAG_projects" },
  },
  "wildlife-alert-system": {
    id: "wildlife-alert-system",
    topic: "Mobile alerts",
    category: "Mobile · Backend integration",
    status: "Collaborative project",
    flow: ["Report sighting", "Filter by distance", "Notify nearby users"],
    decision:
      "Filtering by distance on the server keeps alerts relevant to people near a sighting.",
    title: "Location-Based Human–Leopard Conflict Alert System",
    summary: "Report leopard sightings on a map and alert people nearby.",
    problem:
      "A sighting matters most to people nearby. The app uses the location of a report to decide who should receive an alert.",
    solution:
      "Flutter connects to Django REST services for sighting reports, geographic distance filtering, and Firebase push notification integration, with Google Maps for visualization.",
    contributionLabel: "Collaborative contribution",
    contribution:
      "I worked on distance filtering and nearby alerts, wrote Django tests and connected the map and profile screens in Flutter.",
    engineeringHighlights: [
      "Geographic filtering",
      "Push notifications",
      "Flutter + Django",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Django REST Framework",
      "MySQL",
      "Google Maps",
      "Firebase FCM",
    ],
    links: { github: "https://github.com/edirisingha20/wild_cat_watch" },
    architecture: "wildlife",
  },
};

if (
  Object.keys(approvedProjects).length !== PUBLIC_PROJECT_IDS.length ||
  PUBLIC_PROJECT_IDS.some((id) => !Object.hasOwn(approvedProjects, id))
) {
  throw new Error("Public project content must match the explicit allowlist.");
}

export const publicProjects = Object.freeze(
  PUBLIC_PROJECT_IDS.map((id) => Object.freeze(approvedProjects[id])),
);

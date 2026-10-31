// Explicit public allowlist. Keep unpublished work outside the frontend source.
export const PUBLIC_PROJECT_IDS = Object.freeze([
  "website-research-agent",
  "study-notes-assistant",
  "wildlife-alert-system",
]);

const approvedProjects = {
  "website-research-agent": {
    id: "website-research-agent", category: "Agentic AI · Full-stack", status: "Public project",
    title: "AI Website Research Agent",
    summary: "A website research application combining web crawling, retrieval, and intelligent agent workflows to generate source-grounded responses.",
    problem: "Useful answers can be scattered across a website. A single-page summary often misses the evidence needed to answer a specific question.",
    solution: "A Django service coordinates bounded crawling, ChromaDB retrieval, and a LangGraph workflow for retrieval grading, query rewriting, and answer validation. React provides the research interface.",
    contributionLabel: "Personal project",
    contribution: "Developed the research application across its Django service, LangGraph workflow, retrieval integration, and React interface. The repository includes URL-security checks and mocked tests for the research pipeline.",
    engineeringHighlights: ["Bounded crawling", "LangGraph workflows", "Source-grounded answers"],
    stack: ["Python", "Django REST Framework", "LangGraph", "ChromaDB", "MySQL", "React"],
    links: { github: "https://github.com/kavindacena99/Scraping-Agent" },
  },
  "study-notes-assistant": {
    id: "study-notes-assistant", category: "Retrieval · Applied AI", status: "Learning-focused application",
    title: "AI Study Notes RAG Assistant",
    summary: "A study assistant that retrieves relevant information from ingested notes and generates context-aware responses using retrieval-based AI techniques.",
    problem: "A general language model does not automatically have the context contained in a learner’s own study notes.",
    solution: "Django REST services prepare note content for ChromaDB retrieval and supply relevant context to a supported language model. The application includes authenticated chat sessions and streaming responses.",
    contributionLabel: "Personal project",
    contribution: "Built the note-ingestion and retrieval services, provider integration, and chat application. The source includes Gemini and OpenAI support, optional hybrid retrieval and reranking, and evaluation utilities.",
    engineeringHighlights: ["Vector retrieval", "Chat and sessions", "Evaluation utilities"],
    stack: ["Python", "Django REST Framework", "ChromaDB", "Gemini / OpenAI", "MySQL", "React"],
    links: { github: "https://github.com/kavindacena99/RAG_projects" },
  },
  "wildlife-alert-system": {
    id: "wildlife-alert-system", category: "Mobile · Backend integration", status: "Collaborative project",
    title: "Location-Based Human–Leopard Conflict Alert System",
    summary: "A collaborative wildlife alert application supporting location-aware reporting and notifications related to human–wildlife conflict.",
    problem: "Field reports need useful location context and a way to notify people within a relevant geographic area.",
    solution: "Flutter connects to Django REST services for sighting reports, geographic distance filtering, and Firebase push notification integration, with Google Maps for visualization.",
    contributionLabel: "Collaborative contribution",
    contribution: "Contributed geographic filtering, nearby-notification handling, Django tests, and Flutter map/profile integration to the shared codebase. These changes are associated with my GitHub account and are presented as collaborative work.",
    engineeringHighlights: ["Geographic filtering", "Push notifications", "Flutter + Django"],
    stack: ["Flutter", "Dart", "Django REST Framework", "MySQL", "Google Maps", "Firebase FCM"],
    links: { github: "https://github.com/edirisingha20/wild_cat_watch" },
    architecture: "wildlife",
  },
};

if (Object.keys(approvedProjects).length !== PUBLIC_PROJECT_IDS.length || PUBLIC_PROJECT_IDS.some((id) => !Object.hasOwn(approvedProjects, id))) {
  throw new Error("Public project content must match the explicit allowlist.");
}

export const publicProjects = Object.freeze(PUBLIC_PROJECT_IDS.map((id) => Object.freeze(approvedProjects[id])));

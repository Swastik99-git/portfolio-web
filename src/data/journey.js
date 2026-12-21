// My MERN → AI-enabled full-stack roadmap. Status reflects real progress only.
export const journey = [
  {
    phase: "01",
    title: "LLM APIs & streaming",
    topics: "Tokens, context windows, streaming, cost tracking",
    status: "done",
    project: { name: "Pocket Assistant", href: "#project-pocket-assistant" },
  },
  {
    phase: "02",
    title: "Prompt engineering & structured output",
    topics: "Few-shot prompts, JSON Schema, Zod validation, eval sets",
    status: "done",
    project: { name: "InboxIQ", href: "#project-inboxiq" },
  },
  {
    phase: "03",
    title: "Tool calling",
    topics: "Letting a model safely call my own functions",
    status: "next",
  },
  {
    phase: "04–06",
    title: "Embeddings, vector search & RAG",
    topics: "Semantic search, vector databases, answers with citations",
    status: "planned",
  },
  {
    phase: "07–08",
    title: "AI agents & multi-step workflows",
    topics: "Agent loops, human approval, background jobs, MCP",
    status: "planned",
  },
  {
    phase: "09–10",
    title: "Production AI & a full SaaS",
    topics: "Security, prompt injection, evals in CI, multi-tenant TypeScript app",
    status: "planned",
  },
];

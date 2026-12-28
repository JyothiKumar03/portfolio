// Card-level metadata for projects: what kind of thing it is, a one-line
// description, and a real screenshot where the project has a screen.
export type Screen = {
  src: string
  alt: string
  width: number
  height: number
  /** the part shown on cards, as fractions of the image: left, top and width */
  focus: { x: number; y: number; w: number }
}

export type ProjectCard = {
  kind: string
  line: string
  year?: string
  screen?: Screen
}

const projectCards: Record<string, ProjectCard> = {
  "just-jev-it": {
    kind: "Claude Code skill",
    line: "Finds LLM calls that only decide, and moves them to Jev.",
    year: "2026",
  },
  "agent-bridge": {
    kind: "MCP server",
    line: "Hands routine work from your main agent to cheaper workers.",
    year: "2026",
  },
  "agent-receipts": {
    kind: "CLI + dashboard",
    line: "Shows where your coding agents spent their tokens.",
    year: "2026",
  },
  copitch: {
    kind: "Voice agent",
    line: "Researches your pitch, builds the deck and presents it with you.",
    year: "2026",
    screen: { src: "/images/work/copitch-studio.webp", alt: "The copitch pitch studio with a generated slide and its narration", width: 1880, height: 1175, focus: { x: 0.43, y: 0.24, w: 0.545 } },
  },
  "live-slides": {
    kind: "Voice agent",
    line: "Presents a deck from your script and takes questions mid-talk.",
    year: "2026",
  },
  "speech-ai-agent": {
    kind: "Voice agent",
    line: "Teaches Spanish through spoken conversation in five modes.",
    year: "2026",
    screen: { src: "/images/work/speech-ai-agent.webp", alt: "Voice tutor home screen with the button to start a spoken session", width: 1720, height: 1029, focus: { x: 0.05, y: 0, w: 0.45 } },
  },
  "aarogya-medical-support": {
    kind: "Support agent",
    line: "Answers insurance questions and escalates the rest to tickets.",
    year: "2026",
  },
  "merchant-underwriting-agent": {
    kind: "Decision workflow",
    line: "Scores merchants and sends credit offers over WhatsApp.",
    year: "2026",
    screen: { src: "/images/work/merchant-underwriting-agent.webp", alt: "Merchant dashboard listing credit limits, tiers and offer status", width: 1920, height: 1149, focus: { x: 0.01, y: 0.325, w: 0.475 } },
  },
  "research-paper-judge": {
    kind: "Multi-agent pipeline",
    line: "Reviews arXiv papers with six agents in two waves.",
    year: "2026",
  },
  "critic-agent": {
    kind: "Evaluation agent",
    line: "Designs a rubric first, then scores your work against it.",
    year: "2026",
    screen: { src: "/images/work/critic-agent.webp", alt: "An essay scored against a rubric with feedback for each dimension", width: 1590, height: 951, focus: { x: 0.5, y: 0.01, w: 0.47 } },
  },
  "dev-debugger": { kind: "RAG developer tool", line: "Answers debugging questions over your own codebase.", year: "2026" },
  "unified-llm-wrapper": { kind: "npm package", line: "One interface across LLM providers, with retries and fallbacks." },
  "prescription-ai-webapp": { kind: "Vision web app", line: "Turns handwritten prescriptions into readable text.", year: "2024" },
  "aws-dns-dashboard": { kind: "Cloud dashboard", line: "Monitors and edits AWS DNS records from one dashboard." },
  "ml-projects": { kind: "ML experiments", line: "Sentiment analysis and stock price prediction." },
  "shoe-store-clone": { kind: "Frontend build", line: "A responsive storefront landing page." },
  "samurai-stimulator": { kind: "Browser game", line: "A two-player fighting game in plain JavaScript." },
}

export const featuredSlugs = [
  "copitch",
  "merchant-underwriting-agent",
  "speech-ai-agent",
  "critic-agent",
  "just-jev-it",
  "agent-bridge",
  "agent-receipts",
  "aarogya-medical-support",
  "research-paper-judge",
] as const

export const getProjectCard = (slug: string): ProjectCard => {
  return projectCards[slug] ?? { kind: "Project", line: "" }
}

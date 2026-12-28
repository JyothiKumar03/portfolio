import { getProjectBySlug, projects } from "./content"
import { getProjectCard, type ProjectCard } from "./project-cards"

export type ProjectItem = ProjectCard & { slug: string; name: string }

const projectItem = (slug: string): ProjectItem | null => {
  const project = getProjectBySlug(slug)
  return project ? { ...getProjectCard(slug), slug, name: project.name } : null
}

export const projectItems = (slugs: readonly string[]) => slugs.map(projectItem).filter((item) => item !== null)

export const HOME_PROJECTS = ["copitch", "merchant-underwriting-agent", "speech-ai-agent", "critic-agent", "just-jev-it", "agent-bridge", "agent-receipts"] as const

export const PROJECT_COUNT = projects.length

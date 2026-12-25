import Link from "next/link"

import { ProjectIndex } from "@/components/project-index"
import { getProjectBySlug, projects, type Project } from "@/data/content"

const workSlugs = [
  "copitch",
  "merchant-underwriting-agent",
  "speech-ai-agent",
  "just-jev-it",
  "agent-bridge",
  "agent-receipts",
]

export function WorkSection() {
  const picked = workSlugs.map(getProjectBySlug).filter((project): project is Project => Boolean(project))

  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="section-head section-head--row">
          <h2 className="h2">Projects</h2>
          <Link className="link" href="/projects">See all {projects.length} projects</Link>
        </div>
        <ProjectIndex projects={picked} />
      </div>
    </section>
  )
}

import type { Metadata } from "next"
import Link from "next/link"

import { ProjectIndex } from "@/components/project-index"
import { SiteClosing } from "@/components/site-closing"
import { SiteHeader } from "@/components/site-header"
import { getProjectBySlug, projects, type Project } from "@/data/content"
import { featuredSlugs, getProjectCard } from "@/data/project-cards"

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects — Jyothi Kumar",
  description: "Claude Code skills, agents, developer tools and earlier full-stack work by Jyothi Kumar.",
}

export default function ProjectsPage() {
  const featured = featuredSlugs.map(getProjectBySlug).filter((project): project is Project => Boolean(project))
  const earlier = projects.filter((project) => !featured.includes(project))

  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-head">
          <div className="wrap">
            <h1 className="h1">Everything I&apos;ve built</h1>
            <p className="lead">
              {projects.length} projects: Claude Code skills, agents, developer tools and earlier full-stack work.
            </p>
          </div>
        </section>

        <div className="wrap">
          <ProjectIndex projects={featured} />
        </div>

        <section className="section">
          <div className="wrap split">
            <div>
              <h2 className="h2">Earlier builds</h2>
              <p className="t-body muted earlier-note">Full-stack, cloud and ML work from before the agent era.</p>
            </div>
            <ul className="rows">
              {earlier.map((project) => (
                <li key={project.slug}>
                  <Link href={`/projects/${project.slug}`} className="link rows__name">{project.name}</Link>
                  <span className="rows__value">{getProjectCard(project.slug).kind}</span>
                  <p className="rows__line">{getProjectCard(project.slug).line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteClosing />
    </>
  )
}

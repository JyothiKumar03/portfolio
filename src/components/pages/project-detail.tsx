import Link from "next/link"
import type { ReactNode } from "react"

import { Screen } from "@/components/screen"
import { SiteClosing } from "@/components/site-closing"
import { SiteHeader } from "@/components/site-header"
import { StackChip } from "@/components/stack-icon"
import { projects, site, type Project } from "@/data/content"
import { getProjectCard } from "@/data/project-cards"

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="split part">
      <h2 className="h3 part-title">{title}</h2>
      <div className="part-body">{children}</div>
    </section>
  )
}

function Points({ items }: { items: readonly string[] }) {
  return <ul className="points">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

export function ProjectDetail({ project }: { project: Project }) {
  const card = getProjectCard(project.slug)
  const next = projects[(projects.findIndex((other) => other.slug === project.slug) + 1) % projects.length]

  return (
    <>
      <SiteHeader />
      <main>
        <article className="wrap">
          <header className="page-head">
            <Link href="/projects" className="link t-small">All projects</Link>
            <h1 className="h1">{project.name}</h1>
          </header>

          {card.screen ? <div className="project-screen"><Screen screen={card.screen} sizes="(max-width: 1280px) 100vw, 1280px" priority /></div> : null}

          <div className="split part">
            <p className="t-small">{[card.kind, card.year].filter(Boolean).join(", ")}</p>
            <div>
              <p className="post-summary">{project.summary}</p>
              <div className="btn-row">
                {project.link ? (
                  <a className="btn btn--primary" href={project.link} target="_blank" rel="noreferrer">See the code on GitHub</a>
                ) : null}
                <a className="btn btn--secondary" href={`mailto:${site.email}`}>Ask me about it</a>
              </div>
            </div>
          </div>

          <Part title="The problem"><p>{project.problem}</p></Part>
          <Part title="The approach"><p>{project.approach}</p></Part>
          <Part title="The result">
            <p>{project.value}</p>
            <Points items={project.outcomes} />
          </Part>
          {project.buildNotes.length > 0 ? <Part title="Build notes"><Points items={project.buildNotes} /></Part> : null}
          {project.roadmap.length > 0 ? <Part title="What's next"><Points items={project.roadmap} /></Part> : null}
          <Part title="Stack and role">
            <ul className="pd-chips">{project.stack.map((item) => <li key={item}><StackChip label={item} /></li>)}</ul>
            <p>{project.role.join(", ")}</p>
          </Part>
          <p className="next">Next project: <Link className="link" href={`/projects/${next.slug}`}>{next.name}</Link></p>
        </article>
      </main>
      <SiteClosing />
    </>
  )
}

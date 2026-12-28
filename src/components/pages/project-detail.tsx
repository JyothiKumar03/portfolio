import { StackChip } from "@/components/stack-icon"
import { BulletList } from "@/components/ui/bullet-list"
import { buttonStyle } from "@/components/ui/button"
import { NextRow } from "@/components/ui/next-row"
import { PageHead } from "@/components/ui/page-head"
import { PageShell } from "@/components/ui/page-shell"
import { ProjectScreen } from "@/components/ui/project-screen"
import { Row } from "@/components/ui/row"
import { Scene } from "@/components/ui/scene"
import { SmartLink } from "@/components/ui/smart-link"
import { TextLink } from "@/components/ui/text-link"
import { Wrap } from "@/components/ui/wrap"
import { projects, type Project } from "@/data/content"
import { MAILTO } from "@/data/nav"
import { getProjectCard } from "@/data/project-cards"
import { nextIn } from "@/lib/utils"

const Actions = ({ link }: { link: string }) => (
  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
    {link ? <SmartLink href={link} className={buttonStyle()}>See the code on GitHub</SmartLink> : null}
    <TextLink href={MAILTO} className="py-2">Ask me about it</TextLink>
  </div>
)

export const ProjectDetail = ({ project }: { project: Project }) => {
  const card = getProjectCard(project.slug)
  const next = nextIn(projects, project.slug)

  return (
    <PageShell>
      <article>
        <PageHead
          title={project.name} back={{ href: "/projects", label: "All projects" }}
          picture={card.screen ? <ProjectScreen screen={card.screen} priority /> : <Scene name="pick" priority />}
        >
          <p>{project.summary}</p>
          <Actions link={project.link} />
        </PageHead>
        <Wrap>
          <Row as="h2" title="The problem"><p>{project.problem}</p></Row>
          <Row as="h2" title="The approach"><p>{project.approach}</p></Row>
          <Row as="h2" title="The result"><p className="mb-5">{project.value}</p><BulletList items={project.outcomes} /></Row>
          {project.buildNotes.length > 0 ? <Row as="h2" title="Build notes"><BulletList items={project.buildNotes} /></Row> : null}
          {project.roadmap.length > 0 ? <Row as="h2" title="What's next"><BulletList items={project.roadmap} /></Row> : null}
          <Row as="h2" title="Stack and role">
            <ul className="mb-5 flex flex-wrap gap-x-6 gap-y-3">{project.stack.map((item) => <li key={item}><StackChip label={item} /></li>)}</ul>
            <p>{project.role.join(", ")}</p>
          </Row>
        </Wrap>
      </article>
      <NextRow label="Next project" href={`/projects/${next.slug}`} title={next.name} />
    </PageShell>
  )
}

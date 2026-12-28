import type { Metadata } from "next"

import { ProjectIndex, ProjectRows } from "@/components/project-index"
import { PageHead } from "@/components/ui/page-head"
import { PageShell } from "@/components/ui/page-shell"
import { Scene } from "@/components/ui/scene"
import { Section } from "@/components/ui/section"
import { Wrap } from "@/components/ui/wrap"
import { projectSlugs } from "@/data/content"
import { featuredSlugs } from "@/data/project-cards"
import { PROJECT_COUNT, projectItems } from "@/data/project-items"

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects, Jyothi Kumar",
  description: "Claude Code skills, agents, developer tools and earlier full-stack work by Jyothi Kumar.",
}

const featured = projectItems(featuredSlugs)
const earlier = projectItems(projectSlugs.filter((slug) => !featured.some((item) => item.slug === slug)))

const ProjectsPage = () => (
  <PageShell>
    <PageHead title="Everything I’ve grown" picture={<Scene name="weigh" priority />}>
      <p>{PROJECT_COUNT} projects: Claude Code skills, agents, developer tools and earlier full-stack work.</p>
    </PageHead>
    <Wrap><ProjectIndex items={featured} heading="h2" /></Wrap>
    <Section id="earlier" title="The early crops" scene="sunrise" intro={<p>Full-stack, cloud and ML work from before the agent era.</p>}>
      <ProjectRows items={earlier} />
    </Section>
  </PageShell>
)

export default ProjectsPage

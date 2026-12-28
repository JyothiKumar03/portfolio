import { ProjectIndex } from "@/components/project-index"
import { Section } from "@/components/ui/section"
import { TextLink } from "@/components/ui/text-link"
import { HOME_PROJECTS, PROJECT_COUNT, projectItems } from "@/data/project-items"

export const WorkSection = () => (
  <Section
    id="work" title="Meet the farmhands" scene="weigh"
    intro={<><p>Every agent here has one job. One pitches, one weighs up merchants, one teaches Spanish out loud, and one marks your work.</p><TextLink href="/projects" className="mt-5 inline-block">See all {PROJECT_COUNT} projects</TextLink></>}
  >
    <ProjectIndex items={projectItems(HOME_PROJECTS)} />
  </Section>
)

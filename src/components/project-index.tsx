import type { ProjectItem } from "@/data/project-items"

import { ProjectCard } from "./project-card"
import { Row } from "./ui/row"
import { Rows } from "./ui/rows"

type ProjectListProps = { items: ProjectItem[]; heading?: "h2" | "h3" }

export const ProjectRows = ({ items, heading }: ProjectListProps) => (
  <Rows>
    {items.map((item) => <Row key={item.slug} href={`/projects/${item.slug}`} title={item.name} meta={item.kind} as={heading} compact><p>{item.line}</p></Row>)}
  </Rows>
)

/** Projects with a screen in equal pairs, then the rest as rows. */
export const ProjectIndex = ({ items, heading }: ProjectListProps) => (
  <>
    <div className="mb-14 grid gap-x-6 gap-y-12 sm:grid-cols-2">
      {items.filter((item) => item.screen).map((item) => <ProjectCard key={item.slug} item={item} as={heading} />)}
    </div>
    <ProjectRows items={items.filter((item) => !item.screen)} heading={heading} />
  </>
)

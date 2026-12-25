import Link from "next/link"

import { Screen } from "@/components/screen"
import type { Project } from "@/data/content"
import { getProjectCard } from "@/data/project-cards"

// Projects with a real screen show it, the first one full width. The rest are a plain list.
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const items = projects.map((project) => ({ ...getProjectCard(project.slug), slug: project.slug, name: project.name }))

  return (
    <>
      <ul className="shots">
        {items.map((item, index) =>
          item.screen ? (
            <li key={item.slug}>
              <Link href={`/projects/${item.slug}`} className="shot">
                <Screen screen={item.screen} sizes={index === 0 ? "(max-width: 1280px) 100vw, 1280px" : "(max-width: 1023px) 100vw, 640px"} />
                <h3 className="h3">{item.name}</h3>
                <p>{item.line}</p>
              </Link>
            </li>
          ) : null
        )}
      </ul>
      <ul className="plain">
        {items.map((item) =>
          item.screen ? null : (
            <li key={item.slug}>
              <Link href={`/projects/${item.slug}`} className="plain-row">
                <h3 className="h3">{item.name}</h3>
                <p>{item.line}</p>
              </Link>
            </li>
          )
        )}
      </ul>
    </>
  )
}

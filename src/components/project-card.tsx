import Link from "next/link"

import type { ProjectItem } from "@/data/project-items"
import { cn } from "@/lib/utils"

import { LINKED_TITLE } from "./ui/linked-title"
import { ProjectScreen } from "./ui/project-screen"

type ProjectCardProps = { item: ProjectItem; as?: "h2" | "h3" }

export const ProjectCard = ({ item, as: Tag = "h3" }: ProjectCardProps) => (
  <Link href={`/projects/${item.slug}`} className="group block">
    {item.screen ? <ProjectScreen screen={item.screen} /> : null}
    <Tag className={cn("mt-5", LINKED_TITLE)}>{item.name}</Tag>
    <p className="mt-1.5 max-w-[44ch] text-balance">{item.line}</p>
  </Link>
)

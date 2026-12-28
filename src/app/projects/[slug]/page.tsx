import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ProjectDetail } from "@/components/pages/project-detail"
import { getProjectBySlug, projectSlugs } from "@/data/content"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export const generateStaticParams = () => {
  return projectSlugs.map((slug) => ({ slug }))
}

export const generateMetadata = async ({ params }: ProjectPageProps): Promise<Metadata> => {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {}
  }

  return {
    title: `${project.name}, Jyothi Kumar`,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
  }
}

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return <ProjectDetail project={project} />
}

export default ProjectPage

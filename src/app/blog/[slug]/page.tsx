import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { JsonLd } from "@/components/json-ld"
import { BlogDetail } from "@/components/pages/blog-detail"
import { getPostBySlug, postSlugs, site } from "@/data/content"

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => {
  return postSlugs.map((slug) => ({ slug }))
}

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {}
  }

  return {
    title: post.title + ", Jyothi Kumar",
    description: post.summary,
    alternates: { canonical: `/blog/${slug}` },
  }
}

const BlogPostPage = async ({ params }: Props) => {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const postLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: new Date(`${post.publishedAt} UTC`).toISOString().slice(0, 10),
    url: `${site.url}/blog/${slug}`,
    author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
  }

  return (
    <>
      <JsonLd data={postLd} />
      <BlogDetail post={post} />
    </>
  )
}

export default BlogPostPage

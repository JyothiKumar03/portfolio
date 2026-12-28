import Image from "next/image"

import { Prose } from "@/components/prose"
import { NextRow } from "@/components/ui/next-row"
import { PageHead } from "@/components/ui/page-head"
import { PageShell } from "@/components/ui/page-shell"
import { Halves } from "@/components/ui/halves"
import { Row } from "@/components/ui/row"
import { Scene } from "@/components/ui/scene"
import { TextLink } from "@/components/ui/text-link"
import { Wrap } from "@/components/ui/wrap"
import { posts, type Post } from "@/data/content"
import { MAILTO } from "@/data/nav"
import { nextIn } from "@/lib/utils"

/** Splits an essay at its "## " headings, so each heading can stay beside its own text. */
const splitEssay = (body: string) => {
  const [intro, ...parts] = body.split(/^## /m)
  return {
    intro,
    parts: parts.map((part) => {
      const end = part.indexOf("\n")
      return { title: part.slice(0, end).trim(), text: part.slice(end) }
    }),
  }
}

const Byline = ({ post }: { post: Post }) => (
  <div className="flex items-start gap-4">
    <Image src="/images/profile.jpeg" alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
    <p className="text-small text-muted">
      Jyothi Kumar<br />{post.publishedAt}, {post.readTime}<br />
      <TextLink href={MAILTO}>Write to me</TextLink>
    </p>
  </div>
)

export const BlogDetail = ({ post }: { post: Post }) => {
  const { intro, parts } = splitEssay(post.body)
  const next = nextIn(posts, post.slug)

  return (
    <PageShell>
      <article>
        <PageHead title={post.title} back={{ href: "/blog", label: "All writing" }} picture={<Scene name="sunrise" priority />}>
          <p className="mb-8">{post.summary}</p>
          <Byline post={post} />
        </PageHead>
        <Wrap>
          <Halves left={null} className="pb-10"><div className="max-w-[56ch]"><Prose>{intro}</Prose></div></Halves>
          {parts.map((part) => <Row key={part.title} title={part.title} as="h2" sticky><Prose>{part.text}</Prose></Row>)}
        </Wrap>
      </article>
      <NextRow label="Next essay" href={`/blog/${next.slug}`} title={next.title} />
    </PageShell>
  )
}

import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { SiteClosing } from "@/components/site-closing"
import { SiteHeader } from "@/components/site-header"
import { posts, site, type Post } from "@/data/content"

function MdAnchor({ href, children }: { href?: string; children?: ReactNode }) {
  const external = typeof href === "string" && /^https?:\/\//.test(href)
  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      {children}
    </a>
  )
}

function MdTable({ children }: { children?: ReactNode }) {
  return (
    <div className="prose-table-wrap">
      <table>{children}</table>
    </div>
  )
}

function Prose({ children }: { children: string }) {
  return (
    <div className="prose-post">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: MdAnchor, table: MdTable }}>
        {children}
      </ReactMarkdown>
    </div>
  )
}

// Splits an essay at its "## " headings, so each heading can stay in the margin beside its own text.
function splitEssay(body: string) {
  const [intro, ...parts] = body.split(/^## /m)
  return {
    intro,
    parts: parts.map((part) => {
      const end = part.indexOf("\n")
      return { title: part.slice(0, end).trim(), text: part.slice(end) }
    }),
  }
}

export function BlogDetail({ post }: { post: Post }) {
  const { intro, parts } = splitEssay(post.body)
  const next = posts[(posts.findIndex((other) => other.slug === post.slug) + 1) % posts.length]

  return (
    <>
      <SiteHeader />
      <main>
        <article className="wrap">
          <header className="page-head">
            <Link href="/blog" className="link t-small">All writing</Link>
            <h1 className="h1">{post.title}</h1>
          </header>

          <div className="split part">
            <div className="post-by">
              <Image src="/images/profile.jpeg" alt="" width={56} height={56} />
              <p className="t-small">
                Jyothi Kumar<br />
                {post.publishedAt}, {post.readTime}<br />
                <a className="link" href={"mailto:" + site.email}>Write to me</a>
              </p>
            </div>
            <div>
              <p className="post-summary">{post.summary}</p>
              <Prose>{intro}</Prose>
            </div>
          </div>

          {parts.map((part) => (
            <section key={part.title} className="split part">
              <h2 className="h3 part-title">{part.title}</h2>
              <Prose>{part.text}</Prose>
            </section>
          ))}
          <p className="next">Next essay: <Link className="link" href={`/blog/${next.slug}`}>{next.title}</Link></p>
        </article>
      </main>
      <SiteClosing />
    </>
  )
}

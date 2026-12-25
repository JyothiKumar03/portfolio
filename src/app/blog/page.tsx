import type { Metadata } from "next"

import { PostList } from "@/components/post-list"
import { SiteClosing } from "@/components/site-closing"
import { SiteHeader } from "@/components/site-header"
import { posts } from "@/data/content"

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Writing — Jyothi Kumar",
  description:
    "Field notes from shipping AI agents for research, sales and GTM, and from building my own Claude Code tools.",
}

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-head">
          <div className="wrap">
            <h1 className="h1">Notes on agents, skills and Jev</h1>
            <p className="lead">
              Field notes from shipping agents for research, sales and GTM, and from building my own Claude Code tools.
            </p>
          </div>
        </section>
        <div className="wrap">
          <PostList posts={posts} />
        </div>
      </main>
      <SiteClosing />
    </>
  )
}

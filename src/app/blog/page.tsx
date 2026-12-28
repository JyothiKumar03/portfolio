import type { Metadata } from "next"

import { PostList } from "@/components/post-list"
import { PageHead } from "@/components/ui/page-head"
import { PageShell } from "@/components/ui/page-shell"
import { Scene } from "@/components/ui/scene"
import { Wrap } from "@/components/ui/wrap"
import { posts } from "@/data/content"

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Writing, Jyothi Kumar",
  description:
    "Field notes from shipping AI agents for research, sales and GTM, and from building my own Claude Code tools.",
}

const BlogPage = () => (
  <PageShell>
    <PageHead title="Notes from the field" picture={<Scene name="call" priority />}>
      <p>What worked, what broke and what I’d do again, from building agents for real teams.</p>
    </PageHead>
    <Wrap className="pb-section"><PostList posts={posts} heading="h2" /></Wrap>
  </PageShell>
)

export default BlogPage

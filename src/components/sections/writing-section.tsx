import Link from "next/link"

import { PostList } from "@/components/post-list"
import { posts } from "@/data/content"

const HOME_POSTS = 3

export function WritingSection() {
  return (
    <section id="writing" className="section">
      <div className="wrap">
        <div className="section-head section-head--row">
          <h2 className="h2">Writing</h2>
          <Link className="link" href="/blog">See all {posts.length} essays</Link>
        </div>
        <PostList posts={posts.slice(0, HOME_POSTS)} />
      </div>
    </section>
  )
}

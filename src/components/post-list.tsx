import Link from "next/link"

import type { Post } from "@/data/content"

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="plain">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="plain-row">
            <h3 className="h3">{post.title}</h3>
            <div>
              <p>{post.summary}</p>
              <p className="t-small">{post.publishedAt}, {post.readTime}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

import type { Post } from "@/data/content"

import { Row } from "./ui/row"
import { Rows } from "./ui/rows"

export const PostList = ({ posts, heading }: { posts: Post[]; heading?: "h2" | "h3" }) => (
  <Rows>
    {posts.map((post) => (
      <Row key={post.slug} href={`/blog/${post.slug}`} title={post.title} meta={`${post.publishedAt}, ${post.readTime}`} as={heading}><p className="text-pretty">{post.summary}</p></Row>
    ))}
  </Rows>
)

import { PostList } from "@/components/post-list"
import { Section } from "@/components/ui/section"
import { TextLink } from "@/components/ui/text-link"
import { posts } from "@/data/content"

const HOME_POSTS = 3

export const WritingSection = () => (
  <Section id="writing" title="Notes from the field" scene="call" intro={<><p>What worked, what broke and what I’d do again, from building agents for real teams.</p><TextLink href="/blog" className="mt-5 inline-block">See all {posts.length} essays</TextLink></>}>
    <PostList posts={posts.slice(0, HOME_POSTS)} />
  </Section>
)

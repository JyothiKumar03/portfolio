import type { ReactNode } from "react"

import { Halves } from "./halves"
import { TextLink } from "./text-link"

type OpeningProps = {
  title: string
  as?: "h1" | "h2"
  back?: { href: string; label: string }
  /** the picture on the right */
  picture: ReactNode
  children?: ReactNode
}

/** How every section and every page begins: the words on the left, a picture on the right. */
export const Opening = ({ title, as: Tag = "h2", back, picture, children }: OpeningProps) => (
  <Halves
    className="mb-12 items-center gap-y-8 lg:mb-16"
    left={
      <>
        {back ? <TextLink href={back.href} className="mb-5 inline-block text-small">{back.label}</TextLink> : null}
        <Tag className="max-w-[16ch] font-display text-title text-balance text-ink">{title}</Tag>
        {children ? <div className="mt-5 max-w-[46ch] text-pretty">{children}</div> : null}
      </>
    }
  >
    {picture}
  </Halves>
)

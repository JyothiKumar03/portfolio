import type { ComponentProps } from "react"

import { Opening } from "./opening"
import { Wrap } from "./wrap"

/** The top of every inner page: the same opening as a homepage section. */
export const PageHead = (props: Omit<ComponentProps<typeof Opening>, "as">) => (
  <Wrap className="pt-[calc(var(--spacing-nav)+3rem)]"><Opening as="h1" {...props} /></Wrap>
)

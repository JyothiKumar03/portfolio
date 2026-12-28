import Link from "next/link"
import type { ReactNode } from "react"

import { cn, curly } from "@/lib/utils"

import { Halves } from "./halves"
import { LINKED_TITLE } from "./linked-title"

type RowProps = {
  title: string
  meta?: ReactNode
  href?: string
  as?: "h2" | "h3"
  sticky?: boolean
  /** one short line each: the meta moves beside the title */
  compact?: boolean
  children: ReactNode
}

/** The one list row: a name on the left, its words on the right. */
export const Row = ({ title, meta, href, as: Tag = "h3", sticky, compact, children }: RowProps) => {
  const row = (
    <Halves
      className={cn("border-t border-line", compact ? "items-baseline gap-y-1 py-5" : "py-8")}
      left={
        <div className={cn("lg:pr-12", sticky && "lg:sticky lg:top-28", compact && "sm:flex sm:items-baseline sm:justify-between sm:gap-x-6")}>
          <Tag className={cn("max-w-[26ch] text-balance", LINKED_TITLE)}>{curly(title)}</Tag>
          {meta ? <p className={cn("text-small text-muted", compact ? "shrink-0 whitespace-nowrap" : "mt-1.5")}>{meta}</p> : null}
        </div>
      }
    >
      <div className="max-w-[56ch] text-pretty">{children}</div>
    </Halves>
  )
  return href ? <Link href={href} className="group block">{row}</Link> : row
}

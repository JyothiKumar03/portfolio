import Link from "next/link"
import type { ComponentProps } from "react"

import { site } from "@/data/content"

const PROFILES = new Set<string>(Object.values(site.social))

export type SmartLinkProps = ComponentProps<"a"> & { href: string }

/** Next's Link inside the site, a new tab for other sites, a plain anchor for mail and files. */
export const SmartLink = ({ href, ...props }: SmartLinkProps) => {
  if (href.startsWith("http")) return <a href={href} target="_blank" rel={PROFILES.has(href) ? "me noreferrer" : "noreferrer"} {...props} />
  if (href.startsWith("/") && !href.includes(".")) return <Link href={href} {...props} />
  return <a href={href} {...props} />
}

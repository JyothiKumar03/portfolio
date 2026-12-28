import type { ReactNode } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { cn, curly } from "@/lib/utils"

import { TextLink } from "./ui/text-link"

const PROSE = cn(
  "text-pretty [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_p]:mb-5",
  "[&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:font-display [&_h3]:text-heading [&_h3]:text-ink [&_strong]:font-semibold [&_strong]:text-ink",
  "[&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-3 [&_li]:marker:text-muted",
  "[&_blockquote]:my-8 [&_blockquote]:border-l-2 [&_blockquote]:border-marigold [&_blockquote]:pl-5 [&_blockquote]:font-display [&_blockquote]:text-ink",
  "[&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-ink/8 [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.86em]",
  "[&_pre]:my-8 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:bg-raised [&_pre]:p-5 [&_pre]:text-small [&_pre]:text-ink",
  "[&_hr]:my-12 [&_th]:font-medium [&_th]:text-ink [&_td]:border-b [&_td]:p-3 [&_td]:align-top [&_th]:border-b [&_th]:p-3 [&_th]:text-left"
)

/** Code keeps its straight quotes. */
const curlyProse = (text: string) => text.split(/(```[\s\S]*?```|`[^`]*`)/).map((part, i) => (i % 2 ? part : curly(part))).join("")

const MarkdownLink = ({ href = "", children }: { href?: string; children?: ReactNode }) => <TextLink href={href}>{children}</TextLink>

const MarkdownTable = ({ children }: { children?: ReactNode }) => (
  <div className="my-8 overflow-x-auto"><table className="w-full border-collapse text-small">{children}</table></div>
)

export const Prose = ({ children }: { children: string }) => (
  <div className={PROSE}>
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: MarkdownLink, table: MarkdownTable }}>{curlyProse(children)}</ReactMarkdown>
  </div>
)

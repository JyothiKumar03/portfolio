import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Tell tailwind-merge about our own type sizes, so they are not mistaken for text colours.
const merge = extendTailwindMerge({
  extend: { theme: { text: ["display", "title", "heading", "copy", "small"] } },
})

export const cn = (...inputs: ClassValue[]) => merge(clsx(inputs))

/** The item after this one, going back to the first at the end. */
export const nextIn = <Item extends { slug: string }>(items: readonly Item[], slug: string) =>
  items[(items.findIndex((item) => item.slug === slug) + 1) % items.length]

/** Proper quote marks in place of typewriter ones. */
export const curly = (text: string) => text.replace(/(^|[\s([])"/g, "$1“").replaceAll('"', "”").replace(/(^|[\s([“])'/g, "$1‘").replaceAll("'", "’")

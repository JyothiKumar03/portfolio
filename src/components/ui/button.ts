import { cn } from "@/lib/utils"

const BASE = "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg font-medium whitespace-nowrap transition-[background-color,transform] duration-150 active:scale-[0.98]"
const LOOKS = {
  primary: "bg-clay text-raised hover:bg-clay-deep",
  quiet: "border border-line text-ink hover:bg-raised",
}
const SIZES = { md: "h-12 px-6 text-copy", sm: "h-10 px-4 text-small" }

export const buttonStyle = (look: keyof typeof LOOKS = "primary", size: keyof typeof SIZES = "md", className?: string) => cn(BASE, LOOKS[look], SIZES[size], className)

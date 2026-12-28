import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

/** The one container. Every section's content lines up on its edges. */
export const Wrap = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={cn("mx-auto w-[min(100%-2*var(--gutter),80rem)]", className)} {...props} />
)

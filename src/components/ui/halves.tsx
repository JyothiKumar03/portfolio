import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"

type HalvesProps = ComponentProps<"div"> & { left: ReactNode }

/** Two equal columns. Everything on the site meets at this one centre line. */
export const Halves = ({ left, className, children, ...props }: HalvesProps) => (
  <div className={cn("grid gap-x-6 gap-y-3 lg:grid-cols-2", className)} {...props}>
    <div className="min-w-0">{left}</div>
    <div className="min-w-0">{children}</div>
  </div>
)

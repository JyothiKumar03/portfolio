import { cn } from "@/lib/utils"

import { SmartLink, type SmartLinkProps } from "./smart-link"

export const TextLink = ({ className, ...props }: SmartLinkProps) => (
  <SmartLink className={cn("font-medium text-ink underline decoration-ink/35 decoration-1 underline-offset-[5px] transition-colors hover:decoration-ink", className)} {...props} />
)

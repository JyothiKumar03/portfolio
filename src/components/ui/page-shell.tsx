import type { ReactNode } from "react"

import { SiteClosing } from "@/components/site-closing"
import { SiteHeader } from "@/components/site-header"

export const PageShell = ({ children }: { children: ReactNode }) => (
  <>
    <SiteHeader />
    <main>{children}</main>
    <SiteClosing />
  </>
)

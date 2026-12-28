import type { ReactNode } from "react"

/** A list of rows, closed with a line at its foot. */
export const Rows = ({ children }: { children: ReactNode }) => <div className="border-b border-line">{children}</div>

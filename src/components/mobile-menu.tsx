"use client"

import { useEffect } from "react"

import { MAILTO, NAV_LINKS, PROFILE_LINKS } from "@/data/nav"

import { buttonStyle } from "./ui/button"
import { SmartLink } from "./ui/smart-link"

export const MobileMenu = ({ onClose }: { onClose: () => void }) => {
  // Hold the page still, and close on Escape or when the desktop links return.
  useEffect(() => {
    const before = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const covered = document.querySelectorAll<HTMLElement>("main, footer")
    covered.forEach((element) => { element.inert = true })
    const desktop = window.matchMedia("(min-width: 64rem)")
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    desktop.addEventListener("change", onClose)
    return () => {
      document.body.style.overflow = before
      covered.forEach((element) => { element.inert = false })
      window.removeEventListener("keydown", onKey)
      desktop.removeEventListener("change", onClose)
    }
  }, [onClose])

  return (
    <div id="site-menu" className="fixed inset-x-0 top-nav bottom-0 overflow-y-auto bg-paper px-gutter pb-8 lg:hidden">
      <nav aria-label="Mobile">
        {[...NAV_LINKS, ...PROFILE_LINKS].map((link) => (
          <SmartLink key={link.href} href={link.href} onClick={onClose} className="flex h-15 items-center border-b border-line font-display text-heading text-ink">{link.label}</SmartLink>
        ))}
      </nav>
      <a href={MAILTO} onClick={onClose} className={buttonStyle("primary", "md", "mt-8 w-full")}>Email me</a>
    </div>
  )
}

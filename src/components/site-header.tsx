"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useRef, useState } from "react"
import { Github, Linkedin, Menu, X } from "lucide-react"

import { site } from "@/data/content"
import { isCurrent, MAILTO, NAV_LINKS } from "@/data/nav"
import { useScrolled } from "@/lib/use-scrolled"
import { cn } from "@/lib/utils"

import { MobileMenu } from "./mobile-menu"
import { buttonStyle } from "./ui/button"
import { ICON_BUTTON } from "./ui/icon-button"
import { SmartLink } from "./ui/smart-link"
import { Wrap } from "./ui/wrap"

export const SiteHeader = () => {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const path = usePathname()
  const overSky = path === "/" && !scrolled && !open
  const menuButton = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => {
    setOpen(false)
    menuButton.current?.focus()
  }, [])

  return (
    <header className={cn("fixed inset-x-0 top-0 z-30 h-nav border-b transition-colors duration-300", overSky ? "border-transparent" : "border-line bg-paper")}>
      <Wrap className="flex h-full items-center gap-10">
        <Link href="/" className="font-display text-heading leading-none whitespace-nowrap text-ink">Jyothi Kumar</Link>
        <nav aria-label="Primary" className="flex gap-7 max-lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} aria-current={isCurrent(link, path) ? "page" : undefined} className="py-2 text-small font-medium text-ink decoration-marigold decoration-2 underline-offset-[7px] hover:underline aria-[current]:underline">{link.label}</Link>
          ))}
        </nav>
        <div className={cn("ml-auto flex items-center gap-1 rounded-lg max-lg:-mr-3", overSky && "lg:bg-raised")}>
          <SmartLink href={site.social.github} aria-label="GitHub profile" className={ICON_BUTTON}><Github size={19} aria-hidden="true" /></SmartLink>
          <SmartLink href={site.social.linkedin} aria-label="LinkedIn profile" className={ICON_BUTTON}><Linkedin size={19} aria-hidden="true" /></SmartLink>
          <a href={MAILTO} className={buttonStyle("quiet", "sm", cn("ml-2 max-lg:hidden", overSky && "hidden"))}>Email me</a>
          <button ref={menuButton} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)} className={cn(ICON_BUTTON, "lg:hidden")}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </Wrap>
      {open ? <MobileMenu onClose={close} /> : null}
    </header>
  )
}

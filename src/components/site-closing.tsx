import Image from "next/image"

import { farmImage } from "@/data/farm"
import { FOOTER_LINKS, MAILTO } from "@/data/nav"

import { buttonStyle } from "./ui/button"
import { SmartLink } from "./ui/smart-link"
import { Wrap } from "./ui/wrap"

/** Every page ends back in the field. */
export const SiteClosing = () => (
  <footer id="contact">
    <Wrap className="pt-section">
      <h2 className="max-w-[16ch] font-display text-title text-balance text-ink">What should we plant next?</h2>
      <p className="mt-5 max-w-[46ch] text-pretty">Tell me about the work that eats your team’s week. I build agents, Claude Code skills and automations, remotely from Hyderabad.</p>
      <a href={MAILTO} className={buttonStyle("primary", "md", "mt-6")}>Email me</a>
    </Wrap>
    <div className="relative h-72 sm:h-96 lg:h-[max(26rem,32.6vw)]">
      <Image src={farmImage("field")} alt="" fill quality={90} sizes="(max-width: 1023px) 1200px, 100vw" className="mask-t-from-65% object-cover object-[12%_100%]" />
    </div>
    <Wrap className="flex flex-wrap justify-between gap-x-10 gap-y-4 py-8 text-small text-muted">
      <p>© {new Date().getFullYear()} Jyothi Kumar Dummala. Product names and logos are trademarks of their owners.</p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-3.5 gap-y-2 sm:gap-x-5">
        {FOOTER_LINKS.map((link) => <SmartLink key={link.href} href={link.href} className="text-ink underline-offset-4 hover:underline max-sm:py-1.5">{link.label}</SmartLink>)}
      </nav>
    </Wrap>
  </footer>
)

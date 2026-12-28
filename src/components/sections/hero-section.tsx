import Image from "next/image"

import { Petals } from "@/components/petals"
import { buttonStyle } from "@/components/ui/button"
import { Wrap } from "@/components/ui/wrap"
import { currentSeason, farmImage } from "@/data/farm"
import { MAILTO } from "@/data/nav"

/** The whole painting. Phones see its left side, where one farmhand plants under an open sky. */
export const HeroSection = () => (
  <section id="top" className="relative isolate min-h-svh overflow-hidden bg-sky">
    <Image
      src={farmImage("farm")} alt="Five brass farmhands at work on a farm in Telangana, between a paddy field and a large mango tree"
      fill priority quality={90} sizes="(max-aspect-ratio: 16/9) 178vh, 100vw" className="-z-10 object-cover object-[8%_100%] lg:object-[8%_70%] xl:object-[30%_70%]"
    />
    {currentSeason() === "blossom" ? <Petals /> : null}
    <Wrap className="pt-[calc(var(--spacing-nav)+1.25rem)] lg:pt-[calc(var(--spacing-nav)+1.5svh)]">
      <h1 className="max-w-[11ch] font-display text-display text-ink lg:max-w-[7em]">I put AI agents to work.</h1>
      <p className="mt-4 max-w-[27rem] text-pretty xl:max-w-[31rem] text-ink">The dull work gets done, and your team gets its week back. <br className="max-xl:hidden" />I’m Jyothi Kumar, an applied AI engineer in Hyderabad.</p>
      <a href={MAILTO} className={buttonStyle("primary", "md", "mt-5")}>Email me</a>
    </Wrap>
  </section>
)

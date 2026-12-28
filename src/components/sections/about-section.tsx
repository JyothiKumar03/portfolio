import Image from "next/image"

import { Halves } from "@/components/ui/halves"
import { Wrap } from "@/components/ui/wrap"

const Portrait = () => (
  <div className="relative aspect-square overflow-hidden rounded-xl">
    <Image src="/images/profile.jpeg" alt="Jyothi Kumar Dummala" fill sizes="(max-width: 1023px) 100vw, 628px" className="object-cover" />
  </div>
)

export const AboutSection = () => (
  <section id="about">
    <Wrap className="py-section">
      <Halves left={<Portrait />} className="items-center gap-y-8">
        <div className="lg:pl-12">
          <h2 className="max-w-[16ch] font-display text-title text-balance text-ink">I walk the field first</h2>
          <div className="mt-5 grid max-w-[46ch] gap-4 text-pretty">
            <p>Before I build anything, I talk to the people who do it, learn how their industry runs, and find out what is really slowing them down.</p>
            <p>Then I test the options, and keep the simplest one that does the job well.</p>
            <p>And I don’t leave at launch. I stay for the tracing, the evals and the errors, until the team is comfortable using what we built.</p>
          </div>
        </div>
      </Halves>
    </Wrap>
  </section>
)

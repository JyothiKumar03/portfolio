import type { ReactNode } from "react"

import type { SceneName } from "@/data/farm"

import { Opening } from "./opening"
import { Scene } from "./scene"
import { Wrap } from "./wrap"

type SectionProps = { id: string; title: string; scene: SceneName; intro: ReactNode; children: ReactNode }

export const Section = ({ id, title, scene, intro, children }: SectionProps) => (
  <section id={id}>
    <Wrap className="py-section">
      <Opening title={title} picture={<Scene name={scene} />}>{intro}</Opening>
      {children}
    </Wrap>
  </section>
)

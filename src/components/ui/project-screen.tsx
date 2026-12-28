import Image from "next/image"
import type { CSSProperties } from "react"

import { farmImage } from "@/data/farm"
import type { Screen } from "@/data/project-cards"

type ProjectScreenProps = { screen: Screen; priority?: boolean }

const FRAME = 4 / 3

/** Places the image so that only its chosen part fills the frame. */
const focusStyle = ({ width, height, focus }: Screen): CSSProperties => ({
  width: `${100 / focus.w}%`,
  left: `${(-focus.x / focus.w) * 100}%`,
  top: `${((-focus.y * FRAME * height) / (focus.w * width)) * 100}%`,
})

/** One readable part of a real screenshot, resting on the painting's sky. Same frame as every scene. */
export const ProjectScreen = ({ screen, priority }: ProjectScreenProps) => (
  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-sky bg-cover p-[7%]" style={{ backgroundImage: `url(${farmImage("sky")})` }}>
    <div className="relative size-full overflow-hidden rounded-lg shadow-[0_18px_40px_-18px_rgb(74_44_16/0.45)]">
      <Image
        src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="(max-width: 639px) 200vw, 1200px" priority={priority}
        style={focusStyle(screen)} className="absolute block h-auto max-w-none transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
  </div>
)

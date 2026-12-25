import Image from "next/image"

import type { Screen as ScreenData } from "@/data/project-cards"

// A real screenshot of the project, in a frame with a hairline edge.
export function Screen({ screen, sizes, priority }: { screen: ScreenData; sizes: string; priority?: boolean }) {
  return (
    <div className="frame screen">
      <Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes={sizes} priority={priority} />
    </div>
  )
}

import Image from "next/image"

import { farmScene, type SceneName } from "@/data/farm"

/** One detail of the painting, always in the same frame. */
export const Scene = ({ name, priority }: { name: SceneName; priority?: boolean }) => {
  const { src, alt } = farmScene(name)
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
      <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 1023px) 100vw, 628px" className="object-cover" />
    </div>
  )
}

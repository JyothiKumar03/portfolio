import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

export const alt = "Jyothi Kumar Dummala, applied AI engineer in Hyderabad, India"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const OpengraphImage = async () => {
  const farm = await readFile(join(process.cwd(), "src/app/og-farm.jpg"), "base64")
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: 60, color: "#2b2013", backgroundImage: `url(data:image/jpeg;base64,${farm})`, backgroundSize: "1200px 630px" }}>
        <span style={{ fontSize: 58, letterSpacing: -1.5 }}>Jyothi Kumar</span>
        <span style={{ marginTop: 8, fontSize: 30 }}>I put AI agents to work</span>
      </div>
    ),
    size,
  )
}

export default OpengraphImage

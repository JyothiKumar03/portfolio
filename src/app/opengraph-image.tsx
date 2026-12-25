import { ImageResponse } from "next/og"

export const alt = "Jyothi Kumar Dummala, applied AI engineer in Hyderabad, India"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#ddd6c6",
          color: "#2a2a26",
        }}
      >
        <div style={{ fontSize: 34 }}>Jyothi Kumar Dummala</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 1.1, letterSpacing: -2 }}>
          <span>I build AI agents</span>
          <span style={{ color: "#4f6238" }}>that do the work.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#59574e" }}>
          <span>Applied AI engineer · Hyderabad, India</span>
          <span>jk-ai.in</span>
        </div>
      </div>
    ),
    size,
  )
}

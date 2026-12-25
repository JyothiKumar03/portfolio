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
          background: "#151515",
          color: "#f7f7f5",
        }}
      >
        <div style={{ fontSize: 34 }}>Jyothi Kumar Dummala</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 80, lineHeight: 1.1, letterSpacing: -2 }}>
          <span>I build AI agents</span>
          <span>that finish the job.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#b5b5b0" }}>
          <span>Applied AI engineer, Hyderabad, India</span>
          <span>jk-ai.in</span>
        </div>
      </div>
    ),
    size,
  )
}

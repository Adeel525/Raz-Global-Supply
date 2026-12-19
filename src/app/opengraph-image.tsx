import { ImageResponse } from "next/og"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#071525", color: "#F5F4F0", padding: "72px" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#D7B36A" }}>TRADE WITHOUT BORDERS</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>RAZ</div>
            <div style={{ fontSize: 28, letterSpacing: 8, color: "#AAB4C0" }}>GLOBAL SUPPLY</div>
          </div>
          <div style={{ fontSize: 32 }}>Moving Business Forward. Across Markets.</div>
        </div>
      </div>
    ),
    size,
  )
}

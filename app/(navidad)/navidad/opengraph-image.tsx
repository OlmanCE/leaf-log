import { ImageResponse } from "next/og"

export const alt = "Feliz Navidad · Eymi Plantas"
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
          alignItems: "center",
          justifyContent: "center",
          background: "#133423",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "56px 96px",
            background: "#fffaf0",
            borderRadius: 32,
            border: "3px solid #b8893b",
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: 8, color: "#8a6a35" }}>
            EYMI PLANTAS TE DESEA
          </div>
          <div
            style={{
              fontSize: 120,
              fontStyle: "italic",
              fontWeight: 700,
              color: "#9e2a2b",
              marginTop: 8,
            }}
          >
            Feliz Navidad
          </div>
          <div style={{ fontSize: 34, color: "#2f6b45", marginTop: 12 }}>
            Paz, alegría y muchas bendiciones
          </div>
        </div>
      </div>
    ),
    size
  )
}

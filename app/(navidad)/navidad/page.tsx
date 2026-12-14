import type { Metadata } from "next"
import { Playfair_Display } from "next/font/google"
import styles from "./navidad.module.css"
import { Envelope } from "./envelope"
import { Sky } from "./sky"

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://feliznavidad.eymiplantas.com"),
  title: { absolute: "Feliz Navidad · Eymi Plantas" },
  description:
    "Un mensaje de Navidad lleno de bendiciones, con cariño de Eymi Plantas.",
  openGraph: {
    title: "Feliz Navidad · Eymi Plantas",
    description: "Un mensaje de Navidad lleno de bendiciones para ti y los tuyos.",
    url: "/",
    siteName: "Eymi Plantas",
    locale: "es_ES",
    type: "website",
  },
}

const LEAF =
  "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"

// Posiciones deterministas (sin Math.random) para evitar diferencias de hidratación
const SNOW = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + ((i * 7) % 5),
  duration: 9 + ((i * 13) % 9),
  delay: -((i * 11) % 17),
  drift: ((i * 29) % 40) - 20,
  opacity: 0.35 + ((i * 3) % 6) / 10,
}))

function Wreath() {
  const leaves = Array.from({ length: 16 }, (_, i) => i * (360 / 16))
  const berries = [20, 110, 200, 290]
  return (
    <svg viewBox="0 0 120 120" className={styles.wreath} aria-hidden="true">
      {leaves.map((deg, i) => (
        <g key={deg} transform={`rotate(${deg} 60 60) translate(60 14) rotate(${i % 2 ? 60 : 20}) scale(0.95) translate(-12 -12)`}>
          <path d={LEAF} fill={i % 2 ? "#2f6b45" : "#3f8a59"} />
          <path
            d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
            stroke="#1d4a2e"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}
      {berries.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          <circle cx="60" cy="13" r="3.6" fill="#b3282d" />
          <circle cx="66" cy="16" r="3" fill="#c9393e" />
        </g>
      ))}
      <path
        d="M52 104c4-6 12-6 16 0M60 98v8"
        stroke="#b3282d"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export default function NavidadPage() {
  return (
    <div className={styles.scene}>
      <Sky />
      <div className={styles.snow} aria-hidden="true">
        {SNOW.map((f, i) => (
          <span
            key={i}
            style={
              {
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                "--drift": `${f.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <Envelope titleClassName={`${playfair.className} ${styles.envPaperTitle}`}>
      <main className={styles.card}>
        <Wreath />

        <p className={styles.eyebrow}>Eymi Plantas te desea</p>
        <h1 className={`${playfair.className} ${styles.title}`}>
          Feliz Navidad
        </h1>

        <div className={styles.divider} aria-hidden="true">
          <span />
          <svg viewBox="0 0 24 24">
            <path d={LEAF} />
          </svg>
          <span />
        </div>

        <div className={styles.message}>
          <p>
            Que esta Navidad llene tu hogar de paz, tu mesa de alegría y tu
            corazón de esperanza.
          </p>
          <p>
            Así como cada planta crece con amor, paciencia y un poco de luz,
            deseamos que tus sueños florezcan en el año que viene.
          </p>
          <p>
            Que Dios te bendiga a ti y a los tuyos en estas fiestas y siempre.
          </p>
        </div>

        <p className={`${playfair.className} ${styles.signature}`}>
          Con cariño,
          <br />
          <strong>Eymi Plantas</strong>
        </p>
      </main>
      </Envelope>
    </div>
  )
}

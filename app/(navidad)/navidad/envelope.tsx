"use client"

import { useEffect, useState } from "react"
import styles from "./navidad.module.css"

type Stage = "closed" | "opening" | "revealing" | "open"

const LEAF =
  "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"

export function Envelope({
  titleClassName,
  children,
}: {
  titleClassName: string
  children: React.ReactNode
}) {
  const [stage, setStage] = useState<Stage>("closed")

  // Con "reducir movimiento" se muestra la carta directamente
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("open")
    }
  }, [])

  function open() {
    if (stage !== "closed") return
    setStage("opening")
    setTimeout(() => setStage("revealing"), 1500)
    setTimeout(() => setStage("open"), 2300)
  }

  const showCard = stage === "revealing" || stage === "open"
  const showEnvelope = stage !== "open"

  return (
    <div className={styles.envelopeStage} data-stage={stage}>
      {showCard && children}

      {showEnvelope && (
        <div className={showCard ? styles.envOverlay : styles.envWrap}>
          <button
            type="button"
            className={styles.envelope}
            onClick={open}
            aria-label="Abrir la carta"
          >
            <span className={styles.envBack} />
            <span className={styles.envPaper}>
              <span className={titleClassName}>Feliz Navidad</span>
            </span>
            <span className={styles.envFront} />
            <span className={styles.envFlap} />
            <span className={styles.envSeal}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={LEAF} />
              </svg>
            </span>
          </button>

          <p className={styles.envHint}>
            Tienes una carta de <strong>Eymi Plantas</strong>
            <br />
            Toca el sobre para abrirla
          </p>
        </div>
      )}
    </div>
  )
}

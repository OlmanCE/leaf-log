import styles from "./navidad.module.css"

// Reno en silueta, mirando a la derecha, en pose de vuelo
function Reindeer({ x, y, phase }: { x: number; y: number; phase: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      className={styles.reindeer}
      style={{ animationDelay: `${phase}s` }}
    >
      <ellipse cx="22" cy="20" rx="13" ry="5.5" />
      <path d="M31 17.5 L38 8.5 L42 10.5 L35 21 Z" />
      <ellipse cx="42" cy="9" rx="5" ry="2.8" transform="rotate(-15 42 9)" />
      <path d="M9.5 18 l-4 -2.5 l1 3.5 Z" />
      <g fill="none" strokeLinecap="round">
        <path d="M39 6.5 l-3 -5.5 M37.2 3.3 l-3.2 0.4 M41 6 l1 -5.5 M41.6 2.6 l3 -1.6" strokeWidth="1.4" />
        <path d="M31 23 l7 5 M29 24 l5 7.5 M14 23 l-8 4 M16 24.5 l-6 7" strokeWidth="2.4" />
      </g>
    </g>
  )
}

export function Sky() {
  return (
    <div className={styles.sky} aria-hidden="true">
      <div className={styles.moon} />

      <div className={styles.sleighTrack}>
        <svg viewBox="0 0 250 64" className={styles.sleigh}>
          <g fill="#f3e3c0" stroke="#f3e3c0">
            {/* Riendas */}
            <path
              d="M92 34 Q125 30 150 33 Q175 30 197 27"
              fill="none"
              strokeWidth="0.9"
              opacity="0.8"
            />

            <Reindeer x={140} y={14} phase={0} />
            <Reindeer x={190} y={6} phase={0.3} />

            {/* Trineo */}
            <path
              d="M14 30 Q16 44 30 46 L80 46 Q92 46 96 34 L96 30 Z"
              stroke="none"
            />
            <path
              d="M6 52 L86 52 Q98 52 100 42"
              fill="none"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path d="M30 46 v6 M70 46 v6" strokeWidth="2.2" />

            {/* Saco de regalos */}
            <path d="M18 31 Q14 14 30 12 Q44 14 40 31 Z" stroke="none" />
            <path d="M27 13 l-3 -5 M31 13 l3 -5" strokeWidth="1.6" strokeLinecap="round" fill="none" />

            {/* Santa */}
            <path d="M48 31 Q47 17 60 16 Q72 17 72 31 Z" stroke="none" />
            <circle cx="62" cy="12" r="5" stroke="none" />
            <path d="M57 9 Q62 0 72 4 L67 9 Z" stroke="none" />
            <circle cx="73" cy="4.5" r="1.8" stroke="none" />
            <path d="M70 21 L84 27" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  )
}

import React, { useEffect, useRef, useState } from 'react'

const MILESTONES = [
  {
    x: 90,
    y: 156,
    degree: 'B.Tech (IT)',
    detail: 'Punjab Technical University',
    year: '2011',
    align: 'start',
    dx: 0,
    dy: -36,
  },
  {
    x: 285,
    y: 126,
    degree: 'M.Tech (IT)',
    detail: 'Assam Univ. · Network-on-Chip',
    year: '2013',
    align: 'middle',
    dx: 0,
    dy: -36,
  },
  {
    x: 485,
    y: 88,
    degree: 'Ph.D. (CSE)',
    detail: 'Assam Univ. · Hardware Security',
    year: '2019',
    align: 'middle',
    dx: 0,
    dy: -36,
  },
  {
    x: 680,
    y: 48,
    degree: 'Scientist D',
    detail: 'CSIR–NEIST, Jorhat',
    year: 'Present',
    align: 'end',
    dx: -10,
    dy: -28,
    current: true,
  },
]

// Exact cubic segments matching the original curve
const SEGMENTS = [
  'M 90 156 C 175 148, 225 133, 285 126',
  'M 285 126 C 365 117, 420 99, 485 88',
  'M 485 88 C 565 74, 620 58, 680 48',
]

const FULL_CURVE_D =
  'M 90 156 C 175 148, 225 133, 285 126 C 365 117, 420 99, 485 88 C 565 74, 620 58, 680 48'

const SEGMENT_DURATION = 720 // ms per hop
const NODE_START_DELAY = 500 // first node appears shortly after entering view

const EducationDetails = () => {
  const containerRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.9 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const totalAnimationMs =
    NODE_START_DELAY + SEGMENTS.length * SEGMENT_DURATION

  return (
    <div ref={containerRef} className="w-full py-4">
      <svg
        viewBox="0 0 760 205"
        className="h-auto w-full text-ink"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Academic trajectory from B.Tech to Scientist D at CSIR-NEIST"
      >
        <defs>
          <linearGradient id="journeyGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-cs)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--color-cs)" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Baseline */}
        <line
          x1="40"
          y1="184"
          x2="720"
          y2="184"
          stroke="currentColor"
          strokeOpacity="0.15"
          strokeWidth="1"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 500ms ease',
          }}
        />

        {/* Area Fill fades in once the curve finishes */}
        <path
          d={`${FULL_CURVE_D} L 680 184 L 90 184 Z`}
          fill="url(#journeyGlow)"
          style={{
            opacity: visible ? 1 : 0,
            transition: `opacity 700ms ease ${totalAnimationMs - 150}ms`,
          }}
        />

        {/* Segment-by-segment trajectory (synced to each point) */}
        {SEGMENTS.map((d, i) => {
          const delay = NODE_START_DELAY + i * SEGMENT_DURATION
          return (
            <path
              key={i}
              d={d}
              pathLength={1}
              stroke="var(--color-cs)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeDasharray="1"
              strokeDashoffset={visible ? 0 : 1}
              style={{
                transition: `stroke-dashoffset ${SEGMENT_DURATION}ms linear ${delay}ms`,
              }}
            />
          )
        })}

        {/* Drop-lines & Milestones arriving at the end of each segment */}
        {MILESTONES.map((m, idx) => {
          const arriveAt =
            idx === 0
              ? 0
              : NODE_START_DELAY + idx * SEGMENT_DURATION

          return (
            <g key={idx}>
              <line
                x1={m.x}
                y1={m.y}
                x2={m.x}
                y2="184"
                stroke="var(--color-cs)"
                strokeOpacity={m.current ? 0.5 : 0.25}
                strokeWidth="1"
                strokeDasharray="1 3"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: `opacity 260ms ease ${arriveAt}ms`,
                }}
              />

              <g
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(5px)',
                  transition: `opacity 280ms ease-out ${arriveAt}ms, transform 280ms ease-out ${arriveAt}ms`,
                }}
              >
                {m.current && (
                  <circle
                    cx={m.x}
                    cy={m.y}
                    r="10"
                    fill="var(--color-cs)"
                    fillOpacity="0.2"
                    className={visible ? 'animate-pulse' : ''}
                  />
                )}

                <circle
                  cx={m.x}
                  cy={m.y}
                  r={m.current ? '4.8' : '4'}
                  fill={m.current ? 'var(--color-cs)' : 'var(--color-canvas)'}
                  stroke="var(--color-cs)"
                  strokeWidth="1"
                />

                <text
                  x={m.x + m.dx}
                  y={m.y + m.dy}
                  textAnchor={m.align}
                  fill={m.current ? 'var(--color-cs)' : 'var(--color-ink)'}
                  fontSize="8.5"
                  fontWeight="600"
                  fontFamily="monospace"
                >
                  {m.degree}
                </text>

                <text
                  x={m.x + m.dx}
                  y={m.y + m.dy + 12}
                  textAnchor={m.align}
                  fill="currentColor"
                  fillOpacity="0.6"
                  fontSize="7.5"
                  fontFamily="monospace"
                >
                  {m.detail}
                </text>

                <text
                  x={m.x}
                  y={197}
                  textAnchor={m.align}
                  fill={m.current ? 'var(--color-cs)' : 'currentColor'}
                  fillOpacity={m.current ? 1 : 0.55}
                  fontSize="8"
                  fontWeight="600"
                  fontFamily="monospace"
                >
                  {m.year}
                </text>
              </g>
            </g>
          )
        })}

        {/* Chalkboard Annotation */}
        <text
          x="44"
          y="26"
          fill="var(--color-cs)"
          fontSize="8"
          fontFamily="monospace"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 400ms ease',
          }}
        >
          // Journey So Far
        </text>
      </svg>
    </div>
  )
}

export default EducationDetails
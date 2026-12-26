import React from 'react'

const AREAS = [
  {
    id: 'biology',
    label: 'Biology',
    angle: -90,
    side: 'left',
    calloutY: 78,
    note: 'Sequence modeling, regulatory networks, and omics workflows.',
  },
  {
    id: 'medical',
    label: 'Medical & Health',
    angle: 210,
    side: 'left',
    calloutY: 185,
    note: 'Cohort analytics, privacy-aware inference, and clinical support.',
  },
  {
    id: 'engineering',
    label: 'Engineering',
    angle: 150,
    side: 'left',
    calloutY: 292,
    note: 'Hardware security, NoC architectures, and resilient systems.',
  },
  {
    id: 'chemistry',
    label: 'Chemistry',
    angle: -30,
    side: 'right',
    calloutY: 78,
    note: 'Cheminformatics, reaction-space analysis, and molecular screening.',
  },
  {
    id: 'materials',
    label: 'Materials',
    angle: 30,
    side: 'right',
    calloutY: 185,
    note: 'Structure–property inference and functional solid characterization.',
  },
  {
    id: 'geoscience',
    label: 'Geoscience',
    angle: 90,
    side: 'right',
    calloutY: 292,
    note: 'Spatio-temporal climate, hazard, and regional station modeling.',
  },
]

const MONO_COLOR = 'var(--color-cs)'

const polar = (cx, cy, r, deg) => {
  const rad = (deg * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

const buildSpokeLine = (cx, cy, hubR, outer, nodeR, angleDeg) => {
  const start = polar(cx, cy, hubR, angleDeg)
  const end = polar(outer.x, outer.y, nodeR, angleDeg + 180)
  return {
    x1: start.x.toFixed(1),
    y1: start.y.toFixed(1),
    x2: end.x.toFixed(1),
    y2: end.y.toFixed(1),
  }
}

const buildRingArc = (cx, cy, orbitR, nodeR, startAngle, endAngle) => {
  const angularOffset = (nodeR / orbitR) * (180 / Math.PI) * 1.08
  const a1 = startAngle + angularOffset
  const a2 = endAngle - angularOffset
  const p1 = polar(cx, cy, orbitR, a1)
  const p2 = polar(cx, cy, orbitR, a2)
  return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${orbitR} ${orbitR} 0 0 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
}

const wrapText = (text, maxChars = 34) => {
  const words = text.split(' ')
  const lines = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (next.length <= maxChars) {
      current = next
    } else {
      if (current) lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines
}

export const AreaFigure = ({
  id,
  className = 'h-7 w-7',
  color = MONO_COLOR,
  x,
  y,
  size,
}) => {
  const svgProps =
    size !== undefined
      ? { x, y, width: size, height: size }
      : { className }

  switch (id) {
    case 'biology':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" {...svgProps}>
          <path
            d="M11 6C17 11 17 15 11 18C5 21 5 25 11 30"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M21 6C15 11 15 15 21 18C27 21 27 25 21 30"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <line x1="12" y1="10" x2="20" y2="10" stroke={color} strokeWidth="1.2" />
          <line x1="13" y1="18" x2="19" y2="18" stroke={color} strokeWidth="1.2" />
          <line x1="12" y1="26" x2="20" y2="26" stroke={color} strokeWidth="1.2" />
          <path
            d="M24 14C29 13 32 16 32 21C27 22 24 19 24 14Z"
            fill={color}
            fillOpacity="0.22"
            stroke={color}
            strokeWidth="1.3"
          />
        </svg>
      )
    case 'chemistry':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" {...svgProps}>
          <path
            d="M15 6H21M16 6V13L9.5 26.5C8.9 27.8 9.8 29.5 11.3 29.5H24.7C26.2 29.5 27.1 27.8 26.5 26.5L20 13V6"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M12.3 22H23.7L25.4 26.5C25.7 27.3 25.1 28.2 24.2 28.2H11.8C10.9 28.2 10.3 27.3 10.6 26.5L12.3 22Z"
            fill={color}
            fillOpacity="0.24"
          />
          <circle cx="16" cy="25" r="1.3" fill={color} />
          <circle cx="20.5" cy="23.8" r="1" fill={color} />
        </svg>
      )
    case 'materials':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" {...svgProps}>
          <polygon
            points="18,7 27.5,12.5 27.5,23.5 18,29 8.5,23.5 8.5,12.5"
            stroke={color}
            strokeWidth="1.5"
            fill={color}
            fillOpacity="0.12"
          />
          <line x1="18" y1="7" x2="18" y2="29" stroke={color} strokeOpacity="0.55" strokeWidth="1.1" />
          <line x1="8.5" y1="12.5" x2="27.5" y2="23.5" stroke={color} strokeOpacity="0.55" strokeWidth="1.1" />
          <line x1="27.5" y1="12.5" x2="8.5" y2="23.5" stroke={color} strokeOpacity="0.55" strokeWidth="1.1" />
          {[
            [18, 7],
            [27.5, 12.5],
            [27.5, 23.5],
            [18, 29],
            [8.5, 23.5],
            [8.5, 12.5],
            [18, 18],
          ].map(([px, py], i) => (
            <circle
              key={i}
              cx={px}
              cy={py}
              r="2.2"
              fill="var(--color-canvas)"
              stroke={color}
              strokeWidth="1.4"
            />
          ))}
        </svg>
      )
    case 'geoscience':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" {...svgProps}>
          <circle
            cx="18"
            cy="18"
            r="11"
            stroke={color}
            strokeWidth="1.5"
            fill={color}
            fillOpacity="0.12"
          />
          <path
            d="M10 15C13 14 15 16 17 14C19 12 22 13 25 11"
            stroke={color}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M9 27L16.5 18.5L21.5 24L25 20L30 27H9Z"
            fill="var(--color-surface)"
            stroke={color}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'engineering':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" {...svgProps}>
          <circle
            cx="14.5"
            cy="20.5"
            r="5"
            stroke={color}
            strokeWidth="1.5"
            fill={color}
            fillOpacity="0.15"
          />
          <circle cx="14.5" cy="20.5" r="1.8" fill={color} />
          <path
            d="M14.5 13.5V15.5M14.5 25.5V27.5M7.5 20.5H9.5M19.5 20.5H21.5M9.6 15.6L11 17M18 24L19.4 25.4M19.4 15.6L18 17M11 24L9.6 25.4"
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="24.5" cy="13.5" r="3.4" stroke={color} strokeWidth="1.4" />
          <path
            d="M24.5 8.8V10.1M24.5 16.9V18.2M19.8 13.5H21.1M27.9 13.5H29.2"
            stroke={color}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'medical':
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" {...svgProps}>
          <line x1="18" y1="6" x2="18" y2="30" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M11 11.5C14 9 16 10.5 18 13C20 10.5 22 9 25 11.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12.5 16.5C16 16.5 20 19.5 23.5 19.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M23.5 22.5C20 22.5 16 25.5 12.5 25.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="18" cy="7.2" r="2" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.3" />
        </svg>
      )
  }
}

const HubFigure = ({ cx, cy, color = MONO_COLOR }) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <rect
      x="-17"
      y="-27"
      width="34"
      height="22"
      rx="2.5"
      fill="var(--color-canvas)"
      stroke={color}
      strokeWidth="1.4"
    />
    <path
      d="M-21 -3H21L18 0.5H-18L-21 -3Z"
      fill={color}
      fillOpacity="0.32"
      stroke={color}
      strokeWidth="1.1"
    />
    <circle cx="0" cy="-16" r="6.5" stroke={color} strokeWidth="1.1" strokeDasharray="1.8 1.8" />
    <circle cx="0" cy="-16" r="2" fill={color} />
    <line x1="-6.5" y1="-16" x2="-2" y2="-16" stroke={color} strokeWidth="1" />
    <line x1="2" y1="-16" x2="6.5" y2="-16" stroke={color} strokeWidth="1" />
    <line x1="0" y1="-22.5" x2="0" y2="-18" stroke={color} strokeWidth="1" />
    <line x1="0" y1="-14" x2="0" y2="-9.5" stroke={color} strokeWidth="1" />
  </g>
)

const ResearchAreasSection = () => {
  const cx = 480
  const cy = 190
  const orbitR = 112
  const hubR = 44
  const nodeR = 34

  const nodes = AREAS.map((area) => ({
    ...area,
    outer: polar(cx, cy, orbitR, area.angle),
  }))

  const ringOrder = [...AREAS].sort((a, b) => a.angle - b.angle)
  const ringNodes = ringOrder.map((area) => ({
    ...area,
    outer: polar(cx, cy, orbitR, area.angle),
  }))

  return (
    <section id="research-areas" className="border-b border-muted/60">
      <div className="mx-auto max-w-[85%] border-x border-muted/60 p-6">
        <p className="font-mono text-base text-cs">// Figure 1 : research_domains</p>

        <div className="mt-4 flex items-center justify-center">
          <svg
            viewBox="0 0 960 380"
            className="h-auto w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Callout diagram centered on Computer Science with arrows linking Biology, Chemistry, Materials, Geoscience, Engineering, and Medical & Health to their research notes"
          >
            <defs>
              <marker
                id="calloutArrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={MONO_COLOR} fillOpacity="0.85" />
              </marker>
            </defs>

            {/* Outer ring arcs connecting adjacent domain nodes */}
            {ringNodes.map((node, i) => {
              const next = ringNodes[(i + 1) % ringNodes.length]
              const startAngle = node.angle
              const endAngle = next.angle < startAngle ? next.angle + 360 : next.angle
              return (
                <path
                  key={`arc-${node.id}`}
                  d={buildRingArc(cx, cy, orbitR, nodeR, startAngle, endAngle)}
                  stroke={MONO_COLOR}
                  strokeOpacity="0.4"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              )
            })}

            {/* Straight spokes from central Computer Science hub */}
            {nodes.map((node) => {
              const line = buildSpokeLine(cx, cy, hubR, node.outer, nodeR, node.angle)
              return (
                <line
                  key={`spoke-${node.id}`}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  stroke={MONO_COLOR}
                  strokeOpacity="0.52"
                  strokeWidth="1.4"
                />
              )
            })}

            {/* Callout arrows from each node to its note */}
            {nodes.map((node) => {
              const isLeft = node.side === 'left'
              const edgePt = polar(node.outer.x, node.outer.y, nodeR + 3, isLeft ? 180 : 0)
              const elbowX = isLeft ? edgePt.x - 24 : edgePt.x + 24
              const tipX = isLeft ? 236 : 724
              const textX = isLeft ? 226 : 734
              const anchor = isLeft ? 'end' : 'start'
              const noteLines = wrapText(node.note, 34)

              return (
                <g key={`callout-${node.id}`}>
                  <polyline
                    points={`${edgePt.x.toFixed(1)},${edgePt.y.toFixed(1)} ${elbowX.toFixed(1)},${node.calloutY} ${tipX},${node.calloutY}`}
                    stroke={MONO_COLOR}
                    strokeOpacity="0.65"
                    strokeWidth="1.25"
                    fill="none"
                    markerEnd="url(#calloutArrow)"
                  />

                  <text
                    x={textX}
                    y={node.calloutY - 8}
                    textAnchor={anchor}
                    fill="var(--color-ink)"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {node.label}
                  </text>

                  {noteLines.map((line, idx) => (
                    <text
                      key={line}
                      x={textX}
                      y={node.calloutY + 7 + idx * 12}
                      textAnchor={anchor}
                      fill="var(--color-muted)"
                      fontSize="9.5"
                      fontFamily="monospace"
                    >
                      {line}
                    </text>
                  ))}
                </g>
              )
            })}

            {/* Central Computer Science Hub */}
            <g>
              <circle
                cx={cx}
                cy={cy}
                r={hubR}
                fill="var(--color-surface)"
                stroke={MONO_COLOR}
                strokeWidth="2"
              />
              <HubFigure cx={cx} cy={cy} color={MONO_COLOR} />
              <text
                x={cx}
                y={cy + 14}
                textAnchor="middle"
                fill="var(--color-ink)"
                fontSize="8.8"
                fontWeight="700"
                fontFamily="monospace"
              >
                Computer
              </text>
              <text
                x={cx}
                y={cy + 25}
                textAnchor="middle"
                fill={MONO_COLOR}
                fontSize="8.8"
                fontWeight="700"
                fontFamily="monospace"
              >
                Science
              </text>
            </g>

            {/* Satellite Domain Nodes */}
            {nodes.map((node) => {
              const isTwoLine = node.id === 'medical'
              return (
                <g key={node.id}>
                  <circle
                    cx={node.outer.x}
                    cy={node.outer.y}
                    r={nodeR}
                    fill="var(--color-canvas)"
                    stroke={MONO_COLOR}
                    strokeWidth="1.75"
                  />
                  <AreaFigure
                    id={node.id}
                    x={node.outer.x - 13}
                    y={node.outer.y - (isTwoLine ? 25 : 22)}
                    size={26}
                    color={MONO_COLOR}
                  />
                  {isTwoLine ? (
                    <>
                      <text
                        x={node.outer.x}
                        y={node.outer.y + 9}
                        textAnchor="middle"
                        fill="var(--color-ink)"
                        fontSize="7.8"
                        fontWeight="600"
                        fontFamily="monospace"
                      >
                        Medical &amp;
                      </text>
                      <text
                        x={node.outer.x}
                        y={node.outer.y + 18}
                        textAnchor="middle"
                        fill="var(--color-ink)"
                        fontSize="7.8"
                        fontWeight="600"
                        fontFamily="monospace"
                      >
                        Health
                      </text>
                    </>
                  ) : (
                    <text
                      x={node.outer.x}
                      y={node.outer.y + 15}
                      textAnchor="middle"
                      fill="var(--color-ink)"
                      fontSize="8"
                      fontWeight="600"
                      fontFamily="monospace"
                    >
                      {node.label}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    </section>
  )
}

export default ResearchAreasSection
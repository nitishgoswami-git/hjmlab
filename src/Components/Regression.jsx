import React, { useEffect, useState } from 'react'

const POINTS = [
  { x: 75, y: 215 },
  { x: 110, y: 232 },
  { x: 150, y: 155 },
  { x: 185, y: 178 },
  { x: 225, y: 102 },
  { x: 260, y: 122 },
]

// Initial poor guess vs. final OLS optimal fit: y = m*x + b
const INITIAL = { m: -0.08, b: 195 }
const OPTIMAL = { m: -0.715, b: 290.3 }

const Regression = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frameId
    let startTime = null
    const delay = 500    // 1s pause before adjustment starts
    const duration = 3500 // 3.5s single smooth adjustment

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const raw = Math.min(elapsed / duration, 1)

      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - raw, 3)
      setProgress(eased)

      // Stop requesting frames once convergence finishes
      if (raw < 1) {
        frameId = requestAnimationFrame(animate)
      }
    }

    const timerId = setTimeout(() => {
      frameId = requestAnimationFrame(animate)
    }, delay)

    return () => {
      clearTimeout(timerId)
      cancelAnimationFrame(frameId)
    }
  }, [])


  const m = INITIAL.m + (OPTIMAL.m - INITIAL.m) * progress
  const b = INITIAL.b + (OPTIMAL.b - INITIAL.b) * progress

  const x1 = 55
  const y1 = m * x1 + b
  const x2 = 280
  const y2 = m * x2 + b

  const sse = POINTS.reduce((sum, pt) => {
    const yHat = m * pt.x + b
    return sum + Math.pow(pt.y - yHat, 2)
  }, 0)
  const displayLoss = (sse / 1000).toFixed(2)
  const epoch = Math.round(progress * 100)
  const isConverged = progress >= 1

  return (
    <div className="relative flex items-center justify-center  p-3 sm:p-4 lg:col-span-5 ">
      <svg
        viewBox="22 20 278 274"
        className="h-full w-full text-ink"
        fill="none"
        xmlns="http://w3.org"
      >
        {/* Coordinate Axes */}
        <line x1="30" y1="275" x2="295" y2="275" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="45" y1="25" x2="45" y2="290" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />

        {/* Axis Labels */}
        <text x="285" y="288" fill="currentColor" fillOpacity="0.4" fontSize="9" fontFamily="monospace">x</text>
        <text x="32" y="34" fill="currentColor" fillOpacity="0.4" fontSize="9" fontFamily="monospace">y</text>

        {/* Dynamic Residual Error Lines & Post-Convergence Distance Readouts */}
        {POINTS.map((pt, idx) => {
          const yHat = m * pt.x + b
          const distance = Math.abs(pt.y - yHat)
          const midY = (pt.y + yHat) / 2
          const formattedDist = (distance / 100).toFixed(2)

          return (
            <g key={idx}>
              <line
                x1={pt.x}
                y1={pt.y}
                x2={pt.x}
                y2={yHat}
                stroke="var(--color-cs)"
                strokeOpacity={isConverged ? 0.85 : 0.45}
                strokeWidth={isConverged ? 1.4 : 1}
                strokeDasharray="1 3"
              />
              <circle
                cx={pt.x}
                cy={yHat}
                r="1.8"
                fill="var(--color-cs)"
                opacity={isConverged ? 1 : 0}
                className="transition-opacity duration-300"
              />
              <text
                x={pt.x + 5}
                y={midY + 3}
                fill="var(--color-cs)"
                fontSize="7"
                fontFamily="monospace"
                opacity={isConverged ? 0.95 : 0}
                className="transition-opacity duration-500"
              >
                {formattedDist}
              </text>
            </g>
          )
        })}

        {/* Adjusting Regression Line */}
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="var(--color-cs)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Observed Data Points */}
        {POINTS.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r="3.5"
            fill="var(--color-canvas)"
            stroke="var(--color-ink)"
            strokeWidth="1.5"
          />
        ))}

        {/* Chalkboard Formulas & Live Loss Readout */}
        <text x="60" y="42" fill="currentColor" fillOpacity="0.45" fontSize="8" fontFamily="monospace">
          ŷ = β₀ + β₁x
        </text>
        <text x="60" y="58" fill="var(--color-cs)" fillOpacity="0.7" fontSize="8" fontFamily="monospace">
          min Σ (yᵢ − ŷᵢ)² = {displayLoss}
        </text>

        {/* Bottom-Right Epoch / Convergence Indicator */}
        <text x="175" y="264" fill="currentColor" fillOpacity="0.45" fontSize="8" fontFamily="monospace">
          {isConverged ? '|eᵢ| minimized · R² = 0.91' : `adjusting: ${epoch}%`}
        </text>
      </svg>
    </div>
  )
}

export default Regression

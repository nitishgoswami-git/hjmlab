import React from 'react'

const Footer = () => {
  return (
    <footer id="contact" className="relative min-h-[260px] overflow-hidden">
      {/* Background Statistical SVG */}
      <svg
        viewBox="0 0 1200 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        {/* Subtle Horizontal Baseline */}
        <line
          x1="0"
          y1="220"
          x2="1200"
          y2="220"
          stroke="#6B7280"
          strokeWidth="1"
          strokeOpacity="0.2"
        />

        {/* 1. Left: Quiet Scatter Points + Faint Regression Band */}
        <g opacity="0.22">
          <path
            d="M40 205 L460 115"
            stroke="#A3B18A"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            d="M40 220 Q250 175 460 135 L460 95 Q250 140 40 185 Z"
            fill="#A3B18A"
            fillOpacity="0.06"
          />
          {[
            [75, 198],
            [120, 178],
            [165, 186],
            [210, 160],
            [255, 168],
            [300, 142],
            [345, 152],
            [390, 126],
            [430, 134],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="2.5"
              stroke="#A3B18A"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* 2. Right: Minimal Bell Curve (Normal Distribution) */}
        <g opacity="0.28">
          <path
            d="M680 220 C760 220 810 198 855 135 C885 92 910 52 940 52 C970 52 995 92 1025 135 C1070 198 1120 220 1200 220 Z"
            fill="#A3B18A"
            fillOpacity="0.07"
          />
          <path
            d="M680 220 C760 220 810 198 855 135 C885 92 910 52 940 52 C970 52 995 92 1025 135 C1070 198 1120 220 1200 220"
            stroke="#A3B18A"
            strokeWidth="1.25"
          />
          <line
            x1="940"
            y1="52"
            x2="940"
            y2="220"
            stroke="#6B7280"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <line
            x1="855"
            y1="135"
            x2="855"
            y2="220"
            stroke="#6B7280"
            strokeWidth="1"
            strokeDasharray="2 5"
            strokeOpacity="0.6"
          />
          <line
            x1="1025"
            y1="135"
            x2="1025"
            y2="220"
            stroke="#6B7280"
            strokeWidth="1"
            strokeDasharray="2 5"
            strokeOpacity="0.6"
          />
          <text
            x="940"
            y="238"
            textAnchor="middle"
            fill="#6B7280"
            fontSize="11"
            fontFamily="monospace"
          >
            μ
          </text>
          <text
            x="855"
            y="238"
            textAnchor="middle"
            fill="#6B7280"
            fontSize="10"
            fontFamily="monospace"
          >
            −σ
          </text>
          <text
            x="1025"
            y="238"
            textAnchor="middle"
            fill="#6B7280"
            fontSize="10"
            fontFamily="monospace"
          >
            +σ
          </text>
        </g>
      </svg>

      {/* Foreground Footer Content */}
      <div className="relative z-10 mx-auto max-w-[85%] border-x border-muted/80 px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: Identity & Affiliation */}
          <div>
            <p className="font-mono text-xs text-muted">// affiliation</p>
            <h3 className="mt-2 text-base font-semibold text-ink">
              Dr. Hridoy Jyoti Mahanta
            </h3>
            <p className="mt-1 text-sm text-cs">Scientist-D</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              CSIR–North East Institute of Science and Technology (NEIST)
              <br />
              Jorhat – 785006, Assam, India
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <p className="font-mono text-xs text-muted">// navigation</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a href="#research" className="transition hover:text-ink">
                  Research
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-ink">
                  About
                </a>
              </li>
              <li>
                <a href="#team" className="transition hover:text-domain">
                  Team
                </a>
              </li>
              <li>
                <a href="#publications" className="transition hover:text-ink">
                  Publications
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Academic Links */}
          <div>
            <p className="font-mono text-xs text-muted">// contact_&_profiles</p>
            <div className="mt-3 space-y-2 text-sm">
              <p>
                <a
                  href="mailto:hridoy@neist.res.in"
                  className="font-mono text-cs transition hover:text-ink"
                >
                  hridoy@neist.res.in
                </a>
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-muted">
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-ink"
                >
                  Google Scholar
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-ink"
                >
                  ORCID
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-ink"
                >
                  GitHub
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-ink"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-muted/40 pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} Dr. Hridoy Jyoti Mahanta · CSIR–NEIST,
            Jorhat
          </span>
          
        </div>
      </div>
    </footer>
  )
}

export default Footer
import React from 'react'
import { TEAM_MEMBERS } from '../data/team'

const getInitials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('')

const getGridColsClass = (count) => {
  if (count <= 2) return 'grid-cols-1 sm:grid-cols-2'
  if (count === 3) return 'grid-cols-1 sm:grid-cols-3'
  if (count === 4) return 'grid-cols-2 lg:grid-cols-4'
  if (count <= 6) return 'grid-cols-2 sm:grid-cols-3'
  if (count <= 8) return 'grid-cols-2 sm:grid-cols-4'
  return 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
}

const TeamSection = () => {
  const count = TEAM_MEMBERS.length
  const gridColsClass = getGridColsClass(count)

  return (
    <section id="team">
      <div className="mx-auto">
        {/* Header */}
        <div className="border-b border-muted/80 px-6 py-8 ">
          <h2 className="mt-1 py-8 text-center text-lg font-semibold text-ink">
            The People Behind the Models
          </h2>
        </div>

        {/* Auto-Balanced Full-Bleed Photo Cards Grid */}
        <div
          className={`grid divide-y divide-muted/80 md:divide-x md:divide-y-0 ${gridColsClass}`}
        >
          {TEAM_MEMBERS.map((member, idx) => (
            <div
              key={idx}
              className="group relative aspect-[3/3] w-full overflow-hidden bg-surface"
            >
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-surface font-mono text-2xl text-cs/40">
                  {getInitials(member.name)}
                </div>
              )}

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent" />

              {/* Overlaid Name & Designation */}
              <div className="relative flex h-full flex-col justify-end p-5">
                <h3 className="text-base font-medium leading-tight text-ink">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-cs">
                  {member.designation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamSection
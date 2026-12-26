import React, { useMemo, useState } from 'react'
import { PUBLICATIONS } from '../data/publications'

const PublicationsSection = () => {
  const [selectedYear, setSelectedYear] = useState('all')

  const years = useMemo(() => {
    return Array.from(new Set(PUBLICATIONS.map((p) => p.year))).sort((a, b) => b - a)
  }, [])

  const filtered = useMemo(() => {
    return PUBLICATIONS.filter((pub) => {
      return selectedYear === 'all' || pub.year === Number(selectedYear)
    })
  }, [selectedYear])

  return (
    <section id="publications" className="border-b border-muted/80">
      <div className="mx-auto max-w-[85%] border-x border-muted/80">
        {/* Header + Year Filter */}
        <div className="flex flex-col gap-4 border-b border-muted/80 p-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-cs">// selected_publications</p>
            <h2 className="mt-1 text-lg font-semibold text-ink">
              Publications &amp; Preprints
            </h2>
          </div>

          <select
            aria-label="Filter by year"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-fit border border-muted/80 bg-surface px-3 py-1.5 font-mono text-xs text-ink outline-none transition focus:border-cs"
          >
            <option value="all">All years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        {/* Publications List */}
        <div className="divide-y divide-muted/80">
          {filtered.length === 0 ? (
            <div className="p-6 font-mono text-sm text-muted">
              No publications match the current filter.
            </div>
          ) : (
            filtered.map((pub, index) => (
              <article key={pub.id} className="p-6 transition hover:bg-surface/40">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
                      <span className="text-cs">
                        [{String(index + 1).padStart(2, '0')}]
                      </span>
                      <span>{pub.year}</span>
                      <span>·</span>
                      <span>{pub.type}</span>
                    </div>

                    <h3 className="mt-2 text-base font-semibold leading-snug text-ink">
                      {pub.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{pub.authors}</p>
                    <p className="mt-1 font-mono text-xs text-ink/80">
                      {pub.venue}
                    </p>
                  </div>

                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 border border-muted/70 px-2.5 py-1 font-mono text-xs text-cs transition hover:border-cs"
                    >
                      DOI
                    </a>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default PublicationsSection
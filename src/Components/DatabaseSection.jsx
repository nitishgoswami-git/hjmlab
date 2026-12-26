import React from 'react'
import { DATABASES } from '../data/databases'

const DatabasesSection = () => {
  const colsClass =
    DATABASES.length === 2
      ? 'md:grid-cols-2'
      : DATABASES.length >= 3
        ? 'md:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1'

  const hasMetadata = DATABASES.some((db) => db.records || db.access)

  return (
    <section id="databases" className="border-b border-muted/80">
      <div className="mx-auto max-w-[85%] border-x border-muted/80">
        {/* Header */}
        <div className="border-b border-muted/80 p-6">
          <p className="font-mono text-xs text-muted">// curated_datasets</p>
          <h2 className="mt-1 text-lg font-semibold text-ink">
            Databases &amp; Repositories
          </h2>
        </div>

        {/* Side-by-Side Cards */}
        <div
          className={`grid grid-cols-1 divide-y divide-muted/80 md:divide-x md:divide-y-0 ${colsClass}`}
        >
          {DATABASES.map((db) => (
            <article
              key={db.id}
              className="flex flex-col justify-between p-6 transition hover:bg-surface/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-cs">{db.code}</span>
                  {db.domain && <span className="text-domain">{db.domain}</span>}
                </div>

                {/* Preview Image */}
                <div className="mt-4 aspect-[16/10] w-full overflow-hidden border border-muted/50 bg-surface/60">
                  {db.image ? (
                    <img
                      src={db.image}
                      alt={`${db.name} repository preview`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted">
                      [{db.code} preview]
                    </div>
                  )}
                </div>

                <h3 className="mt-4 text-base font-semibold leading-snug text-ink">
                  {db.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {db.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-muted/40 pt-4 font-mono text-xs">
                {hasMetadata ? (
                  <span className="text-muted">
                    {db.records}
                    {db.records && db.access ? ' · ' : ''}
                    {db.access && <span className="text-ink/80">{db.access}</span>}
                  </span>
                ) : (
                  <span className="text-muted">Repository</span>
                )}

                {db.url && (
                  <a
                    href={db.url}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-muted/70 px-2.5 py-1 text-cs transition hover:border-cs"
                  >
                    Access
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DatabasesSection
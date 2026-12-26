import React, { useState } from 'react'

const NAV_LINKS = [
  { href: '#databases', label: 'Databases', hoverClass: 'hover:text-ink' },
  { href: '#about', label: 'About', hoverClass: 'hover:text-ink' },
  { href: '#team', label: 'Team', hoverClass: 'hover:text-domain' },
  { href: '#pub', label: 'Publications', hoverClass: 'hover:text-ink' },
  { href: '#contact', label: 'Contact', hoverClass: 'hover:text-domain' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-muted/80 bg-surface/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-[92%] items-center justify-between border-x border-muted/80 px-4 py-4 sm:max-w-[85%] sm:px-6 md:py-6">
        <a
          href="#"
          className="text-sm font-semibold tracking-tight text-ink sm:text-base lg:text-lg"
        >
          Dr. Hridoy Jyoti Mahanta{' '}
          <span className="hidden text-domain sm:inline">/</span>{' '}
          <span className="block font-mono text-xs text-cs sm:inline sm:font-sans sm:text-base lg:text-lg">
            Scientist-D
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden gap-6 text-sm font-medium text-muted md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition ${link.hoverClass}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="border border-muted/70 px-2.5 py-1.5 font-mono text-xs text-cs transition hover:border-cs md:hidden"
        >
          {open ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="border-t border-muted/80 bg-canvas/95 md:hidden">
          <div className="mx-auto flex max-w-[92%] flex-col divide-y divide-muted/50 border-x border-muted/80 sm:max-w-[85%]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 text-sm font-medium text-muted transition ${link.hoverClass}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
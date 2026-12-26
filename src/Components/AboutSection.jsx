import React from 'react'
import hjm from '../assets/hjm.webp'

const AWARDS = [
  'SET- Lectureship (NE Region) (2018) (Computer Science)',
  'Senior Research Fellow from MeitY (formerly DeitY), 2014-2015',
  'First class 2nd position in M. Tech, Assam University, 2014',
  'TEQIP-II Merit scholarship, Assam University, 2012-2014',
]

const AboutSection = () => {
  return (
    <section id="about" className="w-full px-6 py-16 sm:px-12 lg:px-20">
      <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-16">
        {/* Left Column: Quote + Bio + Awards (6 columns) */}
        <div className="md:col-span-6">
          <span className="font-mono text-sm uppercase tracking-wider text-cs">
            // About
          </span>

          {/* Feynman Quote */}
          <blockquote className="mt-4 text-lg italic leading-relaxed text-ink sm:text-xl">
            “Nature uses only the longest threads to weave her patterns, so that each small piece of her fabric reveals the organization of the entire tapestry.”
            <footer className="mt-2 font-mono text-xs not-italic text-muted">
              — Richard P. Feynman
            </footer>
          </blockquote>

          {/* First-Person Bio */}
          <p className="mt-[10%] text-sm leading-relaxed text-muted sm:text-base">
            I am <span className="font-medium text-ink">Dr. Hridoy Jyoti Mahanta</span>, a Scientist D in the Advanced Computation and Data Sciences Division at CSIR–North East Institute of Science and Technology (CSIR-NEIST), Jorhat. Holding a Ph.D. in Computer Science and Engineering, my work bridges artificial intelligence, machine learning, and hardware security with life sciences and regional biodiversity. From designing open-source chemoinformatics tools and medicinal plant databases (such as OSADHI and NEI-MPDB) to hardening cryptographic systems against side-channel attacks, I build computational frameworks that turn complex biological and physical data into accessible scientific insight.
          </p>

          {/* Awards and Fellowships */}
          <div className="mt-8 border-t border-muted/50 pt-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-cs">
              // Awards and Fellowships
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {AWARDS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cs"
                    aria-hidden="true"
                  />
                  <span className="text-ink/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Portrait Photo (6 columns) */}
        <div className="flex justify-center md:-mt-[6%] md:col-span-6 md:justify-end">
          <div className="aspect-[11/10.5] w-full overflow-hidden rounded-full">
            <img
              src={hjm}
              alt="Dr. Hridoy Jyoti Mahanta"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
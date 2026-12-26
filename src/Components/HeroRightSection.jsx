import React from 'react'
import SocialLinks from './SocialLinks'

const HeroRightSection = () => {
  return (
    <>

      {/* Aligned Grid Container */}

        {/* Left Column: Narrative & CTAs (7 columns) */}
        <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7">
          <div>
            {/* Main Headline */}
            <h1 className="mt-[10%] text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:leading-[1.15]">
              Mapping the spaces between disciplines with code.
            </h1>

            {/* Bio / Research Summary */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              Every field speaks its own dialect; computation is how I translate between them. Working at the borderlands of computer science and empirical inquiry, I design models that listen closely to noisy data and uncover the underlying architecture of how things connect.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#publications"
                className="rounded-md bg-cs px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-cs/90"
              >
            View Publications
              </a>
              <a
                href="#contact"
                className="rounded-md border border-muted/25 bg-surface/50 px-5 py-2.5 text-sm font-medium text-ink transition hover:border-domain/50 hover:text-domain"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Bottom Quick Links (Academic & Code) */}
          <div className="mt-10 flex flex-wrap gap-6 border-t border-muted/15 pt-6 text-xs font-medium text-muted">
            <SocialLinks/>
          </div>
        </div>

        {/* Right Column (5 columns) — drop your neural network visual here */}

    </>
  )
}

export default HeroRightSection
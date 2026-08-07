import React from 'react';

export default function HeroBanner() {
  return (
    <div className="relative w-full max-w-[1350px] mx-auto flex items-center justify-center md:justify-end md:pr-[53px] md:min-h-[620px] py-12 md:py-0">
      {/* Main Container Card */}
      <div className="relative w-full max-w-[606px] min-h-96 overflow-hidden rounded-[40px] bg-gradient-to-r from-sky-950 to-slate-900 px-8 sm:px-14 py-10 flex flex-col items-center justify-center">
        {/* Radial Glow Effect */}
        <div className="absolute -top-[129px] left-[3px] size-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/20 via-cyan-500/0 to-transparent" />

        {/* Heading Section */}
        <div className="relative flex flex-col items-center">
          <div className="flex flex-wrap items-baseline justify-center gap-x-2">
            <span className="font-['Archivo'] text-4xl sm:text-5xl md:text-6xl font-bold leading-tight md:leading-[76px] text-white">
              Water
            </span>
            <span className="font-['Fraunces'] text-4xl sm:text-5xl md:text-6xl font-light leading-tight md:leading-[76px] text-cyan-300">
              intelligently
            </span>
          </div>
          <div className="font-['Archivo'] text-4xl sm:text-5xl md:text-6xl font-bold leading-tight md:leading-[76px] text-white md:ml-[67px]">
            engineered.
          </div>
        </div>

        {/* Subtitle Paragraph */}
        <p className="relative mt-4 w-full max-w-[520px] text-center font-['Manrope'] text-sm sm:text-base font-normal leading-7 text-white/70">
          AquaNoxx is a globally engineered hydration platform—personalized
          formulations, mineral-tuned for performance, delivered through an{' '}
          <br />
          AI-orchestrated supply network. Powered by AQ-Logic™.
        </p>

        {/* Action Buttons */}
        <div className="relative mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-7">
          {/* Primary CTA */}
          <button
            type="button"
            className="group flex h-12 w-56 items-center justify-between rounded-full bg-white px-8 text-sky-950 transition-all hover:bg-slate-100"
          >
            <span className="font-['Manrope'] text-base font-medium leading-6">
              Shop hydration
            </span>
            <span className="flex size-5 items-center justify-center rounded-xl bg-sky-950 text-xs font-normal text-white">
              →
            </span>
          </button>

          {/* Secondary CTA */}
          <button
            type="button"
            className="group flex h-12 w-48 items-center justify-between rounded-full bg-white/10 px-8 text-white outline outline-1 -outline-offset-1 outline-white/20 transition-all hover:bg-white/20"
          >
            <span className="font-['Manrope'] text-base font-medium leading-6">
              For business
            </span>
            <span className="flex size-5 items-center justify-center rounded-xl bg-cyan-500 text-xs font-normal text-slate-900">
              →
            </span>
          </button>
        </div>

      </div>
    </div>
  );
}
import React from "react";

export default function HeroSection() {
  return (
    <section className="relative w-full max-w-[1440px] mx-auto min-h-[997px] bg-white overflow-hidden text-slate-800 font-sans">
      {/* Background Radial Light Effect */}
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_80%_20%,_var(--tw-gradient-stops))] from-teal-300/20 via-teal-300/0 to-transparent to-60%"
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="px-8 lg:px-28 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-6 z-10 flex flex-col items-start">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-sky-100 rounded-full mb-8">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-teal-500" />
              </span>
              <span className="text-xs font-medium text-cyan-900 leading-none">
                About AquaNoxx · Hydration Infrastructure
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-bold text-5xl lg:text-6xl text-sky-950 leading-[1.15] mb-6">
              We did not enter <br />
              the water market. <br />
              <span className="font-serif font-light text-teal-500 italic">
                We replaced <br />
              </span>
              the system.
            </h1>

            {/* Subtitle / Paragraph */}
            <p className="text-slate-600 text-base lg:text-lg font-normal leading-relaxed max-w-xl mb-10">
              AquaNoxx™ is an AI-orchestrated global hydration infrastructure
              platform. We integrate precision-engineered products, autonomous
              demand intelligence, and a multi-region supply network into a
              single governed operating system — built to fix the structural
              failures of a fragmented category.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-16">
              <a
                href="#explore"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-sky-950 text-white font-medium text-base rounded-full shadow-lg hover:bg-sky-900 transition-colors"
              >
                <span>Explore the System</span>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 16 16">
                  <path
                    fillRule="evenodd"
                    d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                  />
                </svg>
              </a>

              <a
                href="#partner"
                className="inline-flex items-center justify-center px-7 py-4 border border-slate-900/10 text-sky-950 font-medium text-base rounded-full hover:bg-slate-50 transition-colors"
              >
                Partner Inquiry
              </a>
            </div>

            {/* Key Metrics / KPI Section */}
            <div className="w-full pt-8 border-t border-slate-900/10 grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl lg:text-4xl">
                  <span className="font-heading font-bold text-sky-950">4</span>
                  <span className="font-serif font-light text-teal-500">+</span>
                </div>
                <p className="text-xs text-slate-500 mt-2 leading-tight">
                  Integrated system
                  <br />
                  layers
                </p>
              </div>

              <div>
                <div className="text-3xl lg:text-4xl">
                  <span className="font-heading font-bold text-sky-950">5</span>
                  <span className="font-serif font-light text-teal-500">
                    /5
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2 leading-tight">
                  Operating regions, no
                  <br />
                  single point of failure
                </p>
              </div>

              <div>
                <div className="text-3xl lg:text-4xl">
                  <span className="font-heading font-bold text-sky-950">
                    99
                  </span>
                  <span className="font-serif font-light text-teal-500">%</span>
                </div>
                <p className="text-xs text-slate-500 mt-2 leading-tight">
                  Fulfillment reliability
                  <br />
                  target
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Graphic Stack */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[550px]">
            {/* Ambient Water Droplet Orbs Background */}
            <div className="absolute w-[480px] h-[480px] bg-gradient-to-br from-sky-200 via-teal-300 to-teal-600 rounded-full shadow-[0px_30px_80px_rgba(45,168,183,0.25),inset_-20px_-30px_80px_rgba(22,103,116,0.40)] flex items-center justify-center">
              {/* Concentric Rings Overlay */}
              <div className="absolute size-96 border border-white/30 rounded-full" />
              <div className="absolute size-72 border border-white/30 rounded-full" />
              <div className="absolute size-48 border border-white/30 rounded-full" />
            </div>

            {/* Product Centerpiece */}
            <img
              src="https://placehold.co/298x649"
              alt="AquaNoxx Hardware System"
              className="relative z-10 h-[520px] object-contain drop-shadow-2xl"
            />

            {/* Floating Info Card 1: Top-Left */}
            <div className="absolute left-0 top-12 z-20 flex items-center gap-3 p-3 pr-6 bg-white rounded-2xl shadow-xl border border-slate-900/10">
              <div className="size-10 bg-sky-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-teal-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-sky-950">
                  AQ-Logic™ Active
                </h4>
                <p className="text-xs text-slate-500">Continuously executing</p>
              </div>
            </div>

            {/* Floating Info Card 2: Bottom-Right */}
            <div className="absolute right-0 bottom-12 z-20 flex items-center gap-3 p-3 pr-6 bg-white rounded-2xl shadow-xl border border-slate-900/10">
              <div className="size-10 bg-sky-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-teal-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-sky-950">
                  Zoiko Group Inc.
                </h4>
                <p className="text-xs text-slate-500">A division of</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Trust Bar / Client Logos */}
      <div className="w-full py-6 bg-white border-y border-slate-900/10 px-8 lg:px-28 mt-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-slate-500 max-w-xs leading-tight">
            Operating across hospitality, wellness &amp; institutional channels
          </p>

          <div className="flex flex-wrap items-center justify-around w-full max-w-4xl gap-8 font-serif text-lg text-gray-400">
            <span>Aurelia &amp; Co.</span>
            <span>Mariner Hotels</span>
            <span>Forma Wellness</span>
            <span>Casa Verde</span>
            <span>Atelier Group</span>
            <span>Linden Bay</span>
          </div>
        </div>
      </div>
    </section>
  );
}

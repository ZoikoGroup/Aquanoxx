import React from "react";

interface FeatureItem {
  id: string;
  title: string;
  description: React.ReactNode;
  icon: React.ReactNode;
}

const features: FeatureItem[] = [
  {
    id: "1",
    title: "Margin optimization",
    description: (
      <>
        Tiered pricing based on volume, profile, tier, and region — governed
        continuously, not negotiated annually.
      </>
    ),
    icon: (
      <svg
        className="w-4 h-4 text-cyan-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    ),
  },
  {
    id: "2",
    title: "Inventory acceleration",
    description: (
      <>
        AQ-Logic™ aligns supply to predicted demand, reducing dead stock and
        improving turnover at every node.
      </>
    ),
    icon: (
      <svg
        className="w-4 h-4 text-cyan-500"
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
    ),
  },
  {
    id: "3",
    title: "Supply security",
    description: (
      <>
        Global manufacturing redundancy maintains continuity through regional
        disruption and policy change.
      </>
    ),
    icon: (
      <svg
        className="w-4 h-4 text-cyan-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    id: "4",
    title: "Territory advantage",
    description: (
      <>
        Selective partner access by geography preserves margin and protects
        supply integrity.
      </>
    ),
    icon: (
      <svg
        className="w-4 h-4 text-cyan-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V11a2 2 0 012-2h1.055"
        />
      </svg>
    ),
  },
];

export default function ForBusinessSection() {
  return (
    <section className="w-full bg-stone-50 py-16 px-4 sm:px-6 lg:px-8 min-h-[963px] flex items-center justify-center">
      <div className="max-w-[1192px] mx-auto w-full flex flex-col gap-12">
        {/* Header Section */}
        <div className="max-w-[670px]">
          {/* Tag */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
            <span className="text-cyan-500 text-xs font-medium font-['Manrope'] uppercase tracking-wide">
              For business
            </span>
          </div>

          {/* Title */}
          <h2 className="text-sky-950 text-4xl sm:text-6xl font-bold font-['Archivo'] leading-tight mb-4">
            Distributors, hotels, operators —{" "}
            <span className="font-light font-['Fraunces'] text-cyan-500">
              welcome
            </span>
            .
          </h2>

          {/* Subtitle */}
          <p className="text-slate-700 text-base font-normal font-['Manrope'] leading-relaxed max-w-[618px]">
            A high-velocity hydration infrastructure with policy-controlled
            pricing, demand-driven inventory, and supply continuity at the scale
            you actually need.
          </p>
        </div>

        {/* Content Grid: Left Feature List & Right Live Estimate Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Enterprise Features */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="w-full bg-white rounded-[20px] border border-slate-900/5 p-6 flex items-start gap-4 shadow-xs"
              >
                {/* Icon Container */}
                <div className="w-10 h-10 shrink-0 bg-blue-50 rounded-xl flex items-center justify-center">
                  {feature.icon}
                </div>

                {/* Text Content */}
                <div>
                  <h3 className="text-sky-950 text-base font-semibold font-['Archivo'] mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-xs font-normal font-['Manrope'] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Live Estimate Card */}
          <div className="lg:col-span-6 relative bg-sky-950 rounded-[40px] p-8 sm:p-11 text-white overflow-hidden flex flex-col justify-between min-h-[715px]">
            {/* Top Tag & Title */}
            <div className="relative z-10 space-y-4">
              <span className="text-cyan-300 text-xs font-medium font-['Manrope'] uppercase tracking-wide block">
                — Live estimate
              </span>

              <h3 className="text-white text-3xl font-bold font-['Archivo'] leading-tight">
                Project your
                <br />
                capital efficiency.
              </h3>
            </div>

            {/* Middle Data Rows */}
            <div className="relative z-10 my-6 space-y-0 divide-y divide-white/10">
              <div className="py-4 flex justify-between items-center text-xs font-['Manrope']">
                <span className="text-white/60">Order value / month</span>
                <span className="text-white text-base font-semibold font-['Archivo']">
                  $240,000
                </span>
              </div>

              <div className="py-4 flex justify-between items-center text-xs font-['Manrope']">
                <span className="text-white/60">Region</span>
                <span className="text-white text-base font-semibold font-['Archivo']">
                  EMEA · Tier 2
                </span>
              </div>

              <div className="py-4 flex justify-between items-center text-xs font-['Manrope']">
                <span className="text-white/60">Volume profile</span>
                <span className="text-white text-base font-semibold font-['Archivo']">
                  Pallet · 60/40
                </span>
              </div>

              <div className="py-4 flex justify-between items-center text-xs font-['Manrope']">
                <span className="text-white/60">Turnover gain</span>
                <span className="text-cyan-300 text-base font-semibold font-['Archivo']">
                  +18.4%
                </span>
              </div>

              <div className="py-4 flex justify-between items-center text-xs font-['Manrope']">
                <span className="text-white/60">vs. standard economics</span>
                <span className="text-cyan-300 text-base font-semibold font-['Archivo']">
                  +11.2 pts
                </span>
              </div>
            </div>

            {/* Projected Margin Box */}
            <div className="relative z-10 bg-cyan-500/10 rounded-[20px] p-6 flex justify-between items-center mb-6">
              <span className="text-cyan-300 text-xs font-medium font-['Manrope'] uppercase tracking-wide">
                Projected margin
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-cyan-300 text-5xl font-bold font-['Archivo']">
                  +27.6
                </span>
                <span className="text-white text-xl font-semibold font-['Archivo']">
                  %
                </span>
              </div>
            </div>

            {/* Call To Action Button */}
            <button className="relative z-10 w-full bg-white rounded-full py-4 px-6 flex items-center justify-center gap-2 text-sky-950 font-medium font-['Manrope'] text-base transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer">
              <span>Request access</span>
              <span className="w-5 h-5 bg-sky-950 rounded-full flex items-center justify-center text-white text-xs">
                &rarr;
              </span>
            </button>

            {/* Radial Glow */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-radial from-cyan-500/20 to-cyan-500/0 to-70% rounded-full pointer-events-none z-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

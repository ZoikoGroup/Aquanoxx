import React from "react";

// Feature Item Type
interface ReasonFeature {
  id: string;
  number: string;
  title: React.ReactNode;
  description: React.ReactNode;
}

const features: ReasonFeature[] = [
  {
    id: "1",
    number: "01",
    title: (
      <>
        Engineered, not
        <br />
        bottled.
      </>
    ),
    description: (
      <>
        Mineral composition is intentional. Portfolio architecture is engineered
        around bio-functional outcomes — not built backwards from category
        conventions.
      </>
    ),
  },
  {
    id: "2",
    number: "02",
    title: (
      <>
        Multi-region
        <br />
        production.
      </>
    ),
    description: (
      <>
        Geographically distributed manufacturing eliminates dependency on any
        single jurisdiction, port, or supplier. Built for continuity, not
        best-case execution.
      </>
    ),
  },
  {
    id: "3",
    number: "03",
    title: "Demand intelligence.",
    description: (
      <>
        AQ-Logic™ replaces guesswork with prediction. Portfolio relevance is
        continuously calibrated against real consumption signals, not annual
        forecasts.
      </>
    ),
  },
  {
    id: "4",
    number: "04",
    title: "Platform economics.",
    description: (
      <>
        Data, routing, and pricing intelligence compound margin. Stronger
        margins, lower waste, higher turnover — efficiency as a structural
        property.
      </>
    ),
  },
];

export default function WhyAquaNoxxSection() {
  return (
    <section className="w-full bg-stone-50 py-16 px-4 sm:px-6 lg:px-8 min-h-[932px] flex items-center justify-center">
      <div className="max-w-[1168px] mx-auto w-full flex flex-col items-center">
        {/* Tag Header */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
          <span className="text-cyan-500 text-xs font-medium font-['Manrope'] uppercase tracking-wide">
            Why AquaNoxx
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-center text-sky-950 text-4xl sm:text-5xl xl:text-6xl font-bold font-['Archivo'] leading-tight mb-6">
          Four reasons the market is{" "}
          <span className="font-light font-['Fraunces'] text-cyan-500">
            shifting
          </span>
          .
        </h2>

        {/* Subtitle */}
        <p className="text-center text-slate-700 text-base font-normal font-['Manrope'] leading-relaxed max-w-[769px] mb-12">
          The most visible category leaders solved for brand recognition. They
          did not solve for the system. <br className="hidden sm:inline" />
          AquaNoxx was designed to fix that — not to compete inside it.
        </p>

        {/* 2-Column Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white rounded-3xl border border-slate-900/5 p-8 sm:p-10 flex flex-col justify-start transition-shadow hover:shadow-md"
            >
              {/* Feature Number Badge */}
              <span className="text-cyan-500 text-xs font-semibold font-['Archivo'] tracking-wide mb-6">
                {feature.number}
              </span>

              {/* Title */}
              <h3 className="text-sky-950 text-2xl sm:text-3xl font-semibold font-['Archivo'] leading-snug mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-slate-700 text-base font-normal font-['Manrope'] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

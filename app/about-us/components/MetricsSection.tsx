import React from "react";

export default function MetricsSection() {
  const metrics = [
    {
      value: "−42",
      unit: "%",
      label: "Overproduction reduction vs. category baseline",
    },
    {
      value: "−28",
      unit: "%",
      label: "Freight carbon intensity through localized hubs",
    },
    {
      value: "100",
      unit: "%",
      label: "Batch-traceable across active operating corridors",
    },
    {
      value: "5",
      unit: "/5",
      label: "Operating regions on unified standards",
    },
  ];

  return (
    <section className="relative w-full max-w-[1440px] mx-auto min-h-[526px] bg-sky-950 py-20 px-6 sm:px-12 lg:px-36 overflow-hidden">
      {/* Radial Gradient Glow in Top/Right background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,_rgba(94,234,212,0.2)_0%,_rgba(94,234,212,0)_60%)] pointer-events-none" />

      {/* Top Content Row: Heading & Paragraph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20 relative z-10">
        {/* Left Column: Heading */}
        <div className="lg:col-span-7">
          <h2 className="text-4xl sm:text-5xl lg:text-4xl xl:text-5xl font-bold font-heading text-white leading-[1.12]">
            <span className="block">Sustainable</span>
            <span className="block whitespace-normal sm:whitespace-nowrap">
              by{" "}
              <span className="font-serif font-light text-teal-200 italic">
                system
              </span>{" "}
              design.
            </span>
          </h2>
        </div>

        {/* Right Column: Paragraph */}
        <div className="lg:col-span-5 lg:pt-2">
          <p className="text-white/70 text-base font-normal leading-7 max-w-[510px] font-sans">
            The sustainability credentials of AquaNoxx are structural, not
            aspirational — a consequence of how the system operates. AQ-Logic™
            reduces overproduction at the source, while distributed
            manufacturing lowers the carbon intensity of long-haul freight.
          </p>
        </div>
      </div>

      {/* Bottom Grid: 4 Metric Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {metrics.map((metric, idx) => (
          <div
            key={idx}
            className="pt-6 border-t border-white/20 flex flex-col justify-start"
          >
            {/* Stat Number & Unit */}
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-6xl sm:text-7xl font-bold font-heading text-white leading-none">
                {metric.value}
              </span>
              <span className="text-3xl sm:text-4xl font-serif font-normal text-teal-200">
                {metric.unit}
              </span>
            </div>

            {/* Metric Description */}
            <p className="text-white/60 text-sm font-normal leading-5 font-sans max-w-[280px]">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

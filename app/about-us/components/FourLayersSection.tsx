import Image from "next/image";
import React from "react";

export default function FourLayersSection() {
  const layers = [
    {
      number: "01",
      title: "Engineered Hydration Products",
      description:
        "Precision-formulated hydration across still, sparkling, electrolyte, and functional categories — designed to specification rather than narrative.",
    },
    {
      number: "02",
      title: "AQ-Logic™ Intelligence",
      description:
        "The governing intelligence layer that predicts demand, governs pricing, allocates production, and optimizes distribution in a closed feedback loop.",
    },
    {
      number: "03",
      title: "Global Manufacturing Network",
      description:
        "A distributed contract manufacturing model positioned for redundancy, cost optimization, regulatory alignment, and zero single-point dependency.",
    },
    {
      number: "04",
      title: "Distribution & Commerce",
      description:
        "A unified commercial platform serving consumers, distributors, wholesalers, retailers, enterprise buyers, and institutional procurement.",
    },
  ];

  return (
    <section className="relative w-full max-w-[1440px] mx-auto min-h-[1004px] bg-gradient-to-b from-sky-50 to-white py-20 px-6 sm:px-12 lg:px-36 overflow-hidden">
      {/* Top Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        {/* Left Column: Title & Subtitle */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="size-1.5 bg-teal-500 rounded-sm" />
            <span className="text-teal-600 text-xs font-medium tracking-wide uppercase font-sans">
              The System
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-4xl xl:text-5xl font-bold font-heading text-sky-950 leading-[1.2]">
            <span className="block whitespace-normal sm:whitespace-nowrap">
              Four integrated layers.
            </span>
            <span className="block">
              <span className="font-serif font-light text-teal-500 italic">
                One
              </span>{" "}
              control plane.
            </span>
          </h2>
        </div>

        {/* Right Column: Description */}
        <div className="lg:col-span-5 lg:pt-10">
          <p className="text-slate-700 text-base font-normal leading-7 max-w-[517px] font-sans">
            AquaNoxx is architected as a vertically integrated system across
            four interdependent layers. Each layer functions independently and
            in coordination with the others, creating compounding intelligence
            at every point in the supply-and-demand cycle.
          </p>
        </div>
      </div>

      {/* Main Content Grid: Stacked Diagram & Accordion/List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* Left Column: Visual Stacked Control Plane (div.layers-visual.png – layer pills already in the image) */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="relative w-full max-w-[522px] aspect-[602/733]">
            <Image
              src="/div.layers-visual.png"
              alt="AquaNoxx four integrated system layers visual"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 522px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Right Column: Layer Details List */}
        <div className="lg:col-span-6 flex flex-col divide-y divide-slate-900/10">
          {layers.map((layer, idx) => (
            <div
              key={layer.number}
              className={`flex items-start gap-5 ${
                idx === 0 ? "pb-8" : "py-8"
              }`}
            >
              {/* Number Badge */}
              <div className="size-11 bg-sky-100 rounded-full flex items-center justify-center shrink-0">
                <span className="font-serif text-cyan-800 text-base font-normal">
                  {layer.number}
                </span>
              </div>

              {/* Title and Description */}
              <div className="flex flex-col">
                <h3 className="font-serif text-sky-950 text-xl font-normal leading-9 mb-2">
                  {layer.title}
                </h3>
                <p className="text-slate-500 text-base font-normal leading-6 max-w-[465px] font-sans">
                  {layer.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

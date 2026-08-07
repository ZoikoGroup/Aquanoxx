import Image from "next/image";
import React from "react";

// Region Node Data Interface
interface NetworkNode {
  id: string;
  region: string;
  location: string;
  nodesCount: number;
  sla: string;
}

const networkNodes: NetworkNode[] = [
  {
    id: "1",
    region: "Americas",
    location: "Sacramento HQ",
    nodesCount: 14,
    sla: "99.4%",
  },
  {
    id: "2",
    region: "EMEA",
    location: "Frankfurt",
    nodesCount: 9,
    sla: "99.1%",
  },
  {
    id: "3",
    region: "MEA",
    location: "Dubai",
    nodesCount: 6,
    sla: "98.8%",
  },
  {
    id: "4",
    region: "APAC",
    location: "Singapore",
    nodesCount: 11,
    sla: "99.2%",
  },
  {
    id: "5",
    region: "LATAM",
    location: "São Paulo",
    nodesCount: 7,
    sla: "98.5%",
  },
  {
    id: "6",
    region: "EMEA West",
    location: "London",
    nodesCount: 6,
    sla: "98.8%",
  },
];

export default function GlobalNetworkSection() {
  return (
    <section className="w-full bg-stone-100 py-16 px-4 sm:px-6 lg:px-8 min-h-[976px] flex items-center justify-center">
      <div className="max-w-[1192px] mx-auto w-full flex flex-col items-center">
        {/* Header Tag */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
          <span className="text-cyan-500 text-xs font-medium font-['Manrope'] uppercase tracking-wide">
            Global network
          </span>
        </div>

        {/* Title / Headline */}
        <h2 className="text-center text-sky-950 text-4xl sm:text-5xl lg:text-6xl font-bold font-['Archivo'] leading-tight mb-6">
          <span className="block">
            A{" "}
            <span className="font-light font-['Fraunces'] text-cyan-500">
              water
            </span>{" "}
            network
          </span>
          <span className="block">without a single point of failure.</span>
        </h2>

        {/* Subtitle Description */}
        <p className="text-center text-slate-700 text-base font-normal font-['Manrope'] leading-relaxed max-w-[1056px] mb-12">
          Multi-region manufacturing and distribution hubs engineered for supply
          redundancy, regulatory adaptability, and localized fulfillment.{" "}
          <br className="hidden sm:inline" />
          The system detects disruption, reroutes intelligently, and maintains
          continuity across all active markets.
        </p>

        {/* Interactive / Visual Container */}
        <div className="relative w-full rounded-[10px] p-8 sm:p-12 min-h-[527px] flex items-center overflow-hidden">
          {/* Network Map Background */}
          <Image
            src="/Rectangle 2 (3).png"
            alt="AquaNoxx global network map"
            fill
            sizes="(min-width: 1024px) 1192px, 100vw"
            className="object-cover object-center pointer-events-none select-none"
            priority
          />

          {/* Network Cards Grid Overlay */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[624px]">
            {networkNodes.map((node) => (
              <div
                key={node.id}
                className="w-full sm:w-48 h-32 bg-stone-50 rounded-[20px] border border-slate-900/5 p-5 flex flex-col justify-between shadow-xs transition-shadow hover:shadow-md"
              >
                {/* Region Tag */}
                <span className="text-cyan-500 text-xs font-semibold font-['Manrope'] uppercase tracking-wide block">
                  {node.region}
                </span>

                {/* HQ / City Location */}
                <h3 className="text-sky-950 text-base font-semibold font-['Archivo'] leading-snug">
                  {node.location}
                </h3>

                {/* Nodes & SLA Stats */}
                <div className="flex items-center justify-between text-xs font-['Manrope']">
                  <div>
                    <span className="text-sky-950 font-semibold">
                      {node.nodesCount}
                    </span>
                    <span className="text-gray-500 font-normal"> nodes</span>
                  </div>
                  <div>
                    <span className="text-sky-950 font-semibold">
                      {node.sla}
                    </span>
                    <span className="text-gray-500 font-normal"> SLA</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import React from "react";

export default function ProblemSection() {
  return (
    <section className="relative w-full max-w-[1440px] mx-auto min-h-[750px] bg-white py-16 px-6 sm:px-12 lg:px-36 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Visual Card (div.alt-visual (1).png – badge & A/B/C nodes already in the image) */}
        <div className="lg:col-span-6 flex items-center justify-center order-2 lg:order-1">
          <div className="relative w-full max-w-[547px] aspect-[547/602] rounded-[32px] overflow-hidden shadow-[0px_12px_40px_rgba(14,26,43,0.05),0px_2px_8px_rgba(14,26,43,0.04)]">
            <Image
              src="/div.alt-visual (1).png"
              alt="Fragmented hydration market network visual"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 547px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right Column: Text Content */}
        <div className="lg:col-span-6 flex flex-col items-start order-1 lg:order-2 z-10">
          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="size-1.5 bg-teal-500 rounded-sm" />
            <span className="text-teal-600 text-xs font-medium tracking-wide uppercase font-sans">
              The Problem
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl font-bold font-heading text-sky-950 leading-[1.15] mb-8">
            The hydration <br />
            market has a <br />
            <span className="font-serif font-light text-teal-500 italic">
              structural
            </span>{" "}
            failure.
          </h2>

          {/* Body Copy */}
          <div className="space-y-6 text-slate-700 text-base leading-7 max-w-[530px] mb-8 font-sans">
            <p>
              Supply chains are fragmented across geographically isolated
              producers with no shared intelligence layer. Demand is estimated
              rather than predicted, creating recurring cycles of overproduction
              and stock failure.
            </p>
            <p>
              Pricing is reactive rather than governed, compressing margins and
              weakening partner economics. Distribution is linear rather than
              networked, exposing fulfillment to single points of failure across
              major regions.
            </p>
          </div>

          {/* Highlighted Closing Paragraph */}
          <p className="text-sky-950 text-base font-medium leading-7 max-w-[545px] font-sans">
            The most visible category leaders solved for brand recognition. They
            did not solve for infrastructure. AquaNoxx was designed to fix that
            system — not to compete inside it.
          </p>
        </div>
      </div>
    </section>
  );
}

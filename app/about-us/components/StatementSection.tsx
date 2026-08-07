import React from "react";

export default function StatementSection() {
  return (
    <section className="relative w-full max-w-[1440px] mx-auto min-h-[534px] bg-gradient-to-b from-sky-50 to-white py-20 px-6 sm:px-12 flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Top Badge Tag */}
      <div className="inline-flex items-center gap-2 mb-8">
        <span className="size-1.5 bg-teal-500 rounded-full" />
        <span className="text-teal-600 text-xs font-medium tracking-wide uppercase font-sans">
          Founding Conviction
        </span>
      </div>

      {/* Main Statement Quote */}
      <h2 className="max-w-[804px] text-4xl sm:text-5xl font-semibold font-heading text-sky-950 leading-[1.2] sm:leading-[64.4px] mb-8">
        AquaNoxx is not positioned to <br className="hidden sm:inline" />
        become the leading water brand. <br className="hidden sm:inline" />
        It is positioned to{" "}
        <span className="whitespace-normal sm:whitespace-nowrap">
          <span className="font-bold text-sky-950">become the </span>
          <span className="font-serif font-light text-teal-500 italic">
            infrastructure layer
          </span>
        </span>{" "}
        <span className="font-bold text-sky-950">
          that the hydration market runs on.
        </span>
      </h2>

      {/* Attribution Subtext */}
      <p className="text-slate-500 text-xs font-normal font-sans uppercase tracking-wide leading-5">
        — Founding Philosophy · Zoiko Group Inc.
      </p>
    </section>
  );
}

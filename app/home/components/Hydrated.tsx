"use client";

import React from "react";

const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const Hydrated = () => {
  return (
    <section className="w-full py-8 px-4 lg:px-8">
      <div
        className="relative mx-auto overflow-hidden rounded-3xl bg-cover bg-center"
        style={{
          backgroundImage: "url('/Rectangle 2 (5).png')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B6C98]/70 via-[#6AAFD4]/30 to-transparent"></div>

        {/* Content */}
        <div className="relative z-10 flex min-h-[620px] items-center">
          <div className="max-w-xl px-8 py-20 sm:px-12 lg:px-16">
            <h1 className="text-white leading-tight">
              <span className="block text-5xl md:text-6xl font-bold">Stay</span>

              <span
                className="block text-5xl md:text-6xl italic font-light"
                style={{
                  fontFamily: "Georgia, serif",
                }}
              >
                hydrated
              </span>

              <span className="block text-5xl md:text-6xl font-bold">
                Stay engineered.
              </span>
            </h1>

            <p className="mt-8 max-w-md text-white/85 text-lg leading-8">
              Activate your AQ-Logic™ Bio-Hydration Profile and receive
              personalized formulations on a cadence calibrated to you.
              <br />
              No commitment, no waste, no guessing.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-5">
              {/* Shop */}
              <button className="group flex items-center gap-4 rounded-full bg-white px-8 py-4 text-[#0F3556] font-medium shadow-lg transition hover:scale-105">
                Shop hydration
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F3556] text-white transition group-hover:translate-x-1">
                  <ArrowRight size={16} />
                </span>
              </button>

              {/* Business */}
              <button className="group flex items-center gap-4 rounded-full border border-white/30 bg-white/20 backdrop-blur-md px-8 py-4 text-white transition hover:bg-white/30">
                For business
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#27D5D7] text-[#0F3556] transition group-hover:translate-x-1">
                  <ArrowRight size={16} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hydrated;

import Image from "next/image";
import React from "react";

export default function WhoWeAreSection() {
  const features = [
    "AI-orchestrated execution",
    "Vertically integrated supply",
    "Multi-region resilience",
    "Continuously self-improving",
  ];

  return (
    <section className="relative w-full max-w-[1440px] mx-auto min-h-[757px] bg-slate-50 py-16 px-6 sm:px-12 lg:px-36 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-6 flex flex-col items-start z-10">
          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="size-2 bg-teal-500 rounded-sm" />
            <span className="text-teal-600 text-xs font-medium tracking-wide uppercase font-sans">
              Who We Are
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-5xl sm:text-6xl font-bold font-heading text-sky-950 leading-[1.05] mb-8">
            A new category <br />—{" "}
            <span className="font-serif font-light text-teal-500 italic">
              hydration
            </span>{" "}
            <br />
            infrastructure.
          </h2>

          {/* Body Paragraphs */}
          <div className="space-y-6 text-slate-700 text-base leading-7 max-w-[526px] mb-10 font-sans">
            <p>
              Most companies in the global hydration market have built brands.
              AquaNoxx has built infrastructure. The distinction is not semantic
              — it is structural.
            </p>
            <p>
              Where conventional players operate within a fragmented,
              margin-compressed category, AquaNoxx is constructing the system
              layer that governs how hydration products are produced, priced,
              allocated, and delivered at scale. At the center of this system is
              AQ-Logic™ — a continuously executing intelligence engine.
            </p>
          </div>

          {/* Checkmark List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px] w-full max-w-[540px]">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="size-7 bg-teal-500 rounded-full flex items-center justify-center shrink-0">
                  <svg
                    className="w-3.5 h-3.5 text-white stroke-current stroke-2 fill-none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-sky-950 text-sm font-medium leading-6 font-sans">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Visual – div.alt-visual.png (graph + badge already baked into the image) */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="relative w-full max-w-[547px] aspect-[627/682]">
            <Image
              src="/div.alt-visual.png"
              alt="AquaNoxx vertically integrated hydration infrastructure visual"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 547px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

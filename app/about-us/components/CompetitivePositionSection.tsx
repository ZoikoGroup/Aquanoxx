import React from "react";

export default function CompetitivePositionSection() {
  const cards = [
    {
      badge: "Market Position",
      title: "Control vs. Participation",
      description:
        "AquaNoxx governs the infrastructure layer rather than competing for a share of consumer spend within it.",
      isHighlighted: true,
      // Icon 1: Grid / Box icon
      icon: (
        <svg className="size-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
      ),
    },
    {
      badge: "Intelligence",
      title: "Execution vs. Estimation",
      description:
        "AQ-Logic™ replaces manual planning with autonomous, governed decision execution at network scale.",
      isHighlighted: false,
      // Icon 2: Lightning / Spark icon
      icon: (
        <svg className="size-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
    },
    {
      badge: "Supply Architecture",
      title: "Network vs. Linear Chain",
      description:
        "A distributed, self-correcting node model removes single points of failure and improves continuity.",
      isHighlighted: false,
      // Icon 3: Nodes / Network icon
      icon: (
        <svg className="size-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 9v6m-3-3h6" />
        </svg>
      ),
    },
    {
      badge: "Economics",
      title: "Optimization vs. Commoditization",
      description:
        "Margins expand through system intelligence rather than brand premium or volume alone.",
      isHighlighted: false,
      // Icon 4: Chart / Trending Up icon
      icon: (
        <svg className="size-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 005.814-5.519l2.74-1.22m0 0l-5.94-2.28 2.28 5.941" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative w-full max-w-[1440px] mx-auto min-h-[930px] bg-white py-20 px-6 sm:px-12 lg:px-36 overflow-hidden">
      
      {/* Header Section */}
      <div className="flex flex-col items-center text-center max-w-[652px] mx-auto mb-16">
        {/* Top Badge Tag */}
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="size-1.5 bg-teal-500 rounded-sm" />
          <span className="text-teal-600 text-xs font-medium tracking-wide uppercase font-sans">
            Competitive Position
          </span>
        </div>

        {/* Title */}
        <h2 className="text-4xl sm:text-5xl font-bold font-heading text-sky-950 leading-[1.25] mb-6">
          A structural advantage — <br />
          not a <span className="font-serif font-light text-teal-500 italic">brand</span> advantage.
        </h2>

        {/* Subtitle */}
        <p className="text-slate-700 text-base font-normal leading-7 max-w-[530px] font-sans">
          AquaNoxx does not compete primarily for consumer preference. It
          competes for structural position across the supply, allocation, and
          distribution chain.
        </p>
      </div>

      {/* 2x2 Feature Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1150px] mx-auto">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`relative min-h-[256px] rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
              card.isHighlighted
                ? "bg-gradient-to-r from-teal-500 to-cyan-800 text-white shadow-[0px_12px_36px_rgba(45,168,183,0.25)] border border-transparent"
                : "bg-white text-sky-950 ring-1 ring-slate-900/10 shadow-sm hover:shadow-md"
            }`}
          >
            {/* Top Icon Badge */}
            <div
              className={`size-11 rounded-full flex items-center justify-center shrink-0 mb-6 ${
                card.isHighlighted ? "bg-white/20" : "bg-sky-100"
              }`}
            >
              {card.icon}
            </div>

            {/* Content */}
            <div className="flex flex-col">
              {/* Category Label */}
              <span
                className={`text-xs font-medium uppercase tracking-wider font-sans mb-2 ${
                  card.isHighlighted ? "text-white/70" : "text-slate-400"
                }`}
              >
                {card.badge}
              </span>

              {/* Card Title */}
              <h3
                className={`text-xl font-serif font-normal leading-9 mb-2 ${
                  card.isHighlighted ? "text-white" : "text-sky-950"
                }`}
              >
                {card.title}
              </h3>

              {/* Card Description */}
              <p
                className={`text-base font-normal leading-6 font-sans ${
                  card.isHighlighted ? "text-white/90" : "text-slate-500"
                }`}
              >
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
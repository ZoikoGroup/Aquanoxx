import Image from "next/image";

export default function BentoGridSection() {
  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1168px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Card 1: Featured Product (Large Card with Image Overlay) */}
        <div className="md:col-span-5 relative bg-gradient-to-br from-cyan-100 to-blue-50 rounded-3xl p-8 min-h-[384px] overflow-hidden flex flex-col justify-between">
          <div className="relative z-10 max-w-[170px] sm:max-w-[200px]">
            {/* Tag */}
            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/40 text-cyan-600 text-[11px] font-semibold font-['Manrope'] uppercase tracking-wide mb-4">
              Featured
            </span>

            {/* Title */}
            <h3 className="text-sky-950 text-3xl font-bold font-['Archivo'] leading-tight mb-3">
              Performance /<br />Pure
            </h3>

            {/* Description */}
            <p className="text-slate-700 text-sm font-normal font-['Manrope'] leading-relaxed mb-6">
              Bio-functional mineral profile. Engineered to match your hydration biology — calibrated, not generic.
            </p>

            {/* Product Meta Info */}
            <div className="space-y-2">
              <div className="text-sky-950 text-xs font-semibold font-['Manrope']">
                750ml
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-sky-950 text-xs font-semibold font-['Manrope']">
                  $3.40
                </span>
                <span className="text-gray-500 text-xs font-normal font-['Manrope']">
                  per bottle
                </span>
              </div>

              <div className="flex items-center gap-1.5 pt-1">
                <span className="text-sky-950 text-xs font-semibold font-['Manrope']">
                  4.9
                </span>
                <span className="text-gray-500 text-xs font-normal font-['Manrope']">
                  ★ 2.1k
                </span>
              </div>
            </div>
          </div>

          {/* Product Image Overlay */}
          <div className="absolute right-1 bottom-2 top-12 w-24 sm:right-2 sm:bottom-3 sm:top-10 sm:w-44 pointer-events-none z-0">
            <Image
              src="/product-pure-clean-2.png"
              alt="Performance Pure Water Bottle"
              fill
              sizes="160px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* Right Section Grid Container */}
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6">
          {/* Card 2: Reliability Metric */}
          <div className="sm:col-span-7 bg-sky-950 rounded-3xl p-7 min-h-[192px] flex flex-col justify-between">
            <span className="text-cyan-300 text-xs font-medium font-['Manrope'] uppercase tracking-wide">
              — Reliability
            </span>
            <div className="flex items-baseline my-2">
              <span className="text-white text-6xl font-bold font-['Archivo'] leading-none">
                99
              </span>
              <span className="text-teal-400 text-3xl font-semibold font-['Archivo'] ml-1">
                %
              </span>
            </div>
            <p className="text-white/70 text-xs font-normal font-['Manrope'] leading-relaxed">
              Fulfillment SLA across all five operating regions
            </p>
          </div>

          {/* Card 3: Live Network Metric */}
          <div className="sm:col-span-5 bg-stone-100 rounded-3xl p-7 min-h-[192px] flex flex-col justify-between">
            <span className="text-cyan-500 text-xs font-semibold font-['Manrope'] uppercase tracking-wide">
              — Live network
            </span>
            <div className="text-sky-950 text-4xl font-bold font-['Archivo'] my-2">
              47
            </div>
            <p className="text-slate-700 text-xs font-normal font-['Manrope'] leading-relaxed">
              Active manufacturing & distribution nodes
            </p>
          </div>

          {/* Card 4: AQ-Logic Uptime */}
          <div className="sm:col-span-7 bg-white rounded-3xl border border-slate-900/5 p-7 min-h-[160px] flex flex-col justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <span className="text-cyan-500 text-xs font-semibold font-['Manrope'] uppercase tracking-wide">
                — AQ-Logic™ uptime
              </span>
              <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
            </div>
            <div className="text-sky-950 text-3xl font-bold font-['Archivo'] my-1">
              94.7%
            </div>
            <p className="text-slate-700 text-xs font-normal font-['Manrope'] leading-relaxed">
              Forecast accuracy across the demand layer
            </p>
          </div>

          {/* Card 5: Quote / Testimonial */}
          <div className="sm:col-span-5 bg-slate-100 rounded-3xl p-7 min-h-[160px] flex flex-col justify-between">
            <span className="text-cyan-500 text-5xl font-normal font-['Fraunces'] leading-none block -mt-2">
              “
            </span>
            <p className="text-sky-950 text-base font-light font-['Fraunces'] leading-snug my-1">
              Genuinely the best water I've ever had on a daily basis.
            </p>
            <span className="text-gray-500 text-xs font-medium font-['Manrope'] uppercase tracking-wide">
              — Wirecutter, 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";

// Step Item Interface
interface HAASStep {
  id: string;
  number: string;
  title: string;
  description: React.ReactNode;
}

const steps: HAASStep[] = [
  {
    id: "1",
    number: "01",
    title: "Auto-optimized delivery",
    description: (
      <>
        Replenishment cadence calibrated to your consumption
        <br className="hidden sm:inline" />
        signals — not fixed schedule assumptions.
      </>
    ),
  },
  {
    id: "2",
    number: "02",
    title: "Predictive replenishment",
    description: (
      <>
        AQ-Logic™ forecasts depletion at the device, location, and
        <br className="hidden sm:inline" />
        account level continuously.
      </>
    ),
  },
  {
    id: "3",
    number: "03",
    title: "Consumption-based adjustment",
    description: (
      <>
        Your subscription self-adjusts to seasonality, headcount,
        <br className="hidden sm:inline" />
        and behavioral signals.
      </>
    ),
  },
  {
    id: "4",
    number: "04",
    title: "Recurring efficiency",
    description: (
      <>
        Operating burden is materially reduced as the system
        <br className="hidden sm:inline" />
        absorbs replenishment logic.
      </>
    ),
  },
];

export default function HAASSection() {
  return (
    <section className="w-full bg-stone-50 py-16 px-4 sm:px-6 lg:px-8 min-h-[1035px] flex items-center justify-center">
      <div className="max-w-[1171px] mx-auto w-full flex flex-col gap-12">
        {/* Top Header Section */}
        <div className="max-w-[774px]">
          {/* Tag */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
            <span className="text-cyan-500 text-xs font-medium font-['Manrope'] uppercase tracking-wide">
              Hydration-as-a-Service
            </span>
          </div>

          {/* Title */}
          <h2 className="text-sky-950 text-4xl sm:text-6xl font-bold font-['Archivo'] leading-tight mb-6">
            Subscribe once. <br />
            Forget about it{" "}
            <span className="font-light font-['Fraunces'] text-cyan-500">
              forever
            </span>
            .
          </h2>

          {/* Subtitle */}
          <p className="text-slate-700 text-base font-normal font-['Manrope'] leading-relaxed max-w-[550px]">
            Predictive replenishment informed by your consumption data.
            Subscription cadence calibrated by AQ-Logic™. The system absorbs the
            operating burden — you just stay hydrated.
          </p>
        </div>

        {/* Main Content Grid: Left List Card & Right Hardware Layer Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Feature Steps Card */}
          <div className="lg:col-span-6 bg-white rounded-[40px] border border-slate-900/5 p-8 sm:p-12 flex flex-col shadow-xs">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex gap-6 py-6 ${
                  index !== steps.length - 1
                    ? "border-b border-slate-900/5"
                    : ""
                } ${index === 0 ? "pt-0" : ""} ${index === steps.length - 1 ? "pb-0" : ""}`}
              >
                {/* Number */}
                <span className="text-cyan-500 text-xs font-semibold font-['Archivo'] pt-1 shrink-0">
                  {step.number}
                </span>

                {/* Content */}
                <div>
                  <h3 className="text-sky-950 text-lg font-semibold font-['Archivo'] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm font-normal font-['Manrope'] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: AquaNoxx Node Hardware Card */}
          <div className="lg:col-span-6 relative bg-sky-950 rounded-[40px] p-8 sm:p-12 text-white overflow-hidden flex flex-col justify-between min-h-[596px]">
            {/* Top Content */}
            <div className="relative z-10 space-y-6">
              <span className="text-cyan-300 text-xs font-medium font-['Manrope'] uppercase tracking-wide block">
                — Hardware layer
              </span>

              <h3 className="text-white text-4xl sm:text-5xl font-bold font-['Archivo'] leading-none">
                AquaNoxx
                <br />
                Node™
              </h3>

              <p className="text-cyan-300 text-lg font-light font-['Fraunces'] leading-snug">
                A smart hydration system for the workplace.
              </p>

              <p className="text-white/70 text-base font-light font-['Manrope'] leading-relaxed max-w-[384px]">
                Real-time usage tracking, AI-driven replenishment, and
                continuous feedback into AQ-Logic™. Not a disconnected gadget —
                a sensor inside the global operating system.
              </p>
            </div>

            {/* Bottom Metrics Bar */}
            <div className="relative z-10 pt-8 mt-12 border-t border-white/10 grid grid-cols-3 gap-4">
              {/* Metric 1 */}
              <div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-white text-2xl sm:text-3xl font-bold font-['Archivo']">
                    2,148
                  </span>
                  <span className="text-white/60 text-sm font-bold font-['Archivo']">
                    L
                  </span>
                </div>
                <span className="text-white/60 text-xs font-medium font-['Manrope'] uppercase tracking-wide block mt-1">
                  Per week
                </span>
              </div>

              {/* Metric 2 */}
              <div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-white text-2xl sm:text-3xl font-bold font-['Archivo']">
                    0.8
                  </span>
                  <span className="text-white/60 text-sm font-bold font-['Archivo']">
                    d
                  </span>
                </div>
                <span className="text-white/60 text-xs font-medium font-['Manrope'] uppercase tracking-wide block mt-1">
                  Forecast window
                </span>
              </div>

              {/* Metric 3 */}
              <div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-white text-2xl sm:text-3xl font-bold font-['Archivo']">
                    99.6
                  </span>
                  <span className="text-white/60 text-sm font-bold font-['Archivo']">
                    %
                  </span>
                </div>
                <span className="text-white/60 text-xs font-medium font-['Manrope'] uppercase tracking-wide block mt-1">
                  Uptime
                </span>
              </div>
            </div>

            {/* Radial Glow Effect */}
            <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-radial from-cyan-500/25 to-cyan-500/0 to-70% rounded-full pointer-events-none z-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

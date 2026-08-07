import React from "react";

// Process Step Data Definition
interface ProcessStep {
  number: number;
  title: string;
  description: React.ReactNode;
}

const steps: ProcessStep[] = [
  {
    number: 1,
    title: "Input",
    description: (
      <>
        Consumption signals enter from every source — B2C, B2B, and Node™ telemetry.
      </>
    ),
  },
  {
    number: 2,
    title: "Intelligence",
    description: (
      <>
        AQ-Logic™ models demand, allocation, and pricing simultaneously.
      </>
    ),
  },
  {
    number: 3,
    title: "Decision",
    description: (
      <>
        Governed policies determine where to produce, allocate, and route.
      </>
    ),
  },
  {
    number: 4,
    title: "Outcome",
    description: (
      <>
        Inventory deployed at the point of demand with full traceability.
      </>
    ),
  },
  {
    number: 5,
    title: "Feedback",
    description: (
      <>
        Every transaction makes the system smarter, faster, and more accurate.
      </>
    ),
  },
];

export default function SignalToDeliverySection() {
  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1168px] mx-auto relative bg-white rounded-[40px] border border-slate-900/5 p-8 sm:p-12 overflow-hidden shadow-xs">
        {/* Subtle Radial Glow in Top Right */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-radial from-blue-50 to-blue-50/0 to-70% rounded-full pointer-events-none" />

        {/* Section Header */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <h2 className="text-sky-950 text-2xl sm:text-3xl font-bold font-['Archivo'] leading-tight">
            From signal to delivery
          </h2>

          {/* Live Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-50 px-3.5 py-2 rounded-full self-start sm:self-auto">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" />
            <span className="text-cyan-500 text-xs font-medium font-['Manrope'] leading-none">
              Live · continuously executing
            </span>
          </div>
        </div>

        {/* Process Flow Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              <div className="bg-stone-50 rounded-[20px] p-6 h-48 flex flex-col justify-start transition-transform hover:-translate-y-1 duration-200">
                {/* Step Number Badge */}
                <div className="w-7 h-7 bg-sky-950 rounded-2xl flex items-center justify-center text-white text-xs font-semibold font-['Archivo'] mb-4">
                  {step.number}
                </div>

                {/* Step Title */}
                <h3 className="text-sky-950 text-base font-semibold font-['Archivo'] mb-2">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-gray-500 text-xs font-normal font-['Manrope'] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connecting Line between cards (Visible on desktop screens only) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-9 -right-3 w-3 h-px bg-slate-900/10 z-20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

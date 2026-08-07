import React from "react";

interface StatItem {
  value: string;
  unit?: string;
  label: React.ReactNode;
}

const stats: StatItem[] = [
  {
    value: "2.4M",
    unit: "L",
    label: (
      <>
        Annually under
        <br />
        governed allocation
      </>
    ),
  },
  {
    value: "5",
    label: (
      <>
        Continents with active
        <br />
        supply corridors
      </>
    ),
  },
  {
    value: "×3",
    label: (
      <>
        Manufacturing
        <br />
        redundancy per node
      </>
    ),
  },
  {
    value: "2,847",
    label: (
      <>
        AquaNoxx Node™
        <br />
        devices deployed
      </>
    ),
  },
];

export default function TrustStrip(): React.JSX.Element {
  return (
    <div className="w-full max-w-[1168px] mx-auto rounded-3xl bg-sky-950 px-6 py-7 sm:px-12 outline outline-1 -outline-offset-1 outline-stone-50">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`flex flex-col justify-center ${
              index === 1 || index === 3
                ? "border-l-[0.8px] border-stone-50/60 pl-5 lg:pl-6"
                : index === 2
                  ? "lg:border-l-[0.8px] lg:border-stone-50/60 lg:pl-6"
                  : ""
            }`}
          >
            {/* Value and Optional Unit */}
            <div className="flex items-baseline gap-1">
              <span className="font-['Archivo'] text-3xl font-bold leading-8 text-blue-50">
                {stat.value}
              </span>
              {stat.unit && (
                <span className="font-['Archivo'] text-lg font-bold leading-4 text-stone-50">
                  {stat.unit}
                </span>
              )}
            </div>

            {/* Label */}
            <p className="mt-2 font-['Manrope'] text-xs font-normal leading-4 text-stone-50">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

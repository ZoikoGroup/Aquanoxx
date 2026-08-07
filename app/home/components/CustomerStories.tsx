import React from "react";

// Testimonial Interface
interface Testimonial {
  id: string;
  rating: string;
  quote: React.ReactNode;
  author: string;
  role: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    rating: "★★★★★",
    quote: (
      <>
        The Bio-Profile actually figured out my hydration cycle. I drink less,
        feel better, and my recovery has visibly improved. The subscription just
        works.
      </>
    ),
    author: "Elena Marquez",
    role: "Marathon runner · Madrid",
    initials: "EM",
  },
  {
    id: "2",
    rating: "★★★★★",
    quote: (
      <>
        We replaced three vendors with AquaNoxx Node™. The replenishment alone
        saved our ops team six hours a week. Genuinely a category change.
      </>
    ),
    author: "James Kim",
    role: "Head of Workplace · Notion",
    initials: "JK",
  },
  {
    id: "3",
    rating: "★★★★★",
    quote: (
      <>
        What sets it apart isn&apos;t the bottle — it&apos;s that the whole supply
        chain feels designed. You can taste the consistency. It&apos;s just water
        that works.
      </>
    ),
    author: "Aisha Okonkwo",
    role: "Wellness writer · Lagos",
    initials: "AO",
  },
];

export default function CustomerStories() {
  return (
    <div className="w-full bg-stone-100 flex flex-col items-center">
      {/* ==========================================
          CUSTOMER STORIES SECTION
         ========================================== */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 max-w-[1440px]">
        <div className="max-w-[1297px] mx-auto flex flex-col items-center">
          {/* Section Tag */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
            <span className="text-cyan-500 text-xs font-medium font-['Manrope'] uppercase tracking-wide">
              Customer stories
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-center text-sky-950 text-4xl sm:text-5xl xl:text-6xl font-bold font-['Archivo'] leading-tight mb-4">
            Loved by people who actually{" "}
            <span className="font-light font-['Fraunces'] text-cyan-500">
              drink water
            </span>
            .
          </h2>

          {/* Subtitle */}
          <p className="text-center text-slate-700 text-base font-normal font-['Manrope'] leading-relaxed max-w-[600px] mb-12">
            Engineered hydration meets performance, recovery, and everyday
            wellness — across every region we operate in.
          </p>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-[1170px]">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-900/5 p-8 flex flex-col justify-between shadow-xs min-h-[288px]"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="text-cyan-500 text-sm font-normal font-['Segoe_UI_Symbol'] tracking-widest mb-4">
                    {item.rating}
                  </div>

                  {/* Quote */}
                  <p className="text-sky-950 text-base font-light font-['Fraunces'] leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Author Info Footer */}
                <div className="pt-4 border-t border-slate-900/5 flex items-center gap-3">
                  <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-sky-950 text-sm font-semibold font-['Archivo']">
                      {item.initials}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sky-950 text-sm font-semibold font-['Manrope'] leading-snug">
                      {item.author}
                    </span>
                    <span className="text-gray-500 text-xs font-normal font-['Manrope']">
                      {item.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

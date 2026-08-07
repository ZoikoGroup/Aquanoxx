"use client";

export default function CtaSection() {
  return (
    <section className="w-full px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#3DB3C7] via-[#2D8FA4] to-[#1F6F87] shadow-[0_20px_50px_rgba(61,179,199,0.25)]">
          {/* Decorative Circle */}
          <div className="absolute -right-10 bottom-[-70px] h-52 w-52 rounded-full bg-white/10 blur-sm"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-start justify-between gap-10 px-8 py-12 lg:flex-row lg:items-center lg:px-12">
            {/* Left */}
            <div className="max-w-xl">
              <h2 className="text-white text-4xl font-bold leading-tight lg:text-5xl">
                This is not a product.
                <br />
                This is{" "}
                <span
                  className="font-normal italic"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  infrastructure.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/75">
                AquaNoxx™ is a fundamental reconfiguration of how hydration is
                produced, governed, distributed, and consumed at global scale —
                for consumers, partners, enterprise buyers, and capital
                providers.
              </p>
            </div>

            {/* Right */}
            <div className="flex w-full max-w-sm flex-col gap-4">
              {/* Primary Button */}
              <button className="group flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 text-sm font-medium text-[#1F6F87] transition-all duration-300 hover:scale-105">
                Become a Partner
                <svg
                  className="size-4 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                  />
                </svg>
              </button>

              {/* Secondary Button */}
              <button className="h-14 rounded-full border border-white/30 bg-transparent text-sm font-medium text-white transition-all duration-300 hover:bg-white/10">
                Investor Relations
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

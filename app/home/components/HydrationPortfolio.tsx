"use client";

import Image from "next/image";
import React, { useState } from "react";

// Product Data Type Definition
interface Product {
  id: string;
  badge: string;
  title: string;
  description: string;
  price: string;
  volume: string;
  image: string;
}

type TabId = "Consumer" | "Business" | "Distributor";

const portfolio: Record<TabId, Product[]> = {
  Consumer: [
    {
      id: "1",
      badge: "AI recommended",
      title: "Performance / Pure",
      description: "Bio-profile optimized for performance days",
      price: "$3.40",
      volume: "750 ml",
      image: "/div.product-visual (4).png",
    },
    {
      id: "2",
      badge: "High demand",
      title: "Recovery / Mineral+",
      description: "Functional electrolyte for after-effort recovery",
      price: "$3.80",
      volume: "500 ml",
      image: "/div.product-visual (5).png",
    },
    {
      id: "3",
      badge: "Region optimized",
      title: "Daily / Alkaline",
      description: "Subscription-ready, balanced for everyday use",
      price: "$4.20",
      volume: "1 L",
      image: "/div.product-visual (6).png",
    },
    {
      id: "4",
      badge: "Ready to ship",
      title: "Sport / Glass",
      description: "Premium glass format for hospitality moments",
      price: "$5.10",
      volume: "330 ml",
      image: "/div.product-visual (7).png",
    },
  ],
  Business: [
    {
      id: "1",
      badge: "Wholesale ready",
      title: "Case / 24 × 750 ml",
      description: "Palletized bulk format with drop-ship to any corridor",
      price: "$78.40",
      volume: "24 × 750 ml",
      image: "/div.product-visual (4).png",
    },
    {
      id: "2",
      badge: "Private label",
      title: "Private Label / AQ-Logic™",
      description: "Co-manufactured custom formulation under your brand",
      price: "Custom",
      volume: "Per project",
      image: "/div.product-visual (5).png",
    },
    {
      id: "3",
      badge: "Stocking program",
      title: "Hospitality / 330 ml Glass",
      description: "Premium glass for hotels, restaurants, and events",
      price: "$61.20",
      volume: "12 × 330 ml",
      image: "/div.product-visual (6).png",
    },
    {
      id: "4",
      badge: "HaaS",
      title: "Hydration-as-a-Service",
      description: "Smart dispensing through the AquaNoxx Node™",
      price: "$149/mo",
      volume: "Node™",
      image: "/div.product-visual (7).png",
    },
  ],
  Distributor: [
    {
      id: "1",
      badge: "Global corridor",
      title: "Container / 40′ HC",
      description: "Full container load across five active continents",
      price: "$2,480",
      volume: "40′ HC",
      image: "/div.product-visual (4).png",
    },
    {
      id: "2",
      badge: "Networked",
      title: "Pallet / Mixed SKU",
      description: "Mixed pallet with priority lane allocation",
      price: "$1,120",
      volume: "48 cases",
      image: "/div.product-visual (5).png",
    },
    {
      id: "3",
      badge: "OEM",
      title: "OEM / Concentrate",
      description: "Mineral concentrate for regional co-packing",
      price: "On request",
      volume: "1,000 L",
      image: "/div.product-visual (6).png",
    },
    {
      id: "4",
      badge: "AQ-Logic™",
      title: "Spot / Reserve",
      description: "AI-allocated reserve for demand spikes",
      price: "$1,940",
      volume: "24,000 L",
      image: "/div.product-visual (7).png",
    },
  ],
};

const tabs: TabId[] = ["Consumer", "Business", "Distributor"];

export default function HydrationPortfolioSection() {
  const [activeTab, setActiveTab] = useState<TabId>("Consumer");
  const products = portfolio[activeTab];

  return (
    <section className="w-full bg-stone-100 py-16 px-4 sm:px-8 lg:px-12 min-h-[950px]">
      <div className="max-w-[1440px] mx-auto flex flex-col items-start">
        {/* Header Tag */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
          <span className="text-cyan-500 text-xs font-medium font-['Manrope'] uppercase tracking-wide">
            Hydration portfolio
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-left text-sky-950 text-[clamp(2rem,4.8vw,3.75rem)] font-bold font-['Archivo'] leading-tight mb-4">
          Built for how you actually <span className="font-light font-['Fraunces'] text-cyan-500">live</span>.
        </h2>

        {/* Subtitle */}
        <p className="text-left text-slate-700 text-sm sm:text-base font-normal font-['Manrope'] leading-relaxed max-w-[612px] mb-8">
          Switch the lens to consumer, business, or distributor — the surface adapts, the
          system underneath stays unified.
        </p>

        {/* Switcher Tab */}
        <div className="bg-white rounded-full p-1 border border-slate-900/5 flex items-center w-full max-w-[400px] sm:w-auto mb-12 shadow-sm">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
              className={`flex-1 sm:flex-none px-2 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 font-['Manrope'] whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-sky-950 text-white shadow-sm'
                  : 'text-gray-500 hover:text-sky-950'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-[1168px]">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl border border-slate-900/5 overflow-hidden flex flex-col justify-between min-h-[528px] shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Product Visual Container */}
              <div className="relative w-full h-80 bg-stone-50 overflow-hidden p-4">
                {/* Product Image (badge & volume labels are already in the artwork) */}
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(min-width: 1024px) 274px, (min-width: 640px) 45vw, 100vw"
                  className="object-contain p-5 pointer-events-none"
                />
              </div>

              {/* Product Info */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-sky-950 text-base font-semibold font-['Archivo'] mb-1">
                    {product.title}
                  </h3>
                  <p className="text-gray-500 text-xs font-normal font-['Manrope'] leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Footer / Price & CTA */}
                <div className="pt-4 border-t border-slate-900/5 flex items-center justify-between mt-4">
                  <span className="text-sky-950 text-base font-semibold font-['Archivo']">
                    {product.price}
                  </span>
                  <button
                    aria-label={`Add ${product.title} to cart`}
                    className="w-8 h-8 rounded-2xl bg-stone-50 border border-slate-900/20 flex items-center justify-center text-sky-950 text-sm font-normal font-['Manrope'] hover:bg-sky-950 hover:text-white transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

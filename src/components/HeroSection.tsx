"use client";

import { ArrowRight, CheckCircle2, Plus } from "lucide-react";
import { STORE_CONFIG } from "@/data/store";

interface HeroSectionProps {
  onQuickOrder: () => void;
}

export default function HeroSection({ onQuickOrder }: HeroSectionProps) {
  return (
    <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Top Row: Large Display Headline (Left) + Concise Copy (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#111827] leading-[1.08]">
              {STORE_CONFIG.heroTitle}
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pt-2 space-y-4">
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              {STORE_CONFIG.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#111827]" />
                {STORE_CONFIG.productSpec}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#111827]" />
                Eceran & Partai Warung
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Action Row: Dual-Action Pill + Quick Meta Pills */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center p-1.5 rounded-full border border-gray-200 bg-white shadow-2xs">
            <button
              type="button"
              onClick={onQuickOrder}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111827] hover:bg-gray-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Pesan Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#produk"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-sm font-medium text-gray-700 hover:text-[#111827] transition-colors"
            >
              <span>Atur Pesanan</span>
              <Plus className="w-4 h-4 text-gray-400" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500">
            <span className="px-3.5 py-2 rounded-full bg-gray-100 font-medium text-[#111827]">
              {STORE_CONFIG.operatingHours}
            </span>
            <a
              href={STORE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full border border-gray-200 hover:bg-gray-50 font-medium text-gray-700 transition-colors"
            >
              {STORE_CONFIG.locationName} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

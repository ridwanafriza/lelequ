"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { FishCondition, OrderDraft, STORE_CONFIG } from "@/data/store";

interface ProductShowcaseProps {
  condition: FishCondition;
  setCondition: (val: FishCondition) => void;
  weightKg: number;
  setWeightKg: (val: number) => void;
  onTriggerOrder: (draft: OrderDraft) => void;
}

export default function ProductShowcase({
  condition,
  setCondition,
  weightKg,
  setWeightKg,
  onTriggerOrder,
}: ProductShowcaseProps) {
  const [note, setNote] = useState("");

  return (
    <section id="produk" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Outer Sleek Cool-Gray Frame (Mirrors Reference 3-Card Container) */}
        <div className="rounded-[32px] bg-[#F3F4F6] border border-gray-200/80 p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* CARD 1: Pricing & Info */}
            <div className="rounded-[24px] bg-white border border-gray-200/70 p-6 sm:p-7 flex flex-col justify-between min-h-[340px]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Harga Kolam
                </span>
                <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-semibold text-[#111827]">
                  Negosiasi WA
                </span>
              </div>

              <div className="my-6">
                <p className="text-xs font-medium text-gray-500 mb-1">
                  Mulai dari
                </p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
                    {STORE_CONFIG.priceRangeLabel}
                  </span>
                  <span className="text-sm font-medium text-gray-500">
                    {STORE_CONFIG.priceUnit}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  {STORE_CONFIG.priceNote}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>100% Pakan Pelet</span>
                <span>Timbangan Pas</span>
              </div>
            </div>

            {/* CARD 2: Interactive Selector (Condition + Weight) */}
            <div className="rounded-[24px] bg-white border border-gray-200/70 p-6 sm:p-7 flex flex-col justify-between min-h-[340px]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Atur Pesanan
                </span>
                <span className="text-xs font-medium text-gray-500">
                  2 Langkah Simpel
                </span>
              </div>

              <div className="my-5 space-y-5">
                {/* Condition Selector */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-2">
                    Kondisi Lele
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["Hidup", "Sudah Disembelih & Dibersihkan"] as FishCondition[]).map(
                      (item) => {
                        const isSelected = condition === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setCondition(item)}
                            className={`px-3.5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                              isSelected
                                ? "bg-[#111827] text-white border-[#111827]"
                                : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                            }`}
                          >
                            <span>{item === "Hidup" ? "Hidup" : "Sudah Bersih"}</span>
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Weight Counter */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-semibold text-gray-500">
                      Estimasi Berat
                    </span>
                    <span className="text-[11px] text-gray-400">
                      Bisa diubah saat deal WA
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2.5 bg-gray-100 p-1 rounded-full">
                    <button
                      type="button"
                      onClick={() => setWeightKg(Math.max(1, weightKg - 1))}
                      aria-label="Kurangi berat"
                      className="w-8 h-8 rounded-full bg-white text-[#111827] flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="min-w-[52px] text-center text-sm font-bold text-[#111827]">
                      {weightKg} kg
                    </span>
                    <button
                      type="button"
                      onClick={() => setWeightKg(Math.min(100, weightKg + 1))}
                      aria-label="Tambah berat"
                      className="w-8 h-8 rounded-full bg-[#111827] text-white flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Optional Note */}
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Catatan opsional (misal: ambil sore)"
                  className="w-full px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 text-xs sm:text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#111827]"
                />
              </div>

              <button
                type="button"
                onClick={() => onTriggerOrder({ condition, weightKg, note })}
                className="w-full py-3 px-5 rounded-full bg-[#111827] hover:bg-gray-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Lanjut Konfirmasi WA</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* CARD 3: Product Visual + Floating Action Pill (Mirrors Reference Right Card) */}
            <div className="relative rounded-[24px] bg-[#E5E7EB] border border-gray-200/70 overflow-hidden min-h-[340px] flex flex-col justify-between p-5">
              <img
                src={STORE_CONFIG.heroImage}
                alt={STORE_CONFIG.productName}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-xs font-semibold text-[#111827]">
                  {STORE_CONFIG.productName}
                </span>
              </div>

              {/* Floating Bottom Capsule Bar (Mirrors Reference "AI Assistant" Floating Pill) */}
              <div className="relative z-10 mt-auto bg-white/95 backdrop-blur-md border border-white rounded-full p-2 pl-4 shadow-sm flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#111827] truncate">
                    {condition === "Hidup" ? "Opsi: Lele Hidup" : "Opsi: Sudah Bersih"}
                  </p>
                  <p className="text-[11px] text-gray-500 truncate">
                    Estimasi {weightKg} kg • Klik untuk pesan
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onTriggerOrder({ condition, weightKg, note })}
                  aria-label="Pesan cepat"
                  className="w-10 h-10 rounded-full bg-[#111827] hover:bg-gray-800 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
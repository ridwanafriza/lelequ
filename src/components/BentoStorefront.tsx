"use client";

import Image from "next/image";
import { ArrowUpRight, Clock, MapPin, Tag } from "lucide-react";
import {
  FishCondition,
  HIGHLIGHTS,
  OrderDraft,
  STORE_CONFIG,
} from "@/data/store";
import Reveal from "@/components/Reveal";

interface BentoStorefrontProps {
  condition: FishCondition;
  setCondition: (value: FishCondition) => void;
  weightKg: number;
  setWeightKg: (value: number) => void;
  onTriggerOrder: (draft: OrderDraft) => void;
}

const CONDITIONS: FishCondition[] = ["Hidup", "Sudah Disembelih & Dibersihkan"];
const MIN_KG = 1;
const MAX_KG = 50;

const HERO_STATS = [
  "Pakan 100% pelet",
  "Isi 7–9 ekor per kg",
  "Antar Madiun & sekitar",
  "06.00 – 20.00 WIB",
];

const rupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

/** Ambil angka min & max dari label harga, contoh "Rp 20.000 – Rp 22.000". */
function parsePriceRange(label: string): [number, number] {
  const numbers = label.match(/\d[\d.]*/g) ?? [];
  const toNumber = (raw?: string) => Number(raw?.replace(/\./g, "") ?? 0);
  const min = toNumber(numbers[0]);
  const max = toNumber(numbers[1]);
  return [min, max > 0 ? max : min];
}

export default function BentoStorefront({
  condition,
  setCondition,
  weightKg,
  setWeightKg,
  onTriggerOrder,
}: BentoStorefrontProps) {
  const [priceMin, priceMax] = parsePriceRange(STORE_CONFIG.priceRangeLabel);

  return (
    <>
      {/* ============ HERO — scene kolam sebagai latar penuh ============ */}
      <section id="produk" className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0">
          <Image
            src={STORE_CONFIG.heroImage}
            alt=""
            width={1600}
            height={900}
            unoptimized
            priority
            className="h-full w-full object-cover object-[72%_50%]"
          />
          <div className="absolute inset-0 bg-canvas/72 md:bg-transparent" />
          <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-canvas via-canvas/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas to-transparent" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 md:pt-24 md:pb-20">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-sm text-ink-soft">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>Panen harian — {STORE_CONFIG.locationName}</span>
            </div>

            <h1 className="mt-5 max-w-xl text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-ink">
              {STORE_CONFIG.tagline}
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">
              {STORE_CONFIG.heroSubtitle}
            </p>

            <p className="mt-6 text-lg text-ink tabular-nums">
              {STORE_CONFIG.priceRangeLabel}
              <span className="text-muted text-sm"> {STORE_CONFIG.priceUnit}</span>
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onTriggerOrder({ condition, weightKg })}
                className="inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-ink px-6 py-3.5 text-sm font-medium text-canvas hover:bg-black transition-colors cursor-pointer"
              >
                <span>Pesan sekarang</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <a
                href="#cara-pesan"
                className="inline-flex items-center justify-center rounded-[10px] border border-ink/15 px-6 py-3.5 text-sm font-medium text-ink hover:bg-ink/5 transition-colors"
              >
                Lihat cara pesan
              </a>
            </div>
          </Reveal>

          {/* Strip fakta — hairline, tanpa ikon berwarna */}
          <Reveal delay={60}>
            <ul className="mt-12 md:mt-16 border-t border-ink/10 pt-5 flex flex-wrap gap-x-8 gap-y-2.5">
              {HERO_STATS.map((stat) => (
                <li key={stat} className="text-sm text-ink-soft">
                  {stat}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ============ ATUR PESANAN + INFO ============ */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Panel gelap — satu-satunya bidang pekat di halaman */}
          <Reveal className="md:col-span-7">
            <div className="rounded-[20px] bg-ink p-6 sm:p-8 h-full text-canvas">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-sm text-canvas/60">Atur pesanan</span>
                  <h2 className="mt-1 text-xl sm:text-2xl font-medium">
                    Pilih kondisi & perkiraan berat
                  </h2>
                </div>
                <span className="shrink-0 rounded-[10px] bg-canvas px-3 py-1.5 text-sm font-medium text-ink tabular-nums">
                  {weightKg} kg
                </span>
              </div>

              {/* Kondisi lele */}
              <p className="mt-6 mb-2.5 text-sm text-canvas/70">Kondisi lele</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CONDITIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={condition === item}
                    onClick={() => setCondition(item)}
                    className={`rounded-[10px] border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                      condition === item
                        ? "border-accent bg-accent text-white font-medium"
                        : "border-white/15 text-canvas/70 hover:bg-white/5"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Perkiraan berat */}
              <div className="mt-6">
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <label htmlFor="weight-kg" className="text-sm text-canvas/70">
                    Perkiraan berat
                  </label>
                  <span className="text-xs text-canvas/50 tabular-nums">
                    {MIN_KG} – {MAX_KG} kg
                  </span>
                </div>
                <input
                  id="weight-kg"
                  type="range"
                  min={MIN_KG}
                  max={MAX_KG}
                  step={1}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full accent-[#b45309] cursor-pointer"
                />
              </div>

              {/* Estimasi total */}
              {priceMin > 0 && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-sm text-canvas/70">
                    Estimasi total {weightKg} kg
                  </span>
                  <span className="text-sm font-medium tabular-nums">
                    {rupiah(priceMin * weightKg)} – {rupiah(priceMax * weightKg)}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() => onTriggerOrder({ condition, weightKg })}
                className="group mt-5 w-full inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-canvas py-3.5 text-sm font-medium text-ink hover:bg-white transition-colors cursor-pointer"
              >
                <span>Lanjut ke konfirmasi</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </Reveal>

          {/* Kartu info toko */}
          <Reveal className="md:col-span-5" delay={60}>
            <div className="card card-hover rounded-[16px] p-6 sm:p-8 h-full flex flex-col justify-between gap-5">
              <div>
                <span className="text-sm text-muted">Info toko</span>
                <h2 className="mt-1 text-xl sm:text-2xl font-medium text-ink">
                  Jam, lokasi & harga
                </h2>

                <ul className="mt-5 divide-y divide-ink/10">
                  <li className="flex items-start gap-3 py-3.5 first:pt-0">
                    <Tag className="w-4 h-4 mt-0.5 text-muted shrink-0" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-medium text-ink">Kisaran harga</p>
                      <p className="text-sm text-ink-soft tabular-nums">
                        {STORE_CONFIG.priceRangeLabel} {STORE_CONFIG.priceUnit}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 py-3.5">
                    <Clock className="w-4 h-4 mt-0.5 text-muted shrink-0" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-medium text-ink">Jam operasional</p>
                      <p className="text-sm text-ink-soft">
                        {STORE_CONFIG.operatingHours}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 py-3.5 last:pb-0">
                    <MapPin className="w-4 h-4 mt-0.5 text-muted shrink-0" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {STORE_CONFIG.locationName}
                      </p>
                      <p className="text-sm text-ink-soft">
                        {STORE_CONFIG.locationAddress}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <p className="text-xs text-muted border-t border-ink/10 pt-4 leading-relaxed">
                {STORE_CONFIG.priceNote}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ KEUNGGULAN — daftar hairline, bukan tiga kartu seragam ============ */}
      <section id="keunggulan" className="px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
          <Reveal className="md:col-span-4">
            <div className="md:sticky md:top-24">
              <span className="text-sm text-muted">Keunggulan</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-medium leading-snug text-ink">
                Kenapa beli di {STORE_CONFIG.brandName}?
              </h2>
              <p className="mt-3 text-sm text-muted">
                Dari kolam sendiri, tanpa perantara.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-8" delay={60}>
            <ul className="border-t border-ink/10">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_1.6fr] gap-1.5 sm:gap-8 py-6 border-b border-ink/10"
                >
                  <h3 className="text-base font-medium text-ink">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}

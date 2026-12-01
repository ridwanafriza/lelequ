"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";

const BENEFITS = [
  "Harga partai khusus warung & katering",
  "Antar rutin tiap pagi sesuai jadwal",
  "Pesanan H-1, stok disiapkan lebih dulu",
  "Bisa catatan langganan & invoice warung",
];

interface MitraWarungProps {
  onQuickOrder: () => void;
}

export default function MitraWarung({ onQuickOrder }: MitraWarungProps) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="card rounded-[20px] p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <span className="text-sm text-muted">Program mitra</span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-medium leading-snug text-ink max-w-sm">
                  Jadi mitra warung, harganya lebih ringan.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft max-w-md">
                  Punya warung, katering, atau sering beli rutin? Kita atur
                  jadwal antar dan harga khusus — tanpa kontrak ribet, cukup
                  chat dan deal.
                </p>
                <button
                  type="button"
                  onClick={onQuickOrder}
                  className="group mt-6 inline-flex items-center gap-1.5 rounded-[10px] bg-ink px-6 py-3.5 text-sm font-medium text-canvas hover:bg-black transition-colors cursor-pointer"
                >
                  <span>Chat harga partai</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              </div>

              <ul className="divide-y divide-ink/10 border-t border-ink/10">
                {BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 py-4 text-sm text-ink-soft"
                  >
                    <Check
                      className="w-4 h-4 mt-0.5 text-accent shrink-0"
                      strokeWidth={1.5}
                    />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

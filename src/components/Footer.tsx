"use client";

import Image from "next/image";
import { ArrowUp, ArrowUpRight, Clock, Instagram, MapPin, MessageCircle } from "lucide-react";
// Kredit foto (PHOTO_CREDITS) sengaja tidak dipakai dulu — baris kredit di footer sedang dikomentari.
import { STORE_CONFIG } from "@/data/store";
import Reveal from "@/components/Reveal";

interface FooterProps {
  onQuickOrder: () => void;
}

export default function Footer({ onQuickOrder }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const contactRows = [
    {
      label: "WhatsApp",
      sublabel: STORE_CONFIG.whatsappDisplay,
      icon: MessageCircle,
      onClick: onQuickOrder,
    },
    {
      label: "Instagram",
      sublabel: STORE_CONFIG.instagramHandle,
      icon: Instagram,
      href: STORE_CONFIG.instagramUrl,
    },
    {
      label: "Lokasi kolam",
      sublabel: STORE_CONFIG.locationAddress,
      icon: MapPin,
      href: STORE_CONFIG.mapsUrl,
    },
    {
      label: "Jam operasional",
      sublabel: STORE_CONFIG.operatingHours,
      icon: Clock,
      href: "#produk",
    },
  ];

  return (
    <footer
      id="kontak"
      className="mt-4 px-4 sm:px-6 lg:px-8 bg-ink text-canvas"
    >
      <div className="max-w-6xl mx-auto pt-16 pb-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14">
            {/* Kiri: headline + CTA */}
            <div className="lg:col-span-6 space-y-6">
              <Image
                src={STORE_CONFIG.logo}
                alt={`Logo ${STORE_CONFIG.brandName}`}
                width={64}
                height={64}
                unoptimized
                className="w-14 h-14 rounded-full"
              />

              <h2 className="text-3xl sm:text-4xl font-medium leading-[1.2] max-w-md">
                Butuh lele segar hari ini? Langsung deal.
              </h2>

              <button
                type="button"
                onClick={onQuickOrder}
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-canvas px-6 py-3.5 text-sm font-medium text-ink hover:bg-white transition-colors cursor-pointer"
              >
                <span>Pesan via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Kanan: baris kontak */}
            <div className="lg:col-span-6 divide-y divide-white/10 border-b border-white/10">
              {contactRows.map((row) => {
                const Icon = row.icon;
                const content = (
                  <div className="py-4 flex items-center justify-between gap-4 group">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <Icon
                        className="w-4 h-4 text-canvas/60 shrink-0"
                        strokeWidth={1.5}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{row.label}</p>
                        <p className="text-xs text-canvas/50 truncate">
                          {row.sublabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-canvas/40 group-hover:text-canvas group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      strokeWidth={1.5}
                    />
                  </div>
                );

                if (row.onClick) {
                  return (
                    <button
                      key={row.label}
                      type="button"
                      onClick={row.onClick}
                      className="w-full text-left cursor-pointer"
                    >
                      {content}
                    </button>
                  );
                }

                return (
                  <a
                    key={row.label}
                    href={row.href}
                    target={row.href?.startsWith("http") ? "_blank" : undefined}
                    rel={
                      row.href?.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="block"
                  >
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Bawah: copyright + scroll to top */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs sm:text-sm text-canvas/50">
              © {new Date().getFullYear()} {STORE_CONFIG.brandName}.{" "}
              {STORE_CONFIG.locationAddress}.
            </p>
            {/* Kredit foto disembunyikan sementara — jangan dihapus, aktifkan lagi kalau perlu tampil.
            <p className="text-[11px] leading-relaxed text-canvas/35">
              Foto:{" "}
              {PHOTO_CREDITS.map((credit, index) => (
                <span key={credit.url}>
                  {index > 0 && " · "}
                  <a
                    href={credit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-canvas/25 underline-offset-2 hover:text-canvas/70"
                  >
                    {credit.label}
                  </a>{" "}
                  ({credit.license})
                </span>
              ))}
            </p>
            */}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="w-10 h-10 rounded-[10px] border border-white/15 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer self-start sm:self-auto"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}

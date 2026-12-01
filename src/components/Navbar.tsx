"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Instagram, MapPin, Menu, X } from "lucide-react";
import { STORE_CONFIG } from "@/data/store";

interface NavbarProps {
  onQuickOrder: () => void;
}

export default function Navbar({ onQuickOrder }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Produk", href: "#produk" },
    { label: "Cara Pesan", href: "#cara-pesan" },
    { label: "Keunggulan", href: "#keunggulan" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#kontak" },
  ];

  // Kunci scroll & tutup dengan Esc saat drawer terbuka
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-canvas/85 backdrop-blur-md border-b border-ink/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand — logo LELEQU, bisa diklik kembali ke atas */}
        <a
          href="#produk"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label={`${STORE_CONFIG.brandName} — kembali ke atas`}
        >
          <Image
            src={STORE_CONFIG.logo}
            alt={`Logo ${STORE_CONFIG.brandName}`}
            width={40}
            height={40}
            priority
            className="w-9 h-9 rounded-full transition-transform duration-300 group-hover:-rotate-6"
          />
          <span className="leading-tight">
            <span className="block font-semibold text-[15px] text-ink">
              {STORE_CONFIG.brandName}
            </span>
            <span className="block text-[11px] text-muted">
              Lele segar • Magetan
            </span>
          </span>
        </a>

        {/* Navigasi — hanya di layar sedang ke atas */}
        <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-soft hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Tombol utama */}
          <button
            type="button"
            onClick={onQuickOrder}
            className="inline-flex items-center gap-1.5 rounded-[10px] bg-ink px-4 py-2.5 text-sm font-medium text-canvas hover:bg-[#0d1119] transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Pesan WhatsApp</span>
            <span className="sm:hidden">Pesan</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </button>

          {/* Buka menu — hanya di layar kecil */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Buka menu navigasi"
            aria-expanded={open}
            className="md:hidden w-10 h-10 rounded-[10px] border border-ink/15 bg-surface flex items-center justify-center text-ink hover:bg-ink/5 transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
      </header>

      {/* ============ DRAWER MENU (layar kecil) ============ */}
      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-ink/45 backdrop-blur-[2px] md:hidden drawer-backdrop"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="fixed inset-y-0 right-0 z-50 w-[86%] max-w-sm bg-surface border-l border-ink/10 shadow-panel flex flex-col md:hidden drawer-panel"
          >
            {/* Kepala drawer */}
            <div className="h-16 px-5 flex items-center justify-between border-b border-ink/10 shrink-0">
              <div className="flex items-center gap-2.5">
                <Image
                  src={STORE_CONFIG.logo}
                  alt=""
                  width={40}
                  height={40}
                  className="w-8 h-8 rounded-full"
                />
                <span className="font-semibold text-[15px] text-ink">
                  {STORE_CONFIG.brandName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
                className="w-10 h-10 rounded-[10px] border border-ink/15 flex items-center justify-center text-ink-soft hover:bg-ink/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Daftar tautan */}
            <nav aria-label="Navigasi" className="flex-1 overflow-y-auto px-5 py-2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between gap-4 py-4 border-b border-ink/10 text-[15px] text-ink hover:text-accent transition-colors"
                >
                  {item.label}
                  <ArrowUpRight
                    className="w-4 h-4 text-muted"
                    strokeWidth={1.5}
                  />
                </a>
              ))}
            </nav>

            {/* Kontak cepat */}
            <div className="px-5 py-5 border-t border-ink/10 space-y-3 shrink-0">
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-ink px-4 py-3 text-sm font-medium text-canvas hover:bg-[#0d1119] transition-colors"
              >
                WhatsApp {STORE_CONFIG.whatsappDisplay}
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <div className="flex items-center gap-4">
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft hover:text-accent"
                >
                  <Instagram className="w-4 h-4 text-muted" strokeWidth={1.5} />
                  {STORE_CONFIG.instagramHandle}
                </a>
                <a
                  href={STORE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft hover:text-accent"
                >
                  <MapPin className="w-4 h-4 text-muted" strokeWidth={1.5} />
                  Sumberejo, Maospati
                </a>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { STORE_CONFIG } from "@/data/store";

interface NavbarProps {
  onQuickOrder: () => void;
}

export default function Navbar({ onQuickOrder }: NavbarProps) {
  const navLinks = [
    { label: "Produk", href: "#produk" },
    { label: "Cara Pesan", href: "#cara-pesan" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#kontak" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-canvas/85 backdrop-blur-md border-b border-ink/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand — logo LELEQU, bisa diklik kembali ke atas */}
        <a
          href="#produk"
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

        {/* Navigasi */}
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

        {/* Satu tombol utama */}
        <button
          type="button"
          onClick={onQuickOrder}
          className="inline-flex items-center gap-1.5 rounded-[10px] bg-ink px-4 py-2.5 text-sm font-medium text-canvas hover:bg-[#0d1119] transition-colors cursor-pointer"
        >
          <span className="hidden sm:inline">Pesan WhatsApp</span>
          <span className="sm:hidden">Pesan</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}

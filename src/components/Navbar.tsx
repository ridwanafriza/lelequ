"use client";

import { ArrowUpRight } from "lucide-react";
import { STORE_CONFIG } from "@/data/store";
import RippleMark from "@/components/RippleMark";

interface NavbarProps {
  onQuickOrder: () => void;
}

export default function Navbar({ onQuickOrder }: NavbarProps) {
  const navLinks = [
    { label: "Produk", href: "#produk" },
    { label: "Cara Pesan", href: "#cara-pesan" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-canvas/85 backdrop-blur-md border-b border-ink/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <RippleMark className="w-6 h-6 text-ink" />
          <span className="font-semibold text-[15px] text-ink">
            {STORE_CONFIG.brandName}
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
          className="inline-flex items-center gap-1.5 rounded-[10px] bg-ink px-4 py-2.5 text-sm font-medium text-canvas hover:bg-black transition-colors cursor-pointer"
        >
          <span>Pesan WhatsApp</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}

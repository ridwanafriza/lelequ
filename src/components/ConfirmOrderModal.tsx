"use client";

import { useEffect } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { OrderDraft, STORE_CONFIG } from "@/data/store";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

interface ConfirmOrderModalProps {
  order: OrderDraft | null;
  onClose: () => void;
}

export default function ConfirmOrderModal({
  order,
  onClose,
}: ConfirmOrderModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (order) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [order, onClose]);

  if (!order) return null;

  const waUrl = buildWhatsAppUrl(order);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface rounded-[20px] border border-ink/10 p-6 sm:p-7 shadow-[0_30px_80px_-40px_rgba(28,26,23,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-accent-soft text-accent flex items-center justify-center">
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup konfirmasi"
            className="w-9 h-9 rounded-[10px] hover:bg-ink/5 text-muted flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <h3 id="modal-title" className="text-lg font-medium text-ink mt-4">
          Lanjut ke WhatsApp penjual?
        </h3>
        <p className="text-sm text-ink-soft mt-1">
          Periksa kembali detail pesanan berikut sebelum membuka aplikasi
          WhatsApp.
        </p>

        {/* Ringkasan pesanan */}
        <dl className="mt-5 bg-canvas border border-ink/10 rounded-[10px] p-4 space-y-2.5 text-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-muted">Produk</dt>
            <dd className="font-medium text-ink text-right">
              {STORE_CONFIG.productName}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted">Kondisi</dt>
            <dd className="font-medium text-ink text-right">
              {order.condition}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted">Estimasi berat</dt>
            <dd className="font-medium text-ink tabular-nums">
              {order.weightKg} kg
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted">Kisaran harga</dt>
            <dd className="font-medium text-ink tabular-nums">
              {STORE_CONFIG.priceRangeLabel} {STORE_CONFIG.priceUnit}
            </dd>
          </div>
          {order.customerName?.trim() && (
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Nama</dt>
              <dd className="font-medium text-ink">
                {order.customerName.trim()}
              </dd>
            </div>
          )}
          {order.note?.trim() && (
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Catatan</dt>
              <dd className="font-medium text-ink text-right">
                {order.note.trim()}
              </dd>
            </div>
          )}
        </dl>

        <p className="text-xs text-muted mt-3 leading-relaxed">
          *Harga akhir dan ongkir/pengambilan disepakati langsung melalui chat
          WhatsApp.
        </p>

        <div className="mt-6 flex items-center gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-[10px] border border-ink/15 text-sm font-medium text-ink hover:bg-ink/5 transition-colors cursor-pointer"
          >
            Ubah dulu
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-[10px] bg-ink text-canvas text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-black transition-colors"
          >
            <span>Buka WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  );
}

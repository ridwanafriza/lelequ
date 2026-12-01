import { OrderDraft, STORE_CONFIG } from "@/data/store";

export function buildWhatsAppUrl(order: OrderDraft): string {
  const lines = [
    `Halo *${STORE_CONFIG.brandName}*, saya mau tanya stok & pesan lele segar:`,
    "",
    `• *Produk:* ${STORE_CONFIG.productName}`,
    `• *Kondisi:* ${order.condition}`,
    `• *Estimasi Berat:* ${order.weightKg} kg`,
    `• *Kisaran Harga:* ${STORE_CONFIG.priceRangeLabel} ${STORE_CONFIG.priceUnit} (menyesuaikan deal)`,
  ];

  if (order.note?.trim()) {
    lines.push(`• *Catatan:* ${order.note.trim()}`);
  }

  lines.push("", "Apakah stok hari ini tersedia?");

  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
# LELEQU — Storefront Lele Segar

Landing page pemesanan lele segar langsung ke WhatsApp. Dibangun dengan Next.js 14 (App Router) + Tailwind CSS.

## Cara Menjalankan di Lokal
1. Ekstrak folder ini.
2. Buka terminal di dalam folder `lelequ-store`.
3. Jalankan `npm install` (cukup sekali untuk mengunduh dependensi).
4. Jalankan `npm run dev` dan buka `http://localhost:3000`.

## Cara Ubah Nomor WA, Instagram, Harga & Alamat
Buka file `src/data/store.ts` lalu ubah nilai pada objek `STORE_CONFIG`. Semua perubahan akan otomatis diterapkan di seluruh halaman.

Saat ini kontak yang terpasang:
- WhatsApp: `0858 1561 7098` → `wa.me/6285815617098`
- Instagram: [@lelequ.ofc](https://www.instagram.com/lelequ.ofc)
- Lokasi: Desa Sumberejo, Kec. Maospati, Kab. Magetan, Jawa Timur

## Logo
Logo dipakai di header (bisa diklik, kembali ke atas), di footer, dan sebagai **ikon tab browser (favicon)** supaya bukan segitiga Vercel lagi.

- File logo utama: `public/images/lelequ-logo.png`
- Ikon tab: `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png` (otomatis dibaca Next.js, tidak perlu daftar di mana pun)

Kalau punya file logo baru, regenerate tiga file ikon di `src/app/` dari logo baru (atau minta saya), dan timpa `public/images/lelequ-logo.png`. Disarankan PNG transparan, persegi, minimal 512×512.

## Foto
Semua foto tersimpan di `public/images/` dan dipakai lewat `store.ts`:

| File | Dipakai untuk |
| --- | --- |
| `hero-lele.jpg` | Latar hero |
| `panen-lele.jpg` | Kartu foto di bawah panel pemesanan |
| `kolam-lele.jpg`, `pakan-lele.jpg`, `lele-bersih.jpg` | Strip foto keunggulan |

Kalau foto diganti, sesuaikan `heroImage`, `panenImage`, dan array `GALLERY` di `src/data/store.ts`.

### Kredit foto (lisensi bebas)
- [Catfish feeding frenzy](https://www.flickr.com/photos/24556804@N04/3987170370) — Tim Rodenberg, CC BY 2.0
- [Catfish Feeding Frenzy](https://www.flickr.com/photos/63669472@N00/2313877194) — eekim, CC BY 2.0
- [Catfish Pond](https://www.flickr.com/photos/41464593@N02/5089429581) — USFWS/Southeast, CC BY 2.0
- [Pedagang memotong ikan lele di Pasar Tanjung](https://commons.wikimedia.org/wiki/File:Pedagang_memotong_ikan_lele_di_Pasar_Tanjung.jpg) — Astari28, CC BY 4.0
- [Pond Catfish Seller 1](https://commons.wikimedia.org/wiki/File:Pond_Catfish_Seller_1.jpg) — ChisomAchukwu, CC BY-SA 4.0

Kredit foto juga tersimpan di `PHOTO_CREDITS` (`src/data/store.ts`). Tampilan teks kreditnya di footer sedang **dikomentari** di `src/components/Footer.tsx` (tidak dihapus) — aktifkan lagi kalau suatu saat perlu ditampilkan.

## Deploy ke Vercel
1. Upload folder ini ke repository GitHub kamu.
2. Import repository tersebut di [vercel.com](https://vercel.com) dan klik **Deploy**.

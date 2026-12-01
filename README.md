# LELEQU — Storefront Lele Segar

Landing page modern bergaya Soft Bento UI untuk pemesanan lele segar langsung ke WhatsApp.

## Cara Menjalankan di Lokal
1. Ekstrak folder ini.
2. Buka terminal di dalam folder `lelequ-store`.
3. Jalankan `npm install` (cukup sekali untuk mengunduh dependensi).
4. Jalankan `npm run dev` dan buka `http://localhost:3000`.

## Cara Ubah Nomor WA, Instagram, Harga & Alamat
Buka file `src/data/store.ts` lalu ubah nilai pada objek `STORE_CONFIG`. Semua perubahan akan otomatis diterapkan di seluruh halaman.

## Cara Ganti Foto Produk
Simpan foto lele/kolam kamu di folder `public/images/lele-hero.svg` (atau format `.jpg`/`.png`), lalu sesuaikan path `heroImage` di `src/data/store.ts`.

## Deploy ke Vercel
1. Upload folder ini ke repository GitHub kamu.
2. Import repository tersebut di [vercel.com](https://vercel.com) dan klik **Deploy**.

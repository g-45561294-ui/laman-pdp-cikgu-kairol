# Laman PdP Individu Guru | Cikgu Kairol — PWA

Pakej ini menukar fail HTML asal kepada Progressive Web App (PWA) untuk Android dan iPhone/iPad.

## Kandungan pakej
- `index.html` — halaman asal, dikekalkan bersama kandungan, reka bentuk, gambar dan audio terbenam.
- `manifest.webmanifest` — nama, ikon dan tetapan pemasangan aplikasi.
- `sw.js` — service worker untuk menyimpan halaman supaya boleh dibuka semula ketika offline.
- `icons/` — ikon Android, ikon maskable dan Apple Touch Icon.

## Cara menerbitkan (wajib HTTPS)
PWA tidak boleh dipasang terus dengan membuka fail HTML dari komputer atau menghantar fail HTML ke telefon. Muat naik **keseluruhan kandungan folder ini** ke hosting yang menyediakan HTTPS, contohnya:
- GitHub Pages
- Netlify
- Hosting sekolah / server web yang mempunyai SSL

Pastikan `index.html`, `manifest.webmanifest`, `sw.js` dan folder `icons` berada dalam folder yang sama seperti pakej ini. Jangan ubah nama atau lokasi fail tersebut tanpa mengemas kini pautan dalam manifest dan service worker.

## Cara memasang pada Android
1. Buka URL laman yang telah diterbitkan menggunakan Google Chrome.
2. Tunggu halaman selesai dimuatkan.
3. Tekan butang **📲 Pasang App** pada laman, atau menu Chrome `⋮` → `Install app`.
4. Sahkan pemasangan.

## Cara memasang pada iPhone / iPad
1. Buka URL laman menggunakan **Safari** (bukan Chrome).
2. Tekan butang **Share**.
3. Pilih `Add to Home Screen` / `Tambah ke Skrin Utama`.
4. Tekan `Add` / `Tambah`.

## Offline
Selepas laman dibuka sekurang-kurangnya sekali ketika online dan service worker selesai dipasang, halaman utama serta kandungan yang terbenam boleh dibuka semula ketika offline. Google Fonts mungkin menggunakan font gantian tanpa internet. Pautan Google Drive dan dokumen luaran masih memerlukan internet serta akses akaun yang berkenaan.

## Kemas kini versi
Apabila kandungan laman dikemas kini, naikkan nilai `CACHE_NAME` dalam `sw.js` (contohnya `v1` kepada `v2`) supaya cache lama digantikan.

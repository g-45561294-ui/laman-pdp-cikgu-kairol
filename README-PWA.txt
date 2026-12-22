# Laman PdP Individu Guru | Cikgu Kairol — PWA

## Kandungan
- `index.html` — laman asal yang telah disediakan untuk PWA.
- `manifest.webmanifest` — nama, ikon dan tetapan pemasangan.
- `service-worker.js` — cache asas supaya laman boleh dibuka semula ketika luar talian.
- `icons/` — ikon Android dan iOS.

## Penting: perlu dihoskan melalui HTTPS
PWA tidak boleh dipasang terus dengan membuka fail HTML daripada komputer (`file://`).
Muat naik **semua kandungan dalam folder ini** ke hos web yang menyokong HTTPS. Contohnya GitHub Pages, Netlify atau hosting sekolah sendiri.

## Pasang pada Android
1. Buka URL laman yang telah dihoskan menggunakan Chrome.
2. Tekan menu ⋮.
3. Pilih **Install app** atau **Add to Home screen**.
4. Sahkan pemasangan.

## Pasang pada iPhone / iPad
1. Buka URL laman menggunakan Safari.
2. Tekan butang **Share**.
3. Pilih **Add to Home Screen**.
4. Pastikan pilihan buka sebagai aplikasi (jika dipaparkan), kemudian tekan **Add**.

## Nota fungsi luar talian
Selepas laman berjaya dibuka sekurang-kurangnya sekali dengan internet, fail teras akan disimpan dalam cache. Pautan Google Drive dan fon Google masih memerlukan internet. Halaman utama dan kandungan yang telah dimasukkan ke dalam HTML boleh dibuka semula tanpa talian.

## Kemas kini
Apabila fail laman diubah, naikkan nilai `CACHE_NAME` dalam `service-worker.js` (contohnya `laman-pdp-kairol-v2`) supaya peranti memuat turun versi baharu.

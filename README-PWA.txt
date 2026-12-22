PAKEJ PWA — LAMAN PDP CIKGU KAIROL

Kandungan:
- index.html: fail asal yang dimuat naik, dikekalkan termasuk kandungan/media terbenam.
- manifest.webmanifest: maklumat pemasangan PWA.
- service-worker.js: cache fail teras untuk akses luar talian.
- icons/: ikon Android dan iOS.

Penerbitan:
1. Ekstrak ZIP.
2. Muat naik SEMUA kandungan folder ini ke root repository GitHub Pages.
3. Pastikan index.html berada di root, bukan di dalam subfolder.
4. Commit changes dan tunggu GitHub Pages selesai menerbitkan.
5. Buka URL HTTPS menggunakan Chrome Android atau Safari iPhone.

Android:
Chrome > menu ⋮ > Install app / Add to Home screen.

iPhone:
Safari > Share > Add to Home Screen > Add.

Nota:
- PWA memerlukan HTTPS.
- Buka laman sekurang-kurangnya sekali ketika online supaya fail teras dicache.
- Kandungan luar seperti pautan pihak ketiga mungkin masih memerlukan internet.
- Fail asal dikekalkan; hanya metadata PWA dan pendaftaran service worker ditambah.

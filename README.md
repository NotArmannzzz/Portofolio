# Portofolio

Website portofolio pribadi Armandhito (ARMANZZ). Satu halaman statis dengan HTML, CSS, dan JavaScript murni (tanpa framework). Font Bungee dan Archivo di-host sendiri di `assets/fonts/`.

Live: https://notarmannzzz.github.io/Portofolio/

## Isi

- Papan utama dengan daftar proyek
- Detail proyek (Sport Cars Showcase, Konco Space Customer App, Konco Space Admin Dashboard, BiCARA, NumeriX, Sportscar Showroom App, Tanur & Bara)
- Tentang saya, alat yang dipakai, dan biliar
- Form kontak

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau jalankan server sederhana:

```bash
python -m http.server 8000
```

lalu buka http://localhost:8000.

## Konfigurasi

- **Form kontak:** isi `CONTACT_EMAIL` di `script.js`. Form akan membuka aplikasi email pengunjung dengan pesan yang sudah terisi.
- **Download CV:** taruh file di `assets/cv.pdf`, lalu hapus atribut `hidden` pada tombol `#downloadCvBtn` di `index.html`.

# Portofolio

Website portofolio pribadi Armandhito (ARMANZZ). Satu halaman statis dengan HTML, CSS, JavaScript, dan Bootstrap 5.

Live: https://notarmannzzz.github.io/Portofolio/

## Isi

- About Me dan Personal Skills
- Daftar proyek (Sport Cars Showcase, Konco Space Customer App, Konco Space Admin Dashboard, BiCARA, NumeriX, Sportscar Showroom App, Tanur & Bara)
- Form kontak

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau jalankan server sederhana:

```bash
python -m http.server 8000
```

lalu buka http://localhost:8000.

## Konfigurasi

- **Form kontak:** isi `CONTACT_EMAIL` di `script.js`. Form akan membuka aplikasi email pengunjung dengan pesan yang sudah terisi.
- **Download CV:** taruh file di `assets/cv.pdf`, lalu hapus kelas `d-none` pada tombol `#downloadCvBtn` di `index.html`.

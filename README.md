# Abyan Naufal Gyan — Portfolio

## Menjalankan website
1. Extract ZIP ini.
2. Buka folder `abyan_portfolio` di VS Code.
3. Klik kanan `index.html` → **Open with Live Server**.

## Menambahkan CV
Letakkan file CV PDF di folder `assets/` dengan nama `Abyan-Naufal-Gyan-CV.pdf`. Tombol Download CV sudah mengarah ke path tersebut.

## Menambahkan foto profil
Simpan foto asli di `assets/images/profile.jpg`, lalu ganti area `<div class="portrait"> ... </div>` pada `index.html` dengan:
```html
<div class="portrait">
  <img class="profile-photo" src="assets/images/profile.jpg" alt="Portrait of Abyan Naufal Gyan">
</div>
```
Tambahkan CSS:
```css
.profile-photo { width:100%; height:100%; object-fit:cover; object-position:center; }
```

## Mengganti visual proyek
Visual proyek saat ini adalah ilustrasi konsep sementara, bukan dokumentasi asli. Saat gambar tersedia, simpan di `assets/projects/` dan ganti isi `.art` terkait dengan elemen `<img>`. Jangan lupa gunakan `object-fit: cover; width:100%; height:100%`.

## Sebelum dipublikasikan
- Pastikan CV sudah ditempatkan di folder assets.
- Ganti placeholder foto profil dengan foto asli atau pertahankan monogram.
- Ganti ilustrasi proyek dengan poster, CAD, atau hasil analisis asli.
- Periksa ulang detail proyek dan hasilnya.
- Periksa tampilan mobile dan semua tautan.

# Katalog Bio Link @dkkk_z

Halaman bio link statis (HTML, CSS, dan vanilla JavaScript) untuk mengumpulkan seluruh tautan repositori GitHub dan situs referensi yang dibahas pada seri video pendek TikTok `@dkkk_z`.

## Fitur

- **Sorotan video terbaru**: menampilkan topik video paling baru di bagian paling atas agar langsung ditemukan penonton dari TikTok.
- **Pencarian dan filter kategori**: saring tautan berdasarkan nama, deskripsi, atau kategori (`Design with AI`, `Claude Code & Workflow`, `Hemat Token & Review`, `Video & Motion`). Dukungan parameter URL (`?q=...` dan `?cat=...`) untuk tautan langsung.
- **Salin perintah install**: tombol salin sekali klik untuk repositori yang memiliki perintah CLI atau plugin.
- **Mode terang dan gelap**: pilihan tema tersimpan di `localStorage` dan mengikuti preferensi sistem secara bawaan.
- **Tanpa build step**: siap langsung di-deploy ke Vercel sebagai situs statis.

## Struktur Folder

```text
bio-link/
|- index.html        # Struktur halaman dan landmark semantik
|- styles.css        # Gaya responsif, tema terang/gelap, dan target sentuh >= 44px
|- app.js            # Logika filter, pencarian, salin perintah, dan state UI
|- vercel.json       # Konfigurasi header keamanan dan clean URLs Vercel
|- data/
|  `- links.js       # Profil dan daftar seluruh tautan video
`- assets/
   `- robot.png      # Maskot @dkkk_z
```

## Menambah Tautan Video Baru

1. Buka [data/links.js](data/links.js).
2. Ubah `featured: true` pada item sebelumnya menjadi `featured: false`.
3. Tambahkan objek baru di paling atas array `window.BIO_ITEMS`:

```js
{
  id: "nama-topik",
  featured: true,
  episode: "Hari #5 · Design with AI",
  category: "Design with AI",
  title: "header.design",
  subtitle: "header.design",
  url: "https://header.design",
  actionLabel: "Buka header.design",
  description: "Deskripsi singkat sesuai isi video."
}
```

4. Opsional: tambahkan properti `command: "..."` jika repositori memiliki perintah install yang ingin bisa langsung disalin penonton.
5. Commit dan push ke GitHub; Vercel akan otomatis memperbarui halaman.

## Deploy ke Vercel

### Lewat Dashboard Vercel
1. Buka dashboard Vercel lalu pilih **Add New Project**.
2. Import repositori `dikryalj/Robo`.
3. Pastikan pengaturan:
   - **Framework Preset**: `Other`
   - **Root Directory**: `./`
   - **Build Command**: kosongkan
   - **Output Directory**: `.`
4. Klik **Deploy**.

### Lewat Vercel CLI
```bash
npx vercel --prod
```

## Menjalankan Secara Lokal

```bash
python -m http.server 8000
```

Buka `http://localhost:8000` di browser.

# Sistem Informasi ITTS

Situs Program Studi S1 Sistem Informasi, Fakultas Ilmu Komputer, Institut Teknologi Tangerang Selatan.

[Beranda](https://prodi-si-blush.vercel.app) · [Kurikulum](https://prodi-si-blush.vercel.app/kurikulum) · [Layanan](https://prodi-si-blush.vercel.app/layanan)

## Menjalankan proyek

Gunakan Node.js 22 atau 24 dan pnpm. Aplikasi memakai Next.js App Router, React, dan TypeScript.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Hentikan server pengembangan sebelum menguji versi produksi lokal.

```sh
pnpm lint
pnpm build
pnpm start
```

Perintah `lint` menjalankan pemeriksaan tipe TypeScript. Periksa situs di [localhost](http://localhost:3000).

## Memperbarui isi situs

- `src/data/site.ts` menyimpan identitas prodi, kontak, dokumen Google Drive, profil lulusan dan capaian pembelajaran.
- `src/data/courses.json` memuat perincian 53 mata kuliah. Gunakan kode unik dan pastikan jumlah SKS serta pemetaan semester konsisten dengan dokumen prodi.
- `src/data/lecturers.ts`, `research.ts`, dan `accreditation.ts` memuat data dosen, kegiatan dan akreditasi. Pertahankan ID ketika menyunting judul atau nama agar tautan lama tetap berlaku.
- `src/data/navigation.ts` dan `src/data/search.ts` mengatur navigasi serta indeks pencarian. Data pencarian disusun saat build. Tekan **Ctrl K** atau **⌘ K** untuk membuka pencarian.
- `src/app/page.tsx` memetakan aktivitas ke contoh proyek, kode mata kuliah, dan profil lulusan. `ProjectPicker` membuka pilihan dari tautan seperti `/?proyek=data#karier`. Sesuaikan kode mata kuliah, profil, dan ID riset di sana jika sumbernya berganti.
- `src/app/layanan/page.tsx` berisi jadwal kelas, lokasi, tautan pendaftaran, dan FAQ. Cocokkan jadwal dengan [informasi ITTS](https://itts.ac.id/faq) sebelum publikasi.
- `src/components/StakeholderForm.tsx` menyiapkan draf lewat `mailto:` atau salin pesan. Draf berada di memori halaman hingga dimuat ulang. Pengguna mengirim pesan dari aplikasi emailnya. Situs tidak menyimpan tanggapan, mengirim email dari server, ataupun merekam hasil survei.
- [Panduan gambar](docs/gambar.md) mencatat sumber Instagram, dokumentasi kampus, dan palet warna. Teks dan tabel memakai Source Sans 3 dari `@fontsource-variable/source-sans-3` versi 6.0.2. Plus Jakarta Sans dipakai untuk judul dan navigasi, Newsreader untuk kutipan, dan IBM Plex Mono untuk kode. Semua font dan lisensinya tersedia di `src/app/fonts`.

## Pemeriksaan sebelum publikasi

Dengan server berjalan, jalankan `node --test tests/portal.test.mjs` di terminal lain. Pengujian memakai `http://localhost:3000` secara bawaan. Atur `BASE_URL` untuk memeriksa deployment lain. Pengujian membaca data kurikulum, halaman, tautan internal dan gambar lokal tanpa mengirim formulir.

Lanjutkan pemeriksaan di peramban.

1. Gunakan menu desktop serta menu ponsel, buka pencarian dan coba tombol Escape.
2. Periksa [silabus SI210](https://prodi-si-blush.vercel.app/kurikulum?mk=SI210), filter semester, pencarian topik, navigasi halaman, dan tombol kembali.
3. Uji tautan direktori `/dosen?q=taufik-iqbal-ramdhani#direktori` dan arsip `/riset-pkm?kategori=pkm#pkm`, lalu muat ulang dan hapus filter.
4. Periksa draf terpisah pada tiga topik layanan, validasi pesan kosong, dan penyalinan teks tanpa mengirim pesan.
5. Uji mode terang dan gelap, gambar, tautan dokumen, serta delapan halaman utama pada layar sempit dan lebar.
6. Gulir melewati bagian “Cerita dari kampus” dua kali. Setiap artikel muncul dengan animasi satu kali. Buka kurikulum dari menu, lalu ganti filter dan buka silabus. Animasi masuk halaman hanya berjalan saat berpindah halaman.
7. Ulangi dengan pengurangan gerakan diaktifkan. Konten, fokus keyboard, dan penanda pilihan tetap tersedia tanpa animasi. Pada layar sentuh, periksa geser karusel dan ketuk Filter.
8. Setelah push ke `main`, periksa status Vercel untuk SHA commit tersebut dan cek kembali domain publik.

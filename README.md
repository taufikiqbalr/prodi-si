# Portal Resmi Program Studi S1 Sistem Informasi — ITTS

Portal informasi akademik dan transparansi penjaminan mutu **Program Studi S1 Sistem Informasi (Kode Prodi 57201)**, Fakultas Ilmu Komputer, **Institut Teknologi Tangerang Selatan (ITTS)** — dirancang memenuhi standar keterbukaan informasi **LAM INFOKOM (Instrumen v2.1 — 9 Kriteria)** dan **Permendiktisaintek No. 39 Tahun 2025** menuju **Akreditasi Unggul**.

## Fitur Utama Portal

- **Beranda Institusional (`/`)**: Ringkasan identitas resmi, akreditasi LAM INFOKOM (`027/SK/LAM-INFOKOM/Ak.B/S/IV/2023`), Visi Prodi, sambutan Kaprodi, 6 Profil Lulusan (`PL-01`–`PL-06`), 4 Fase Kurikulum OBE 2024, dan sorotan Tridharma 2026.
- **Profil, VMTS, Tata Pamong & Fasilitas (`/profil`)**: Identitas resmi (`Tabel 1.1`), Visi–Misi–Tujuan–Strategi, 6 Penciri Keilmuan, Analisis SWOT, struktur tata pamong Fakultas Ilmu Komputer, dan fasilitas laboratorium BSD Serpong Utara.
- **Kurikulum OBE 2024 (Penyesuaian 2026) & Inspektor 53 RPKPS (`/kurikulum`)**: Katalog interaktif seluruh **53 mata kuliah (147 SKS)** dengan pencarian, filter semester/CPL/praktikum, modal RPKPS **16 pekan** lengkap (CPMK, bobot asesmen Bab 10, referensi APA 7th), 12 CPL, 20 Bahan Kajian, serta tautan langsung repositori Google Drive 53 RPKPS (DOCX & PDF).
- **Direktori Dosen & Kelompok Keahlian (`/dosen`)**: Profil dosen tetap Prodi SI & pimpinan FIK lengkap dengan NUPTK resmi, 4 Kelompok Keahlian, bidang kepakaran, dan mata kuliah ampu.
- **Portal Akreditasi LAM INFOKOM & SPMI (`/akreditasi`)**: Matriks transparansi 9 Kriteria LAM INFOKOM berbasis bukti (LED/LKPS), siklus penjaminan mutu **PPEPP**, data baseline seleksi mahasiswa, dan pusat unduhan dokumen publik resmi.
- **Penelitian, Publikasi & Pengabdian Masyarakat (`/riset-pkm`)**: Peta jalan riset 4 klaster dan repositori penelitian, publikasi ilmiah SINTA/internasional, hibah PkM 2026, serta kolaborasi komunitas teknologi.
- **Kemahasiswaan, MBKM, Karier & Kerja Sama (`/kemahasiswaan`)**: HMSI, kelompok studi mahasiswa, skema MBKM & Kerja Praktik (`SI250`), prospek karier & rekomendasi sertifikasi, jejaring mitra, serta 9 indikator resmi Tracer Study.
- **PMB, Layanan Akademik & Formulir Stakeholder (`/layanan`)**: Informasi Kelas Reguler & Eksekutif/Karyawan, tautan layanan akademik, formulir daring Tracer Study / Survei Kepuasan / Konsultasi PMB, FAQ, dan peta lokasi kampus BSD Kav. 9.

## Arsitektur Web Modern

Dibangun dengan **Next.js App Router + TypeScript** mengikuti praktik terbaik **Modern Web Guidance**:
- Cascade Layers (`@layer`), warna OKLCH + `light-dark()` + tema gelap/terang otomatis dengan pencegahan FOUC, `forced-colors: active`.
- CSS Subgrid & Container Queries (`@container`), tabel data responsif adaptif.
- Elemen interaktif native: `<dialog closedby="any">` dengan fallback Safari, navigasi responsif satu-pohon berbasis Popover API & CSS Anchor Positioning, akordion `<details>` dengan animasi `interpolate-size: allow-keywords`.
- Cross-document View Transitions, scroll-driven reveal animations berpelindung `prefers-reduced-motion`, validasi formulir aksesibel (`:user-invalid` + sinkronisasi `aria-invalid` & polite live region), serta `content-visibility: auto` untuk Core Web Vitals optimal.

## Pengembangan Lokal

```bash
pnpm install
pnpm dev
```

Build produksi:

```bash
pnpm run lint
pnpm run build
pnpm start
```

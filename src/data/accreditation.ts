import { DRIVE_LINKS } from './site';

export interface AccreditationCriterion {
  number: number;
  code: string;
  title: string;
  status: 'Terpublikasi Lengkap' | 'Aktif & Berkelanjutan';
  summary: string;
  keyIndicators: string[];
  publicEvidence: { label: string; href: string; external?: boolean }[];
}

export const LAM_INFOKOM_CRITERIA: AccreditationCriterion[] = [
  {
    number: 1,
    code: 'Kriteria 1',
    title: 'Visi, Misi, Tujuan, dan Strategi (VMTS)',
    status: 'Terpublikasi Lengkap',
    summary:
      'VMTS Program Studi Sistem Informasi ditetapkan selaras dengan visi ITTS dan Fakultas Ilmu Komputer, dijabarkan ke dalam 4 unsur visi, 5 misi, 5 tujuan strategis, serta analisis SWOT dan strategi pencapaian terukur.',
    keyIndicators: [
      'Kesesuaian VMTS dengan karakter keilmuan Sistem Informasi & wawasan technopreneur',
      'Sosialisasi dan keterbukaan publik VMTS pada portal resmi program studi',
      'Keterkaitan langsung antara VMTS, Profil Lulusan (PL-01..PL-06), dan Kurikulum OBE 2024',
    ],
    publicEvidence: [
      { label: 'Halaman Profil & VMTS Lengkap', href: '/profil' },
      { label: 'Buku Kurikulum SI 2024 Rev. 2026 (Bab 1)', href: DRIVE_LINKS.bukuKurikulumPdf, external: true },
    ],
  },
  {
    number: 2,
    code: 'Kriteria 2',
    title: 'Tata Pamong, Tata Kelola, dan Kerja Sama',
    status: 'Terpublikasi Lengkap',
    summary:
      'Tata pamong menganut prinsip kredibel, transparan, akuntabel, bertanggung jawab, dan adil; didukung struktur Fakultas Ilmu Komputer, Penjaminan Mutu Internal (SPMI siklus PPEPP), dan perluasan kerja sama industri serta komunitas teknologi.',
    keyIndicators: [
      'Pelaksanaan siklus SPMI PPEPP (Penetapan, Pelaksanaan, Evaluasi/AMI, Pengendalian, Peningkatan)',
      'Keterbukaan struktur pengelola prodi, fakultas, LPPM, dan PMI',
      'Implementasi kerja sama pendidikan, riset, PkM, dan acara komunitas (WordPress Campus Connect, mitra industri BSD)',
    ],
    publicEvidence: [
      { label: 'Struktur Pengelola & Tata Pamong', href: '/profil#tata-pamong' },
      { label: 'Jejaring Kerja Sama & MBKM', href: '/kemahasiswaan#kerja-sama' },
    ],
  },
  {
    number: 3,
    code: 'Kriteria 3',
    title: 'Mahasiswa',
    status: 'Terpublikasi Lengkap',
    summary:
      'Sistem penerimaan mahasiswa baru yang selektif dan inklusif (kelas Reguler 1 dan Reguler 2), peningkatan rasio daya tampung dan pendaftar, serta layanan pembimbingan akademik dan kemahasiswaan HMSI.',
    keyIndicators: [
      'Transparansi data baseline seleksi & pertumbuhan pendaftar (188 → 200 pendaftar; daya tampung 40 → 80)',
      'Layanan pembimbingan akademik, pembekalan Kerja Praktik & Skripsi, serta dukungan karier',
      'Wadah organisasi HMSI, komunitas teknologi, dan keikutsertaan kompetisi nasional',
    ],
    publicEvidence: [
      { label: 'Data Baseline Mahasiswa & Seleksi', href: '/akreditasi#baseline-mahasiswa' },
      { label: 'Kemahasiswaan, HMSI & Layanan PMB', href: '/kemahasiswaan' },
    ],
  },
  {
    number: 4,
    code: 'Kriteria 4',
    title: 'Sumber Daya Manusia (Dosen & Tenaga Kependidikan)',
    status: 'Terpublikasi Lengkap',
    summary:
      'Didukung dosen tetap berkualifikasi S2/S3 dengan NUPTK/NIDN terdaftar pada PDDikti yang terdistribusi ke dalam 4 Kelompok Keahlian Sistem Informasi serta aktif dalam penelitian, publikasi SINTA/internasional, dan PkM.',
    keyIndicators: [
      'Publikasi profil dosen tetap lengkap dengan NUPTK, bidang keahlian, dan mata kuliah ampu',
      'Distribusi 4 Kelompok Keahlian (Data/AI, Enterprise/ERP, Software/UX, IT Governance/Audit)',
      'Keterlibatan dosen sebagai narasumber, peneliti aktif, dan penggerak komunitas teknologi',
    ],
    publicEvidence: [
      { label: 'Direktori Dosen & 4 Kelompok Keahlian', href: '/dosen' },
      { label: 'Rekam Jejak Publikasi & PkM Dosen', href: '/riset-pkm' },
    ],
  },
  {
    number: 5,
    code: 'Kriteria 5',
    title: 'Keuangan, Sarana, dan Prasarana',
    status: 'Terpublikasi Lengkap',
    summary:
      'Dukungan sarana pembelajaran modern di Komplek Komersial BSD Kav. 9 Serpong Utara mencakup laboratorium komputasi & data science, laboratorium RPL & jaringan, ruang kelas hibrida, co-working space, serta infrastruktur SIAKAD & e-learning.',
    keyIndicators: [
      'Ketersediaan laboratorium terstandar untuk 24 SKS praktikum dan proyek perangkat lunak',
      'Transparansi layanan akademik digital (SIAKAD, LMS, repositori terbuka RPKPS)',
      'Alokasi pendanaan hibah penelitian internal, PkM berbasis teknologi, dan kegiatan mahasiswa',
    ],
    publicEvidence: [
      { label: 'Profil Sarana, Laboratorium & Infrastruktur', href: '/profil#fasilitas' },
      { label: 'Layanan Akademik & PMB ITTS', href: '/layanan' },
    ],
  },
  {
    number: 6,
    code: 'Kriteria 6',
    title: 'Pendidikan (Kurikulum OBE 2024 & 53 RPKPS)',
    status: 'Terpublikasi Lengkap',
    summary:
      'Kurikulum 2024 Penyesuaian 2026 berbasis OBE/IS2020/CC2020/KKNI Level 6 dengan total 147 SKS (53 mata kuliah) yang telah selaras dengan Permendiktisaintek No. 39 Tahun 2025 (maksimal 20 SKS per semester pada tahun pertama), dilengkapi publikasi 100% dokumen RPKPS 16 pekan.',
    keyIndicators: [
      'Pemenuhan penuh Permendiktisaintek No. 39/2025: Semester 1 = 19 SKS, Semester 2 = 20 SKS',
      'Pemetaan eksplisit 6 Profil Lulusan → 12 CPL → 20 Bahan Kajian → 53 MK → CPMK & Bobot Asesmen 100%',
      'Keterbukaan penuh 53 berkas RPKPS (DOCX & PDF) tervalidasi dan tersinkronisasi dengan Buku Kurikulum',
    ],
    publicEvidence: [
      { label: 'Portal Interaktif Kurikulum & 53 RPKPS', href: '/kurikulum' },
      { label: 'Repositori Google Drive 53 RPKPS (DOCX & PDF)', href: DRIVE_LINKS.rpkpsRootFolder, external: true },
      { label: 'Buku Kurikulum SI 2024 Rev. 2026 (PDF)', href: DRIVE_LINKS.bukuKurikulumPdf, external: true },
    ],
  },
  {
    number: 7,
    code: 'Kriteria 7',
    title: 'Penelitian',
    status: 'Aktif & Berkelanjutan',
    summary:
      'Pelaksanaan penelitian dosen bersama mahasiswa yang terarah pada peta jalan keilmuan Sistem Informasi (analitik akademik, Explainable AI, Decision Support Systems, enterprise architecture, dan tata kelola TI) dengan luaran jurnal terakreditasi SINTA & bereputasi serta repositori kode terbuka.',
    keyIndicators: [
      'Peta jalan (roadmap) penelitian prodi terintegrasi dengan mata kuliah & Tugas Akhir mahasiswa',
      'Publikasi ilmiah 2026 di jurnal terakreditasi SINTA (SIENNA, METIK) & open-science repository GitHub',
      'Keterlibatan mahasiswa dalam penelitian dosen dan penulisan karya ilmiah',
    ],
    publicEvidence: [
      { label: 'Peta Jalan & Repositori Penelitian 2026', href: '/riset-pkm' },
      { label: 'Repositori Kode Riset Terbuka (GitHub)', href: 'https://github.com/taufikiqbalr/catm-academic-status', external: true },
    ],
  },
  {
    number: 8,
    code: 'Kriteria 8',
    title: 'Pengabdian kepada Masyarakat (PkM)',
    status: 'Aktif & Berkelanjutan',
    summary:
      'Program PkM berbasis teknologi sistem informasi dan literasi digital untuk masyarakat umum, pelajar, komunitas kreatif, dan UMKM dengan dokumentasi proposal, laporan kemajuan, laporan akhir, serta publikasi jurnal PkM.',
    keyIndicators: [
      'Pelaksanaan hibah PkM 2026: Literasi Data & Machine Learning dengan Orange Data Mining',
      'Pelaksanaan hibah PkM 2026: Pelatihan Ilustrasi Karakter Chibi Digital dengan Ibis Paint',
      'Kolaborasi LPPM ITTS dalam webinar publik integrasi AI dan literasi teknologi terbuka',
    ],
    publicEvidence: [
      { label: 'Portofolio Pengabdian Masyarakat 2026', href: '/riset-pkm?kategori=pkm#pkm' },
    ],
  },
  {
    number: 9,
    code: 'Kriteria 9',
    title: 'Luaran dan Capaian Tridharma',
    status: 'Aktif & Berkelanjutan',
    summary:
      'Pengukuran luaran pembelajaran (CPL/CPMK), publikasi dan karya terapan mahasiswa (Proyek Perangkat Lunak, Kerja Praktik, Tugas Akhir), serta sistem pelacakan alumni (Tracer Study) dan survei kepuasan pemangku kepentingan secara daring.',
    keyIndicators: [
      '9 indikator resmi Tracer Study & umpan balik pengguna lulusan terstruktur',
      'Formulir daring Tracer Study & Survei Kepuasan Pemangku Kepentingan aktif di portal prodi',
      'Evaluasi ketercapaian ambang batas kelulusan MK (≥ 55,00% mahasiswa / ≥ 85,00% kelas)',
    ],
    publicEvidence: [
      { label: 'Kontak tracer study dan survei', href: '/layanan#survei' },
      { label: 'Indikator Tracer Study & Profil Karier', href: '/kemahasiswaan#tracer-study' },
    ],
  },
];

export const PPEPP_CYCLE = [
  {
    step: 'P',
    name: 'Penetapan',
    desc: 'Pengesahan VMTS, Buku Kurikulum OBE 2024 (Penyesuaian 2026), standar kompetensi lulusan (12 CPL), standar pembelajaran, dan template RPKPS resmi ITTS melalui SK Rektor dan Fakultas.',
  },
  {
    step: 'P',
    name: 'Pelaksanaan',
    desc: 'Operasionalisasi perkuliahan 16 pekan berbasis RPKPS, praktikum laboratorium, proyek kolaboratif, Kerja Praktik, Tugas Akhir, riset, dan PkM dengan dukungan SIAKAD dan E-Learning.',
  },
  {
    step: 'E',
    name: 'Evaluasi',
    desc: 'Pengukuran ketercapaian CPMK/CPL tiap semester, Audit Mutu Internal (AMI) bersama PMI ITTS, survei kepuasan mahasiswa, serta Tracer Study alumni dan pengguna lulusan.',
  },
  {
    step: 'P',
    name: 'Pengendalian',
    desc: 'Rapat tinjauan manajemen (RTM) pada akhir semester dan akhir tahun akademik untuk menindaklanjuti temuan AMI, capaian CPL di bawah ambang batas, serta beban belajar mahasiswa.',
  },
  {
    step: 'P',
    name: 'Peningkatan',
    desc: 'Pembaruan RPKPS, penyesuaian struktur semester (seperti Penyesuaian 2026 sesuai Permendiktisaintek No. 39/2025), penguatan mitra industri, dan akselerasi menuju Akreditasi Unggul LAM INFOKOM.',
  },
];

export const PUBLIC_DOCUMENTS = [
  {
    title: 'Buku Kurikulum S1 Sistem Informasi 2024 (Revisi Penyesuaian 2026)',
    code: 'DOK-KUR-SI-2026',
    format: 'PDF (Final Resmi)',
    description:
      'Dokumen lengkap Bab 1–Bab 12 mencakup VMTS, Evaluasi & Tracer Study, 6 Profil Lulusan, 12 CPL, 20 Bahan Kajian, Struktur 53 MK / 147 SKS, Pemetaan CPMK, Sistem Asesmen OBE, MBKM, dan Manajemen Kurikulum PPEPP.',
    href: DRIVE_LINKS.bukuKurikulumPdf,
  },
  {
    title: 'Repositori Lengkap 53 RPKPS Mata Kuliah SI (Semester 1–8)',
    code: 'DOK-RPKPS-SI-53MK',
    format: '53 DOCX + 53 PDF',
    description:
      'Seluruh Rencana Program dan Kegiatan Pembelajaran Semester (16 pekan per MK, bobot asesmen 100%, referensi APA 7th, dan pengesahan resmi ITTS) terkelompok per semester.',
    href: DRIVE_LINKS.rpkpsRootFolder,
  },
  {
    title: 'Daftar Indeks & Pemetaan 53 RPKPS Kurikulum 2024',
    code: 'DOK-IDX-RPKPS-2026',
    format: 'Markdown / Ringkasan',
    description:
      'Indeks terpadu seluruh 53 mata kuliah (`SI201`–`SI253`) lengkap dengan SKS teori/praktikum, prasyarat, pemetaan CPL–CPMK, dan tautan berkas per semester.',
    href: DRIVE_LINKS.rpkpsIndexFile,
  },
  {
    title: 'Matriks Rancangan Kurikulum & Pemetaan CPL–CPMK–Asesmen',
    code: 'DOK-XLSX-OBE-2026',
    format: 'Excel (.xlsx)',
    description:
      'Lembar kerja terstruktur pemetaan CPL, bahan kajian, mata kuliah, CPMK, dan bobot penilaian berbasis OBE untuk kebutuhan audit AMI dan borang LKPS LAM INFOKOM.',
    href: DRIVE_LINKS.templateExcelKurikulum,
  },
  {
    title: 'Folder Arsip Final Kurikulum (2024) — Fakultas Ilmu Komputer',
    code: 'ARSIP-FIK-SI-2024',
    format: 'Google Drive Folder',
    description:
      'Folder arsip terpusat dokumen kurikulum, daftar mata kuliah revisi 2026, matriks OBE, dan seluruh paket RPKPS untuk kemudahan akses asesor dan sivitas akademika.',
    href: DRIVE_LINKS.finalKurikulumFolder,
  },
];

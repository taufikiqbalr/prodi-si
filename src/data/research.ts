export interface ResearchItem {
  id: string;
  year: number;
  category: 'Penelitian & Publikasi' | 'Pengabdian Masyarakat (PkM)' | 'Event & Kolaborasi';
  title: string;
  authors: string;
  venue: string;
  cluster: string;
  summary: string;
  keywords: string[];
  link?: { label: string; href: string };
}

export const RESEARCH_ROADMAP = [
  {
    cluster: 'Klaster 1 · Analitika Data, Explainable AI & DSS',
    focus:
      'Pemodelan pembelajaran mesin tabular, Explainable Early-Warning System (SHAP/Optuna), Business Intelligence berbasis Google Looker Studio, serta kalibrasi probabilitas untuk sistem pendukung keputusan akademik dan bisnis.',
    targetOutputs: 'Publikasi Jurnal SINTA 2–3 / Scopus, Repositori Kode Terbuka, HKI Perangkat Lunak',
  },
  {
    cluster: 'Klaster 2 · Transformasi Digital, Enterprise System & ERP',
    focus:
      'Pemodelan arsitektur enterprise, integrasi proses bisnis UMKM & korporasi, sistem manajemen rantai pasok, pemasaran digital berbasis data, dan model bisnis technopreneur.',
    targetOutputs: 'Blueprint Arsitektur Enterprise, Sistem Terapan Mitra UMKM, Artikel Ilmiah',
  },
  {
    cluster: 'Klaster 3 · Rekayasa Sistem Web/Mobile & Pengalaman Pengguna',
    focus:
      'Pengembangan aplikasi web modern berstandar aksesibilitas WCAG, evaluasi usability & UX, pengujian kinerja aplikasi, serta platform pendidikan digital terbuka.',
    targetOutputs: 'Aplikasi Produksi, Laporan Pengujian Kualitas, Komunitas Developer Kampus',
  },
  {
    cluster: 'Klaster 4 · Tata Kelola TI, Audit SI & Keamanan Informasi',
    focus:
      'Evaluasi kapabilitas tata kelola TI (COBIT 2019), manajemen layanan TI (ITIL 4), audit keamanan informasi, manajemen risiko siber, serta pemanfaatan blockchain untuk integritas data.',
    targetOutputs: 'Instrumen Audit SI, Rekomendasi Tata Kelola Mitra, Publikasi Terakreditasi',
  },
];

export const RESEARCH_AND_PKM: ResearchItem[] = [
  {
    id: 'catm-sienna-2026',
    year: 2026,
    category: 'Penelitian & Publikasi',
    title:
      'Comparative Study of Tabular Foundation Models and Conventional Machine Learning for Cross-Program Academic Status Prediction',
    authors: 'Taufik Iqbal Ramdhani, S.Kom., M.Sc. (Prodi Sistem Informasi ITTS)',
    venue: 'SIENNA — Journal of Information Systems and Technology (Double-Blind Review / Vol. 8)',
    cluster: 'Analitika Data, Explainable AI & DSS',
    summary:
      'Studi komparatif komprehensif antara model fondasi tabular modern dan pembelajaran mesin konvensional pada prediksi status akademik lintas program studi dengan evaluasi kalibrasi probabilitas dan protokol eksperimen yang sepenuhnya dapat direproduksi.',
    keywords: ['Academic Analytics', 'Tabular Foundation Models', 'Probability Calibration', 'Reproducible ML'],
    link: { label: 'Repositori Kode GitHub', href: 'https://github.com/taufikiqbalr/catm-academic-status' },
  },
  {
    id: 'xews-looker-metik-2026',
    year: 2026,
    category: 'Penelitian & Publikasi',
    title:
      'Arsitektur Explainable Early-Warning Decision Support System untuk Prediksi Risiko Kinerja Akademik Mahasiswa Berbasis Model Tabular dan Google Looker Studio',
    authors: 'Taufik Iqbal Ramdhani, S.Kom., M.Sc. & Tim Peneliti FIK ITTS',
    venue: 'METIK Jurnal (SINTA 3) & Hibah Penelitian Internal ITTS 2026',
    cluster: 'Analitika Data, Explainable AI & DSS',
    summary:
      'Perancangan arsitektur sistem peringatan dini akademik yang dapat dijelaskan (Explainable AI menggunakan optimasi hiperparameter Optuna dan interpretabilitas fitur) terintegrasi langsung dengan dashboard interaktif Google Looker Studio bagi pengelola program studi.',
    keywords: ['Explainable AI', 'Early-Warning System', 'Optuna', 'Google Looker Studio'],
  },
  {
    id: 'pkm-orange-2026',
    year: 2026,
    category: 'Pengabdian Masyarakat (PkM)',
    title:
      'Penguatan Literasi Data dan Pembelajaran Mesin melalui Webinar Orange Data Mining bagi Masyarakat',
    authors: 'Taufik Iqbal Ramdhani, S.Kom., M.Sc.; Agung Budi Prasetio, S.T., M.Eng., Ph.D.; Tim Mahasiswa SI',
    venue: 'Hibah PkM Berbasis Teknologi LPPM ITTS 2026 & Publikasi Jurnal PkM',
    cluster: 'Analitika Data, Explainable AI & DSS',
    summary:
      'Pelatihan praktik analisis data dan pembelajaran mesin tanpa pemrograman (visual programming) menggunakan Orange Data Mining bagi pelajar, guru, praktisi, dan masyarakat umum untuk memperluas literasi sains data.',
    keywords: ['Orange Data Mining', 'Literasi Data', 'Machine Learning', 'PkM Berbasis Teknologi'],
  },
  {
    id: 'pkm-ibispaint-2026',
    year: 2026,
    category: 'Pengabdian Masyarakat (PkM)',
    title:
      'Pelatihan Menggambar Karakter Chibi Digital bagi Pemula melalui Demonstrasi Daring Menggunakan Ibis Paint',
    authors: 'Taufik Iqbal Ramdhani, S.Kom., M.Sc.; Nila Munana, S.E., M.Ak.; Tim Mahasiswa',
    venue: 'Hibah PkM Berbasis Teknologi LPPM ITTS 2026 & Target Publikasi SINTA 3',
    cluster: 'Rekayasa Sistem Web/Mobile & Pengalaman Pengguna',
    summary:
      'Program pemberdayaan kreativitas konten digital bagi pemula dan pelaku ekonomi kreatif melalui demonstrasi terstruktur desain karakter digital berbasis perangkat mobile menggunakan Ibis Paint.',
    keywords: ['Literasi Digital Kreatif', 'Ibis Paint', 'Ekonomi Kreatif', 'PkM Daring'],
  },
  {
    id: 'wpcc-itts-2026',
    year: 2026,
    category: 'Event & Kolaborasi',
    title: 'ITTS WordPress Campus Connect — Global WordPress Education Program',
    authors: 'Fakultas Ilmu Komputer ITTS, Program Studi Sistem Informasi & Komunitas WordPress Indonesia',
    venue: 'Kampus ITTS BSD Tangerang Selatan · Kolaborasi Industri & Komunitas (Qwords & WordPress)',
    cluster: 'Rekayasa Sistem Web/Mobile & Pengalaman Pengguna',
    summary:
      'Program edukasi ekosistem web terbuka tingkat kampus yang menghadirkan praktisi industri dan komunitas WordPress untuk membekali mahasiswa keterampilan membangun, mengelola, dan mengamankan platform web modern.',
    keywords: ['WordPress Campus Connect', 'Open Web', 'Kolaborasi Industri', 'Kemahasiswaan'],
  },
  {
    id: 'webinar-lppm-ai-2026',
    year: 2026,
    category: 'Event & Kolaborasi',
    title: 'Webinar Nasional LPPM ITTS: Optimalisasi Sistem Informasi melalui Integrasi Kecerdasan Buatan',
    authors: 'LPPM ITTS (Anas Nasrulloh, S.Kom., M.Kom.) & Narasumber Prodi SI (Taufik Iqbal Ramdhani, S.Kom., M.Sc.)',
    venue: 'LPPM Institut Teknologi Tangerang Selatan — 19 Januari 2026',
    cluster: 'Analitika Data, Explainable AI & DSS',
    summary:
      'Forum ilmiah terbuka yang membedah strategi adopsi kecerdasan buatan pada sistem informasi organisasi, mulai dari otomatisasi proses bisnis, analitik prediktif, hingga tata kelola AI yang bertanggung jawab.',
    keywords: ['Integrasi AI', 'Sistem Informasi', 'LPPM ITTS', 'Transformasi Digital'],
  },
];

export const STUDENT_ECOSYSTEM = [
  {
    name: 'Himpunan Mahasiswa Sistem Informasi (HMSI)',
    type: 'Organisasi Kemahasiswaan',
    desc: 'Wadah pengembangan kepemimpinan, kaderisasi, seminar teknologi, pengabdian sosial, dan penyalur aspirasi mahasiswa S1 Sistem Informasi ITTS.',
  },
  {
    name: 'Komunitas Data Science, AI & BI',
    type: 'Kelompok Studi Mahasiswa',
    desc: 'Forum belajar bersama analisis data Python, machine learning, visualisasi Looker Studio/Power BI, serta persiapan kompetisi nasional seperti GEMASTIK bidang Data Mining.',
  },
  {
    name: 'Komunitas Web, Open Source & WordPress Campus',
    type: 'Kelompok Studi Mahasiswa',
    desc: 'Kolaborasi pengembangan aplikasi web modern, kontribusi proyek open source, dan penyelenggaraan workshop praktis seperti ITTS WordPress Campus Connect.',
  },
  {
    name: 'Inkubator Bisnis Digital & Technopreneur',
    type: 'Kewirausahaan Mahasiswa',
    desc: 'Pendampingan validasi ide startup, pemasaran digital, dan hilirisasi proyek mata kuliah Proyek Perangkat Lunak (SI238) serta Technopreneur (SI252).',
  },
];

export const MBKM_PATHWAYS = [
  {
    program: 'Magang / Kerja Praktik Industri (SI250)',
    sks: '3–20 SKS (Konversi OBE)',
    desc: 'Penempatan mahasiswa pada perusahaan teknologi, perbankan, manufaktur, instansi pemerintah, atau startup di ekosistem BSD dan Jabodetabek dengan bimbingan dosen dan pembimbing lapangan.',
  },
  {
    program: 'Studi Independen & Sertifikasi Profesi',
    sks: 'Hingga 20 SKS',
    desc: 'Pengakuan pembelajaran pada program bootcamp terverifikasi bidang Data Analytics, Cloud Computing, Enterprise ERP, UI/UX Design, atau Cybersecurity yang dipetakan langsung ke CPL Prodi.',
  },
  {
    program: 'Proyek Kemanusiaan & Membangun Desa Digital',
    sks: 'Konversi MK Terkait',
    desc: 'Implementasi sistem informasi operasional, website profil, dan pencatatan digital bagi UMKM, sekolah, dan komunitas sosial di Tangerang Selatan dan sekitarnya.',
  },
  {
    program: 'Penelitian Terbimbing & Asistensi Akademik',
    sks: 'Konversi MK / Publikasi',
    desc: 'Keterlibatan langsung mahasiswa dalam tim riset dosen LPPM ITTS hingga menghasilkan artikel ilmiah pada jurnal terakreditasi SINTA atau prosiding bereputasi.',
  },
];

export const CERTIFICATIONS = [
  { name: 'COBIT 2019 Foundation / ISACA', track: 'Tata Kelola & Audit SI (PL-05)' },
  { name: 'ITIL 4 Foundation', track: 'Manajemen Layanan TI (PL-05)' },
  { name: 'Google Data Analytics / Power BI / Looker', track: 'Data & BI Analyst (PL-03)' },
  { name: 'AWS Cloud Practitioner / Google Cloud Digital Leader', track: 'Cloud & Infrastruktur (PL-02)' },
  { name: 'SAP / Odoo ERP Functional Fundamentals', track: 'Enterprise System & ERP (PL-04)' },
  { name: 'CAPM / Agile Scrum Fundamentals', track: 'Manajemen Proyek TI (PL-01/PL-04)' },
  { name: 'BNSP Analis Sistem / Junior Web & Mobile Developer', track: 'Rekayasa Aplikasi SI (PL-02)' },
];

export const PARTNERS = [
  { name: 'Ekosistem Industri & Teknologi BSD City', role: 'Mitra Magang, Kerja Praktik & Kunjungan Industri' },
  { name: 'Komunitas WordPress Indonesia & Global Education', role: 'Kolaborasi ITTS WordPress Campus Connect' },
  { name: 'Qwords Cloud Web Hosting Indonesia', role: 'Narasumber Praktisi & Dukungan Infrastruktur Web' },
  { name: 'Jejaring Praktisi Open Source & Keamanan Siber Nasional', role: 'Kuliah Tamu, Riset Terbuka & Literasi Digital' },
  { name: 'UMKM & Komunitas Pendidikan Tangerang Selatan', role: 'Mitra Hilirisasi Pengabdian kepada Masyarakat (PkM)' },
  { name: 'Asosiasi Pendidikan Tinggi Informatika & Komputer (APTIKOM)', role: 'Rujukan Kurikulum OBE, IS2020 & Standar Mutu' },
];

export const FAQ_ITEMS = [
  {
    q: 'Apakah Program Studi S1 Sistem Informasi ITTS sudah terakreditasi?',
    a: 'Ya. Program Studi S1 Sistem Informasi ITTS (Kode Prodi 57201) terakreditasi oleh Lembaga Akreditasi Mandiri Informatika dan Komputer (LAM INFOKOM) dengan peringkat Baik berdasarkan SK No. 027/SK/LAM-INFOKOM/Ak.B/S/IV/2023 yang berlaku 14 April 2023 hingga 14 April 2028, dan saat ini menjalankan peta jalan peningkatan mutu terstruktur menuju Akreditasi Unggul.',
  },
  {
    q: 'Apa keunggulan Kurikulum 2024 Penyesuaian 2026 di Prodi Sistem Informasi ITTS?',
    a: 'Kurikulum disusun berbasis Outcome-Based Education (OBE) mengacu pada IS2020, CC2020, KKNI Level 6, dan telah disesuaikan dengan Permendiktisaintek No. 39 Tahun 2025 (maksimal 20 SKS per semester pada tahun pertama: Semester 1 = 19 SKS, Semester 2 = 20 SKS; total 147 SKS / 53 mata kuliah). Seluruh 53 dokumen RPKPS 16 pekan tersedia terbuka di portal ini.',
  },
  {
    q: 'Apakah tersedia kelas untuk karyawan atau mahasiswa yang sudah bekerja?',
    a: 'Ya. Institut Teknologi Tangerang Selatan menyediakan pilihan Kelas Reguler dan Kelas Eksekutif/Karyawan dengan dukungan ruang kelas hibrida, SIAKAD terintegrasi, dan materi pembelajaran daring di E-Learning ITTS. Informasi jadwal dan skema biaya terbaru dapat dikonsultasikan langsung melalui portal PMB di pmb.itts.ac.id atau WhatsApp resmi 0877-7277-1775.',
  },
  {
    q: 'Apa perbedaan Program Studi Sistem Informasi dengan Informatika di Fakultas Ilmu Komputer ITTS?',
    a: 'Sistem Informasi memadukan penguasaan teknologi informasi (pemrograman web/mobile, basis data, data science, AI, cloud) dengan proses bisnis, manajemen organisasi, ERP, arsitektur enterprise, tata kelola TI (COBIT/ITIL), audit sistem informasi, dan technopreneurship — menjembatani kebutuhan bisnis organisasi dan solusi teknologi.',
  },
  {
    q: 'Bagaimana mahasiswa dan asesor dapat mengunduh Buku Kurikulum serta 53 RPKPS resmi?',
    a: 'Seluruh dokumen publik — termasuk Buku Kurikulum 2024 Revisi 2026 (PDF), repositori 53 RPKPS (DOCX & PDF per semester), serta matriks pemetaan CPL–CPMK — tersedia secara terbuka tanpa perlu login pada halaman Kurikulum (/kurikulum) dan Portal Akreditasi (/akreditasi).',
  },
];

export interface IdentityRow {
  label: string;
  value: string;
}

export interface ProfilLulusan {
  code: string;
  title: string;
  description: string;
  cplDominan: string;
  acuan: string;
  roles: string[];
}

export interface CplItem {
  code: string;
  aspek: string;
  description: string;
  referensi: string;
}

export interface BahanKajian {
  code: string;
  name: string;
  description: string;
  kategori: 'Penciri Utama' | 'Penciri Pendukung' | 'Institusional dan Nasional';
  acuan: string;
}

export const DRIVE_LINKS = {
  finalKurikulumFolder: 'https://drive.google.com/drive/folders/1N6TdfVuSEm_G9dEAAGX0Wmbm-r32Od1w',
  bukuKurikulumPdf: 'https://drive.google.com/file/d/13WwYAC52W3oSCsKGGUvOkPCbbJ97iF5S/view',
  bukuKurikulumDocx: 'https://drive.google.com/file/d/1pM_B2hCDr_vYKmX4ZQjkG6ipj_gnXRvY/view',
  templateExcelKurikulum: 'https://drive.google.com/file/d/1hVxcy8FV7_Mjse_-XDQ8V5ZkGUER0MBQ/view',
  rpkpsRootFolder: 'https://drive.google.com/drive/folders/1PttND6CYYzHyt9_uRDErOupVqu1DJCEI',
  rpkpsIndexFile: 'https://drive.google.com/file/d/1afuHsM6Jehad3TLDOKZxxmrvYAdOSGtS/view',
  semesterFolders: {
    1: {
      docx: 'https://drive.google.com/drive/folders/1y3sMZ7LiB0bclmug-P0wuORP1_bvEDdb',
      pdf: 'https://drive.google.com/drive/folders/1UU9jf8rvCJxnR0lZnbQwdDSoygOiWIGe',
    },
    2: {
      docx: 'https://drive.google.com/drive/folders/1NQIa1Ub68w5rbtt5u4JOijcR1cVhQ1_R',
      pdf: 'https://drive.google.com/drive/folders/1mCgb008VWLm9g9aBxqVT0kKGPAEpK7q0',
    },
    3: {
      docx: 'https://drive.google.com/drive/folders/12yA9C-kVXvbJphnGs-SfIIakWM4jhjus',
      pdf: 'https://drive.google.com/drive/folders/1Uor0Fv1sjAEE642Ph-rzQRCUZBRj-nYi',
    },
    4: {
      docx: 'https://drive.google.com/drive/folders/1o4RhhiLlJJ5fb1X4jZwSUPNAX7P-PRuL',
      pdf: 'https://drive.google.com/drive/folders/113CWLAnK_wxf51ZNIgtdDDwQKUNtYhh9',
    },
    5: {
      docx: 'https://drive.google.com/drive/folders/1wC-u8CZSrdQUp2h-5tXlX2iH1dsjh_je',
      pdf: 'https://drive.google.com/drive/folders/1-pcTHmD5evwgKpxiDglyltMSmOPOlEgt',
    },
    6: {
      docx: 'https://drive.google.com/drive/folders/1ykhvwlWnumjElntDiq8bu9lvXJqkb0SF',
      pdf: 'https://drive.google.com/drive/folders/1j70Ix18-XuSbASWw06pCN2yCxAmMJzo9',
    },
    7: {
      docx: 'https://drive.google.com/drive/folders/1_cfxPDuZJVfmXlTUpLfwemSiJDAoSEhX',
      pdf: 'https://drive.google.com/drive/folders/1rgUM1DbMSKOFmNZDR-mwxEWK8Rl5oAAM',
    },
    8: {
      docx: 'https://drive.google.com/drive/folders/1v9Y4vD_ztNPRsZz30qqd3poDMfIZ6NJs',
      pdf: 'https://drive.google.com/drive/folders/1uvBAD6bPX2i6i-4dsIfNL_rfwI4OszTS',
    },
  } as Record<number, { docx: string; pdf: string }>,
};

export const SITE_INFO = {
  prodiName: 'Program Studi S1 Sistem Informasi',
  shortName: 'Sistem Informasi ITTS',
  fakultas: 'Fakultas Ilmu Komputer',
  universitas: 'Institut Teknologi Tangerang Selatan',
  universitasShort: 'ITTS',
  kodePT: '042015',
  kodeProdi: '57201',
  gelar: 'Sarjana Komputer (S.Kom.)',
  akreditasiPeringkat: 'Baik (LAM INFOKOM)',
  akreditasiSK: '027/SK/LAM-INFOKOM/Ak.B/S/IV/2023',
  akreditasiBerlaku: '14 April 2023 – 14 April 2028',
  skPendirian: '798/KPT/I/2019 (9 September 2019)',
  skPembukaanProdi: '798/KPT/I/2019 (12 September 2019)',
  tahunOperasional: '2020',
  kaprodi: 'Taufik Iqbal Ramdhani, S.Kom., M.Sc.',
  kaprodiEmail: 'taufik.iqbal@itts.ac.id',
  rektor: 'Dr. Ir. Onno Widodo Purbo, M.Eng., Ph.D.',
  kepalaPMI: 'Dr. Tb. Ai Munandar, S.Kom., M.T.',
  alamat:
    'Komplek Komersial BSD Kav. 9, Jl. Raya Serpong, Lengkong Karya, Kec. Serpong Utara, Kota Tangerang Selatan, Banten 15331',
  telepon: '0877-7277-1775',
  teleponAlt: '0857-1680-6370 / 0888-0109-2677',
  email: 'info@itts.ac.id',
  pmbEmail: 'pmb@itts.ac.id',
  websiteInstitusi: 'https://itts.ac.id',
  pmbUrl: 'https://pmb.itts.ac.id',
  instagram: 'https://instagram.com/ittstangsel',
  githubProdi: 'https://github.com/taufikiqbalr/prodi-si',
  tagline: 'Pusat Teknologi Nasional Berkelas Dunia — Menuju Akreditasi Unggul LAM INFOKOM',
  visi: 'Mewujudkan lulusan dalam bidang ilmu sistem informasi yang berakhlak mulia, modern dan inovatif, serta berakademik unggul.',
};

export const IDENTITAS_RESMI: IdentityRow[] = [
  { label: 'Nama Perguruan Tinggi', value: 'Institut Teknologi Tangerang Selatan (ITTS)' },
  { label: 'Kode Perguruan Tinggi', value: '042015' },
  { label: 'Unit Pengelola Program Studi (UPPS)', value: 'Fakultas Ilmu Komputer' },
  { label: 'Nama Program Studi', value: 'Sistem Informasi' },
  { label: 'Kode Program Studi (PDDikti)', value: '57201' },
  { label: 'Jenis / Jenjang Program', value: 'Program Sarjana / Strata-1 (S1)' },
  { label: 'Gelar Lulusan', value: 'S.Kom. (Sarjana Komputer)' },
  { label: 'Nomor & Tanggal SK Pendirian PT', value: '798/KPT/I/2019 — 9 September 2019' },
  { label: 'Nomor & Tanggal SK Pembukaan PS', value: '798/KPT/I/2019 — 12 September 2019' },
  { label: 'Tahun Pertama Menerima Mahasiswa', value: '2020' },
  {
    label: 'Peringkat & SK Akreditasi',
    value: 'LAM INFOKOM — Baik (SK No. 027/SK/LAM-INFOKOM/Ak.B/S/IV/2023; 14 April 2023 – 14 April 2028)',
  },
  {
    label: 'Alamat Kampus',
    value:
      'Komplek Komersial BSD Kav. 9, Jl. Raya Serpong, Lengkong Karya, Kec. Serpong Utara, Kota Tangerang Selatan, Banten 15331',
  },
  { label: 'Kontak Resmi & Portal Institusi', value: '0877-7277-1775 · info@itts.ac.id · https://itts.ac.id' },
];

export const UNSUR_VISI = [
  {
    unsur: 'Berakhlak Mulia',
    makna:
      'Pembentukan integritas, etika profesi, tanggung jawab sosial, dan kepatuhan terhadap nilai akademik serta University Value PRIMA.',
  },
  {
    unsur: 'Modern',
    makna:
      'Pemanfaatan teknologi mutakhir dalam pengembangan sistem informasi, analitik data, cloud, layanan digital, dan transformasi organisasi.',
  },
  {
    unsur: 'Inovatif',
    makna:
      'Kemampuan menciptakan solusi kreatif berbasis sistem informasi dan technopreneurship untuk menjawab permasalahan industri dan masyarakat.',
  },
  {
    unsur: 'Akademik Unggul',
    makna:
      'Penguatan kompetensi ilmiah, analitis, metodologis, dan profesional melalui kurikulum berbasis capaian (Outcome-Based Education / OBE).',
  },
];

export const MISI_PRODI = [
  {
    no: '01',
    misi: 'Menyelenggarakan pendidikan dalam bidang ilmu sistem informasi yang berkualitas dengan wawasan technopreneur.',
    implikasi:
      'Kurikulum 2024 (Penyesuaian 2026) dirancang berbasis OBE untuk membangun kompetensi sistem informasi, bisnis digital, data, manajemen proyek, dan kewirausahaan teknologi.',
  },
  {
    no: '02',
    misi: 'Mengembangkan iklim penelitian di bidang ilmu sistem informasi yang berorientasi hilir untuk kemanfaatan masyarakat secara luas.',
    implikasi:
      'Mahasiswa dibekali Metodologi Penelitian, analitik data, proyek perangkat lunak, dan Tugas Akhir yang diarahkan pada pemecahan masalah nyata serta publikasi ilmiah.',
  },
  {
    no: '03',
    misi: 'Mengembangkan kegiatan pengabdian kepada masyarakat melalui penerapan ilmu pengetahuan dan teknologi dan sistem informasi untuk kesejahteraan masyarakat.',
    implikasi:
      'Pembelajaran dan proyek PkM diarahkan menghasilkan solusi digital serta literasi teknologi bagi UMKM, komunitas pendidikan, organisasi sosial, dan instansi mitra.',
  },
  {
    no: '04',
    misi: 'Meningkatkan implementasi kerja sama dengan institusi di dalam dan luar negeri di bidang ilmu sistem informasi dan/atau bidang ilmu lainnya.',
    implikasi:
      'Kurikulum memfasilitasi Kerja Praktik, pembelajaran di luar program studi (MBKM), proyek kolaboratif industri, serta pelibatan praktisi tamu dalam penguatan kompetensi.',
  },
  {
    no: '05',
    misi: 'Mengembangkan tata pamong dan tata kelola program studi sistem informasi yang kredibel, transparan, akuntabel, bertanggung jawab, dan profesional.',
    implikasi:
      'Pelaksanaan kurikulum didukung monitoring dan evaluasi pembelajaran (PPEPP), review RPKPS setiap semester, pengukuran ketercapaian CPL, dan keterbukaan informasi publik.',
  },
];

export const TUJUAN_PRODI = [
  'Menghasilkan lulusan yang memiliki pengetahuan dan keterampilan dalam bidang sistem informasi yang berkualitas, serta memahami peranannya sebagai technopreneur dalam mengembangkan dan mengimplementasikan sistem informasi.',
  'Menciptakan iklim penelitian yang kuat di bidang sistem informasi dengan memfokuskan pada penelitian yang bermanfaat bagi masyarakat, serta menghasilkan publikasi ilmiah yang terakreditasi secara nasional maupun internasional.',
  'Mengabdikan ilmu pengetahuan sistem informasi untuk kemaslahatan masyarakat melalui kegiatan pengabdian kepada masyarakat yang berkaitan dengan penerapan sistem informasi.',
  'Meningkatkan kerja sama dengan institusi di dalam maupun luar negeri di bidang sistem informasi, serta memperluas jaringan kerja sama dengan berbagai instansi dan industri.',
  'Mengembangkan tata pamong dan tata kelola Program Studi Sistem Informasi yang berkualitas, transparan, akuntabel, bertanggung jawab, dan profesional, serta mampu memberikan pelayanan terbaik kepada mahasiswa dan pemangku kepentingan lainnya.',
];

export const PENCIRI_KEILMUAN = [
  {
    title: 'Integrasi Bisnis & Teknologi',
    desc: 'Menghubungkan strategi organisasi, proses bisnis, data, dan solusi teknologi secara sosio-teknis.',
    courses: 'Konsep SI, Transformasi Digital, Manajemen Proses Bisnis, SIM',
  },
  {
    title: 'Analisis, Perancangan & Rekayasa Sistem',
    desc: 'Analisis kebutuhan, pemodelan sistem, pengembangan aplikasi web/mobile, hingga pengujian mutu terukur.',
    courses: 'APSI, Pemrograman Web, Mobile, Pengujian PL, Proyek PL',
  },
  {
    title: 'Data Science, Analitik & Kecerdasan Bisnis',
    desc: 'Pengelolaan basis data, analitik statistik, machine learning, big data, dan visualisasi pendukung keputusan.',
    courses: 'Basis Data, Analitik & Visualisasi, Data Science, ML, Big Data, SPK',
  },
  {
    title: 'Tata Kelola, Audit & Keamanan TI',
    desc: 'Pengendalian risiko, keamanan jaringan, audit sistem informasi, dan manajemen layanan TI berbasis COBIT & ITIL.',
    courses: 'Tata Kelola TI, Audit SI, ITSM, Keamanan Informasi & Jaringan',
  },
  {
    title: 'Enterprise System & Bisnis Digital',
    desc: 'Integrasi proses lintas fungsi, arsitektur enterprise, ERP, rantai pasok, pemasaran digital, dan technopreneurship.',
    courses: 'Fundamental ERP, Arsitektur Enterprise, SCM, Pemasaran Digital, Technopreneur',
  },
  {
    title: 'Profesionalisme, Etika & Kepemimpinan',
    desc: 'Komunikasi profesional, etika profesi, kepemimpinan tim proyek TI, kolaborasi lintas disiplin, dan kesiapan industri.',
    courses: 'Kepemimpinan & Manajemen Organisasi, Komunikasi, Etika Profesi, Kerja Praktik',
  },
];

export const PROFIL_LULUSAN: ProfilLulusan[] = [
  {
    code: 'PL-01',
    title: 'Analis Sistem Informasi / Business Analyst',
    description:
      'Mampu menganalisis kebutuhan organisasi, memodelkan proses bisnis, merumuskan spesifikasi kebutuhan pengguna, serta menyusun rancangan solusi sistem informasi yang selaras dengan tujuan strategis organisasi.',
    cplDominan: 'CPL-02, CPL-03, CPL-07',
    acuan: 'IS2020, KKNI Level 6',
    roles: ['System Analyst', 'Business Analyst', 'Requirements Engineer'],
  },
  {
    code: 'PL-02',
    title: 'Pengembang Sistem Informasi / Software Quality Analyst',
    description:
      'Mampu membangun, mengintegrasikan, menguji kinerja, dan mengevaluasi aplikasi sistem informasi berbasis web, mobile, basis data, komputasi awan, serta teknologi pendukung secara terukur.',
    cplDominan: 'CPL-04, CPL-08, CPL-11',
    acuan: 'IS2020, CC2020',
    roles: ['Full-Stack Developer', 'Mobile Developer', 'QA & Performance Engineer'],
  },
  {
    code: 'PL-03',
    title: 'Data Analyst / Business Intelligence Analyst',
    description:
      'Mampu mengelola data, melakukan analisis statistik dan komputasional, membangun visualisasi interaktif, menafsirkan pola data, serta menyajikan insight bagi pengambilan keputusan berbasis data.',
    cplDominan: 'CPL-05, CPL-09',
    acuan: 'IS2020, Data Industry Standards',
    roles: ['Data Analyst', 'BI Developer', 'Junior Data Scientist'],
  },
  {
    code: 'PL-04',
    title: 'Enterprise System Analyst / ERP Consultant',
    description:
      'Mampu menganalisis proses bisnis lintas fungsi, merancang arsitektur enterprise, menguasai konsep ERP, rantai pasok, dan transformasi digital untuk meningkatkan daya saing organisasi.',
    cplDominan: 'CPL-06, CPL-10',
    acuan: 'IS2020, TOGAF & ERP Best Practices',
    roles: ['Enterprise Architect', 'ERP Functional Consultant', 'Business Process Analyst'],
  },
  {
    code: 'PL-05',
    title: 'IT Governance, ITSM & IS Auditor',
    description:
      'Mampu menerapkan prinsip tata kelola TI, audit sistem informasi, manajemen risiko, keamanan informasi, manajemen layanan TI, dan kepatuhan regulasi dalam pemanfaatan sistem informasi organisasi.',
    cplDominan: 'CPL-01, CPL-06, CPL-11',
    acuan: 'COBIT, ITIL, ISACA BoK',
    roles: ['IT Auditor Junior', 'IT Governance Officer', 'IT Service Manager'],
  },
  {
    code: 'PL-06',
    title: 'Digital Business Analyst / Technopreneur',
    description:
      'Mampu merancang dan mengembangkan model, produk, atau layanan digital berbasis sistem informasi dengan mempertimbangkan nilai bisnis, pemasaran digital, etika, keberlanjutan, dan dampak sosial.',
    cplDominan: 'CPL-02, CPL-10, CPL-12',
    acuan: 'IS2020, University Value PRIMA',
    roles: ['Technopreneur', 'Product Manager', 'Digital Marketing Strategist'],
  },
];

export const CPL_LIST: CplItem[] = [
  {
    code: 'CPL-01',
    aspek: 'Sikap',
    description:
      'Bertakwa kepada Tuhan Yang Maha Esa, menjunjung nilai Pancasila, taat hukum, disiplin, beretika akademik, dan bertanggung jawab dalam kehidupan bermasyarakat, berbangsa, dan bernegara.',
    referensi: 'SN-Dikti',
  },
  {
    code: 'CPL-02',
    aspek: 'Sikap & Keterampilan Umum',
    description:
      'Menunjukkan profesionalisme, integritas, kemampuan komunikasi, kerja sama tim multidisiplin, kepemimpinan, kemandirian, kewirausahaan, dan pembelajaran sepanjang hayat dalam bidang sistem informasi.',
    referensi: 'SN-Dikti, University Value PRIMA',
  },
  {
    code: 'CPL-03',
    aspek: 'Pengetahuan',
    description:
      'Menguasai konsep sistem informasi, organisasi, manusia, proses bisnis, data, teknologi, dan transformasi digital untuk menciptakan nilai strategis bagi organisasi.',
    referensi: 'IS2020, KKNI Level 6',
  },
  {
    code: 'CPL-04',
    aspek: 'Pengetahuan',
    description:
      'Menguasai prinsip komputasi, pemrograman, basis data, jaringan komputer, sistem operasi, keamanan informasi, komputasi awan, blockchain, dan teknologi pendukung sistem informasi.',
    referensi: 'CC2020, IS2020',
  },
  {
    code: 'CPL-05',
    aspek: 'Pengetahuan',
    description:
      'Menguasai konsep statistik, analitik data, visualisasi data, penambangan data, big data, machine learning, dan sistem penunjang keputusan untuk mendukung pengambilan keputusan berbasis data.',
    referensi: 'IS2020, Kebutuhan Industri Data',
  },
  {
    code: 'CPL-06',
    aspek: 'Pengetahuan',
    description:
      'Menguasai konsep tata kelola TI, audit sistem informasi, manajemen layanan TI, manajemen proyek TI, ERP, arsitektur enterprise, rantai pasok, risiko, dan kepatuhan organisasi.',
    referensi: 'IS2020, COBIT, ITIL, ISACA',
  },
  {
    code: 'CPL-07',
    aspek: 'Keterampilan Khusus',
    description:
      'Mampu menganalisis kebutuhan bisnis dan pengguna, memodelkan proses bisnis, merumuskan kebutuhan sistem, serta merancang solusi sistem informasi yang selaras dengan tujuan organisasi.',
    referensi: 'IS2020, KKNI Level 6',
  },
  {
    code: 'CPL-08',
    aspek: 'Keterampilan Khusus',
    description:
      'Mampu membangun, mengintegrasikan, menguji, mengevaluasi, dan mendokumentasikan aplikasi sistem informasi berbasis web, mobile, basis data, dan teknologi komputasi modern.',
    referensi: 'CC2020, IS2020',
  },
  {
    code: 'CPL-09',
    aspek: 'Keterampilan Khusus',
    description:
      'Mampu mengelola, menganalisis, memvisualisasikan, dan menafsirkan data menggunakan pendekatan statistik, data science, business intelligence, dan teknologi big data.',
    referensi: 'IS2020, Kebutuhan Industri Data',
  },
  {
    code: 'CPL-10',
    aspek: 'Keterampilan Khusus',
    description:
      'Mampu merancang dan mengevaluasi solusi enterprise system, ERP, arsitektur enterprise, rantai pasok, dan transformasi digital untuk meningkatkan kinerja organisasi.',
    referensi: 'IS2020, Kebutuhan Industri SI',
  },
  {
    code: 'CPL-11',
    aspek: 'Keterampilan Khusus',
    description:
      'Mampu menerapkan tata kelola TI, audit sistem informasi, manajemen layanan TI, manajemen risiko, keamanan informasi, dan pengendalian sistem informasi secara bertanggung jawab.',
    referensi: 'COBIT, ITIL, ISACA, SN-Dikti',
  },
  {
    code: 'CPL-12',
    aspek: 'Keterampilan Umum & Khusus',
    description:
      'Mampu melakukan penelitian terapan, menyusun karya ilmiah, mengomunikasikan hasil secara profesional, dan mengembangkan inovasi atau usaha digital berbasis sistem informasi.',
    referensi: 'SN-Dikti, IS2020, University Value PRIMA',
  },
];

export const FASE_KURIKULUM = [
  {
    fase: 'Fase Fondasi',
    semester: 'Semester 1–2',
    sks: '39 SKS (19 + 20 SKS)',
    fokus:
      'Konsep Sistem Informasi, pemrograman dasar & PBO, matematika diskrit, proses bisnis, akuntansi keuangan, basis data, sistem operasi, web, analitik dasar, serta kepemimpinan & manajemen organisasi.',
    cpl: 'CPL-02, CPL-03, CPL-04, CPL-05, CPL-06, CPL-07, CPL-08, CPL-09, CPL-10',
    compliance: 'Patuh Permendiktisaintek No. 39/2025 (≤ 20 SKS/semester pada tahun pertama)',
  },
  {
    fase: 'Fase Kompetensi Inti SI',
    semester: 'Semester 3–4',
    sks: '40 SKS (20 + 20 SKS)',
    fokus:
      'IMK, jaringan komputer, kecerdasan buatan, tata kelola TI, data science, fundamental ERP, keamanan informasi, pengujian PL, mobile, machine learning, time series, SIM, dan SPK.',
    cpl: 'CPL-04, CPL-05, CPL-06, CPL-07, CPL-08, CPL-09, CPL-10, CPL-11',
    compliance: 'Penguatan kompetensi inti & praktikum terintegrasi',
  },
  {
    fase: 'Fase Integrasi & Lanjutan',
    semester: 'Semester 5–6',
    sks: '42 SKS (20 + 22 SKS)',
    fokus:
      'Manajemen proyek TI, blockchain, data mining, pengujian kinerja, arsitektur enterprise, cloud computing, pemasaran digital, metodologi penelitian, proyek PL, big data, audit SI, SCM, dan ITSM.',
    cpl: 'CPL-05, CPL-06, CPL-08, CPL-09, CPL-10, CPL-11, CPL-12',
    compliance: 'Kesiapan proyek kolaboratif & rekognisi MBKM',
  },
  {
    fase: 'Fase Profesional & Capstone',
    semester: 'Semester 7–8',
    sks: '26 SKS (20 + 6 SKS)',
    fokus:
      'Penguatan karakter kebangsaan & etika profesi, bahasa akademik, Kerja Praktik industri, technopreneurship, dan Tugas Akhir / Skripsi sebagai integrasi capaian pembelajaran.',
    cpl: 'CPL-01, CPL-02, CPL-07, CPL-08, CPL-09, CPL-10, CPL-11, CPL-12',
    compliance: 'Asesmen autentik berbasis luaran industri & karya ilmiah',
  },
];

export const BAHAN_KAJIAN: BahanKajian[] = [
  { code: 'BK01', name: 'Konsep Sistem Informasi & Transformasi Digital', description: 'Sistem informasi sebagai integrasi manusia, organisasi, proses, data, dan teknologi.', kategori: 'Penciri Utama', acuan: 'IS2020, KKNI Level 6' },
  { code: 'BK02', name: 'Matematika, Logika, Statistika & Metode Kuantitatif', description: 'Matematika diskrit, probabilitas, statistika inferensial, dan penalaran berbasis bukti.', kategori: 'Penciri Utama', acuan: 'SN-Dikti, CC2020' },
  { code: 'BK03', name: 'Algoritma, Pemrograman & Struktur Aplikasi', description: 'Algoritma, pemrograman berorientasi objek, serta fondasi rekayasa aplikasi SI.', kategori: 'Penciri Utama', acuan: 'CC2020, IS2020' },
  { code: 'BK04', name: 'Basis Data & Manajemen Data', description: 'Pemodelan data relasional, normalisasi, SQL, integritas, dan keamanan data.', kategori: 'Penciri Utama', acuan: 'IS2020, CC2020' },
  { code: 'BK05', name: 'Analitik Data, Business Intelligence & Data Science', description: 'Visualisasi data, data mining, machine learning, big data, time series, dan multivariat.', kategori: 'Penciri Utama', acuan: 'IS2020' },
  { code: 'BK06', name: 'Proses Bisnis, Manajemen Organisasi & Akuntansi', description: 'BPM, akuntansi keuangan, perilaku organisasi, dan kepemimpinan tim TI.', kategori: 'Penciri Utama', acuan: 'IS2020' },
  { code: 'BK07', name: 'Analisis Kebutuhan & Perancangan Sistem Informasi', description: 'Elisitasi kebutuhan, pemodelan UML/BPMN, arsitektur sistem, dan spesifikasi solusi.', kategori: 'Penciri Utama', acuan: 'IS2020' },
  { code: 'BK08', name: 'Rekayasa Perangkat Lunak, Integrasi & Pengujian', description: 'SDLC, QA, pengujian perangkat lunak, pengujian kinerja, dan proyek kolaboratif.', kategori: 'Penciri Utama', acuan: 'CC2020, IS2020' },
  { code: 'BK09', name: 'Interaksi Manusia–Komputer & Pengalaman Pengguna', description: 'Usability, user research, desain antarmuka inklusif, dan evaluasi UX.', kategori: 'Penciri Utama', acuan: 'IS2020, CC2020' },
  { code: 'BK10', name: 'Infrastruktur TI, Sistem Operasi, Jaringan & Cloud', description: 'Sistem operasi, jaringan komputer, komputasi awan, dan arsitektur layanan modern.', kategori: 'Penciri Utama', acuan: 'CC2020, IS2020' },
  { code: 'BK11', name: 'Keamanan Informasi, Risiko, Privasi & Kontrol', description: 'CIA triad, kontrol akses, keamanan jaringan, privasi data, dan mitigasi ancaman.', kategori: 'Penciri Utama', acuan: 'COBIT, ISACA' },
  { code: 'BK12', name: 'Tata Kelola TI, Audit Sistem Informasi & Kepatuhan', description: 'IT governance, audit SI, kontrol internal, kepatuhan, dan evaluasi kinerja TI.', kategori: 'Penciri Utama', acuan: 'COBIT, ITIL, ISACA' },
  { code: 'BK13', name: 'Enterprise Architecture, ERP & Integrasi Proses', description: 'TOGAF, sistem ERP lintas fungsi, dan keselarasan strategi bisnis–TI.', kategori: 'Penciri Utama', acuan: 'IS2020' },
  { code: 'BK14', name: 'Manajemen Proyek TI & Manajemen Layanan TI', description: 'PMBOK, ruang lingkup/jadwal/biaya/risiko proyek TI, serta manajemen layanan ITIL.', kategori: 'Penciri Utama', acuan: 'PMBOK, ITIL' },
  { code: 'BK15', name: 'Sistem Penunjang Keputusan & Kecerdasan Buatan', description: 'AI, pemodelan keputusan multikriteria, dan sistem rekomendasi manajerial.', kategori: 'Penciri Utama', acuan: 'CC2020, IS2020' },
  { code: 'BK16', name: 'Blockchain & Teknologi Digital Baru', description: 'Teknologi ledger terdistribusi, smart contract, dan implikasi transformasi digital.', kategori: 'Penciri Pendukung', acuan: 'CC2020' },
  { code: 'BK17', name: 'E-Business, Pemasaran Digital, SCM & Technopreneurship', description: 'Model bisnis digital, rantai pasok terintegrasi, analitik pemasaran, dan startup digital.', kategori: 'Penciri Utama', acuan: 'IS2020' },
  { code: 'BK18', name: 'Komunikasi Profesional, Bahasa, Etika & Kepemimpinan', description: 'Komunikasi bisnis, Bahasa Inggris/Indonesia akademik, etika profesi, dan nilai PRIMA.', kategori: 'Penciri Pendukung', acuan: 'SN-Dikti, PRIMA' },
  { code: 'BK19', name: 'Metodologi Penelitian, Kerja Praktik & Tugas Akhir', description: 'Riset terapan, magang industri, karya ilmiah, dan tugas akhir integratif.', kategori: 'Penciri Pendukung', acuan: 'SN-Dikti, KKNI 6' },
  { code: 'BK20', name: 'Pancasila, Kewarganegaraan, Agama & Anti Korupsi', description: 'Pembentukan karakter kebangsaan, integritas, etika hukum, dan antikorupsi.', kategori: 'Institusional dan Nasional', acuan: 'SN-Dikti' },
];

export const BASELINE_MAHASISWA = [
  {
    tahun: 'TS-1 (Baseline Awal)',
    dayaTampung: 40,
    pendaftar: 188,
    lulusSeleksi: 40,
    mabaReguler: 23,
    mabaTransfer: 0,
    aktifReguler: 23,
    aktifTransfer: 0,
  },
  {
    tahun: 'TS (Pertumbuhan)',
    dayaTampung: 80,
    pendaftar: 200,
    lulusSeleksi: 61,
    mabaReguler: 61,
    mabaTransfer: 1,
    aktifReguler: 61,
    aktifTransfer: 1,
  },
  {
    tahun: 'Total Kumulatif Baseline',
    dayaTampung: 120,
    pendaftar: 388,
    lulusSeleksi: 101,
    mabaReguler: 84,
    mabaTransfer: 1,
    aktifReguler: 84,
    aktifTransfer: 1,
  },
];

export const SWOT_ANALISIS = [
  {
    quadrant: 'Strengths (Kekuatan)',
    tag: 'Internal Positif',
    points: [
      'Visi dan misi prodi terarah jelas pada ilmu Sistem Informasi, technopreneurship, dan kemanfaatan masyarakat.',
      'Berada di Fakultas Ilmu Komputer bersama Prodi Informatika dan Teknologi Informasi sehingga mendukung kolaborasi lintas rumpun.',
      'Kurikulum 2024 Penyesuaian 2026 lengkap 53 MK / 147 SKS dengan 100% RPKPS terpublikasi dan patuh Permendiktisaintek No. 39/2025.',
      'Didukung SIAKAD, e-learning, laboratorium komputer, serta review RPS/CPL berkala tiap semester.',
    ],
  },
  {
    quadrant: 'Weaknesses (Area Peningkatan)',
    tag: 'Fokus Perbaikan',
    points: [
      'Penguatan bank data tracer study lulusan dan survei pengguna lulusan seiring bertambahnya kohort wisudawan.',
      'Standardisasi portofolio OBE dan pengukuran ketercapaian CPL berbasis rubrik secara konsisten lintas mata kuliah.',
      'Perluasan integrasi sertifikasi profesi dan micro-credential (COBIT, ITIL, Cloud, Data Analytics, ERP) ke pengalaman belajar.',
    ],
  },
  {
    quadrant: 'Opportunities (Peluang)',
    tag: 'Eksternal Positif',
    points: [
      'Pertumbuhan tinggi permintaan talenta System Analyst, Data/BI Analyst, ERP Consultant, dan IT Auditor di kawasan BSD/Jabodetabek.',
      'Lokasi strategis di ekosistem teknologi BSD City Tangerang Selatan memudahkan kolaborasi industri, magang, dan praktisi mengajar.',
      'Skema MBKM, studi independen, dan hibah riset/PkM nasional mempercepat pencapaian indikator Akreditasi Unggul LAM INFOKOM.',
    ],
  },
  {
    quadrant: 'Threats (Tantangan)',
    tag: 'Mitigasi Risiko',
    points: [
      'Kompetisi ketat antar program studi Sistem Informasi sehingga menuntut diferensiasi berbasis proyek nyata & portofolio publik.',
      'Percepatan inovasi AI, cloud, dan keamanan siber yang memerlukan pembaruan bahan kajian dan RPKPS secara adaptif setiap tahun.',
      'Kompleksitas kepatuhan data dan privasi yang menuntut penekanan kuat pada tata kelola TI dan etika profesi.',
    ],
  },
];

export const TRACER_INDICATORS = [
  { no: '01', indikator: 'Status Lulusan', uraian: 'Bekerja penuh waktu, wirausaha/technopreneur, studi lanjut, freelance profesional, atau kombinasi.' },
  { no: '02', indikator: 'Masa Tunggu Lulusan', uraian: 'Rentang waktu sejak yudisium hingga memperoleh pekerjaan atau usaha pertama yang relevan (target < 6 bulan).' },
  { no: '03', indikator: 'Kesesuaian Bidang Kerja', uraian: 'Tingkat keselarasan pekerjaan dengan rumpun Sistem Informasi, analitik data, ERP, tata kelola TI, dan pengembangan sistem.' },
  { no: '04', indikator: 'Posisi & Jenis Pekerjaan', uraian: 'Business/System Analyst, Data/BI Analyst, ERP Consultant, IT Auditor Junior, PMO, Full-Stack Engineer, Digital Strategist.' },
  { no: '05', indikator: 'Kompetensi yang Digunakan', uraian: 'Penguasaan kompetensi teknis, pemodelan bisnis, komunikasi, kepemimpinan, etika, dan pembelajaran sepanjang hayat.' },
  { no: '06', indikator: 'Analisis Kesenjangan Kompetensi', uraian: 'Identifikasi kompetensi yang perlu diperkuat berdasarkan umpan balik alumni dan industri pengguna lulusan.' },
  { no: '07', indikator: 'Sertifikasi & Portofolio', uraian: 'Rekam jejak sertifikasi profesi, publikasi ilmiah, HKI, aplikasi produksi, dashboard analitik, dan pengalaman magang.' },
  { no: '08', indikator: 'Kepuasan Pengguna Lulusan', uraian: 'Penilaian atasan/mitra industri terhadap etika, komunikasi, kerja tim, problem solving, adaptasi teknologi, dan kinerja.' },
  { no: '09', indikator: 'Umpan Balik Kurikulum', uraian: 'Rekomendasi konkret alumni dan pengguna lulusan sebagai bahan rapat evaluasi kurikulum dan pembaruan RPKPS tahunan.' },
];

export const CAMPUS_FACILITIES = [
  {
    name: 'Laboratorium Komputasi, Data Science & AI',
    category: 'Laboratorium Akademik',
    description:
      'Fasilitas praktikum Basis Data, Pemrograman Data Science, Pembelajaran Mesin, Big Data, dan Analitik Visualisasi Data dilengkapi workstation modern serta lingkungan Python, R, SQL, dan BI tools.',
    capacity: '40 Workstation Terintegrasi',
  },
  {
    name: 'Laboratorium Rekayasa Perangkat Lunak & Jaringan',
    category: 'Laboratorium Praktikum',
    description:
      'Mendukung praktikum Pemrograman Web, Aplikasi Mobile, Pengujian Perangkat Lunak, Pengujian Kinerja, Jaringan Komputer, Keamanan Informasi, serta simulasi infrastruktur Cloud.',
    capacity: '40 Workstation + Rak Jaringan',
  },
  {
    name: 'Ruang Kelas Pintar (Reguler & Eksekutif)',
    category: 'Ruang Pembelajaran',
    description:
      'Ruang perkuliahan interaktif untuk kelas reguler dan kelas karyawan/eksekutif dengan dukungan presentasi multimedia, Wi-Fi berkecepatan tinggi, dan integrasi pembelajaran hibrida.',
    capacity: 'Multi-Ruang Ber-AC & Hibrida',
  },
  {
    name: 'Co-Working Space & Inkubator Technopreneur',
    category: 'Kolaborasi & Inovasi',
    description:
      'Area diskusi terbuka bagi mahasiswa untuk mengerjakan Proyek Perangkat Lunak (Capstone), riset tugas akhir, kegiatan HMSI, serta inkubasi startup digital berbasis sistem informasi.',
    capacity: 'Area Kolaborasi Terbuka BSD',
  },
  {
    name: 'Ekosistem Digital SIAKAD, E-Learning & Repositori',
    category: 'Infrastruktur Digital',
    description:
      'Sistem Informasi Akademik terpadu (KRS, KHS, presensi, evaluasi OBE), LMS e-learning, serta repositori terbuka Buku Kurikulum 2024 dan 53 RPKPS yang dapat diakses publik.',
    capacity: 'Akses 24/7 Berbasis Web',
  },
];

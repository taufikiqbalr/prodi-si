export interface Lecturer {
  id: string;
  name: string;
  role: string;
  nuptk: string;
  nidn?: string;
  homebase: 'Sistem Informasi' | 'Pimpinan & Lintas Prodi FIK';
  expertiseGroup:
    | 'Data Science, AI & Decision Support'
    | 'Enterprise Architecture, ERP & Bisnis Digital'
    | 'Software Engineering, Web/Mobile & UX'
    | 'IT Governance, Audit & Infrastruktur';
  specialties: string[];
  coursesTaught: string[];
  email?: string;
  featured?: boolean;
}

export const EXPERTISE_GROUPS = [
  {
    id: 'Data Science, AI & Decision Support',
    title: 'Data Science, AI & Decision Support Systems',
    focus:
      'Riset dan pengajaran di bidang analitik akademik, pembelajaran mesin tabular, Explainable AI, big data, visualisasi bisnis (BI), dan sistem penunjang keputusan.',
    relatedCourses: ['SI213', 'SI217', 'SI220', 'SI225', 'SI226', 'SI228', 'SI231', 'SI239', 'SI240'],
  },
  {
    id: 'Enterprise Architecture, ERP & Bisnis Digital',
    title: 'Enterprise Architecture, ERP & Digital Business',
    focus:
      'Pengembangan arsitektur enterprise, pemodelan proses bisnis (BPMN), implementasi ERP, akuntansi sistem informasi, manajemen rantai pasok, pemasaran digital, dan technopreneurship.',
    relatedCourses: ['SI201', 'SI205', 'SI206', 'SI207', 'SI214', 'SI221', 'SI233', 'SI235', 'SI242', 'SI252'],
  },
  {
    id: 'Software Engineering, Web/Mobile & UX',
    title: 'Software Engineering, Web/Mobile & UX',
    focus:
      'Analisis dan perancangan sistem, interaksi manusia–komputer, pengembangan web dan mobile modern, basis data, penjaminan mutu & pengujian kinerja perangkat lunak.',
    relatedCourses: ['SI203', 'SI204', 'SI210', 'SI211', 'SI212', 'SI215', 'SI223', 'SI224', 'SI232', 'SI238'],
  },
  {
    id: 'IT Governance, Audit & Infrastruktur',
    title: 'IT Governance, Audit & Infrastruktur TI',
    focus:
      'Tata kelola TI berbasis COBIT, manajemen layanan TI berbasis ITIL, audit sistem informasi, keamanan informasi dan jaringan, komputasi awan, serta manajemen proyek TI.',
    relatedCourses: ['SI208', 'SI216', 'SI219', 'SI222', 'SI229', 'SI230', 'SI234', 'SI241', 'SI243'],
  },
] as const;

export const LECTURERS: Lecturer[] = [
  {
    id: 'taufik-iqbal-ramdhani',
    name: 'Taufik Iqbal Ramdhani, S.Kom., M.Sc.',
    role: 'Ketua Program Studi Sistem Informasi',
    nuptk: '8740767668130322',
    nidn: '8935301024',
    homebase: 'Sistem Informasi',
    expertiseGroup: 'Data Science, AI & Decision Support',
    specialties: [
      'Explainable AI & Machine Learning Tabular',
      'Analitik & Visualisasi Data (BI)',
      'Rekayasa Perangkat Lunak & Web',
      'Kurikulum OBE & Sistem Informasi Akademik',
    ],
    coursesTaught: ['SI213', 'SI220', 'SI225', 'SI228', 'SI236'],
    email: 'taufik.iqbal@itts.ac.id',
    featured: true,
  },
  {
    id: 'bambang-widodo',
    name: 'Bambang Widodo, S.Kom., M.T.I.',
    role: 'Dosen Tetap Prodi SI · Tim Penyusun Kurikulum',
    nuptk: '2645756657130142',
    homebase: 'Sistem Informasi',
    expertiseGroup: 'IT Governance, Audit & Infrastruktur',
    specialties: [
      'Tata Kelola Teknologi Informasi (COBIT)',
      'Audit Sistem Informasi & Kepatuhan',
      'Manajemen Layanan TI (ITIL)',
      'Manajemen Proyek TI',
    ],
    coursesTaught: ['SI219', 'SI229', 'SI241', 'SI243'],
    featured: true,
  },
  {
    id: 'anas-nasrulloh',
    name: 'Anas Nasrulloh, S.Kom., M.Kom.',
    role: 'Dosen Tetap Prodi SI · Kepala LPPM ITTS',
    nuptk: '7163766667130263',
    homebase: 'Sistem Informasi',
    expertiseGroup: 'Enterprise Architecture, ERP & Bisnis Digital',
    specialties: [
      'Sistem Informasi Manajemen',
      'Arsitektur Enterprise & Transformasi Digital',
      'Metodologi Penelitian & Hilirisasi Riset',
      'Pengabdian Masyarakat Berbasis TI',
    ],
    coursesTaught: ['SI201', 'SI206', 'SI214', 'SI233', 'SI236'],
    featured: true,
  },
  {
    id: 'irwan-siswanto',
    name: 'Irwan Siswanto, S.Kom., M.Kom.',
    role: 'Dosen Tetap Prodi SI · Tim Penyusun Kurikulum',
    nuptk: '6049771672130343',
    homebase: 'Sistem Informasi',
    expertiseGroup: 'Software Engineering, Web/Mobile & UX',
    specialties: [
      'Analisis & Perancangan Sistem Informasi',
      'Basis Data & Manajemen Data',
      'Pengembangan Aplikasi Web & Mobile',
      'Proyek Perangkat Lunak',
    ],
    coursesTaught: ['SI210', 'SI211', 'SI212', 'SI238'],
  },
  {
    id: 'nila-munana',
    name: 'Nila Munana, S.E., M.Ak.',
    role: 'Dosen Tetap Prodi SI',
    nuptk: '9039772673230443',
    homebase: 'Sistem Informasi',
    expertiseGroup: 'Enterprise Architecture, ERP & Bisnis Digital',
    specialties: [
      'Akuntansi Keuangan & Sistem Informasi Akuntansi',
      'Manajemen Proses Bisnis & ERP',
      'Manajemen Rantai Pasok (SCM)',
      'Technopreneurship & Bisnis Digital',
    ],
    coursesTaught: ['SI205', 'SI207', 'SI221', 'SI242', 'SI252'],
  },
  {
    id: 'agianto-syamhalim',
    name: 'Agianto Syamhalim, S.Kom., M.Kom.',
    role: 'Dosen Tetap Prodi SI',
    nuptk: '2147769670130353',
    homebase: 'Sistem Informasi',
    expertiseGroup: 'Software Engineering, Web/Mobile & UX',
    specialties: [
      'Pemrograman Berorientasi Objek',
      'Pengujian & Penjaminan Mutu Perangkat Lunak',
      'Pengujian Kinerja Aplikasi',
      'Interaksi Manusia dan Komputer (UX)',
    ],
    coursesTaught: ['SI203', 'SI204', 'SI215', 'SI223', 'SI232'],
  },
  {
    id: 'samsul-bahri',
    name: 'Samsul Bahri, S.Kom., M.Kom.',
    role: 'Dosen Tetap Prodi SI',
    nuptk: '4556763664130242',
    homebase: 'Sistem Informasi',
    expertiseGroup: 'Data Science, AI & Decision Support',
    specialties: [
      'Penambangan Data & Big Data',
      'Statistika, Probabilitas & Time Series',
      'Analisis Data Multivariat',
      'Kecerdasan Buatan Terapan',
    ],
    coursesTaught: ['SI209', 'SI217', 'SI226', 'SI231', 'SI239', 'SI240'],
  },
  {
    id: 'bagus-gede-arta-perdana',
    name: 'Bagus Gede Arta Perdana, S.Kom., M.Kom.',
    role: 'Dosen Tetap Prodi SI',
    nuptk: '9363771672130233',
    homebase: 'Sistem Informasi',
    expertiseGroup: 'IT Governance, Audit & Infrastruktur',
    specialties: [
      'Komputasi Awan & Infrastruktur TI',
      'Teknologi Blockchain',
      'Keamanan Informasi & Jaringan',
      'Pemrograman Aplikasi Mobile',
    ],
    coursesTaught: ['SI208', 'SI216', 'SI222', 'SI224', 'SI230', 'SI234'],
  },
  {
    id: 'hasnatul-hidayah',
    name: 'Hasnatul Hidayah, S.Kom., M.Kom.',
    role: 'Dosen Prodi SI · Tim Penyusun Kurikulum 2024',
    nuptk: 'Terdaftar pada PDDikti ITTS',
    homebase: 'Sistem Informasi',
    expertiseGroup: 'Enterprise Architecture, ERP & Bisnis Digital',
    specialties: [
      'Pemasaran Digital & E-Business',
      'Kepemimpinan & Manajemen Organisasi',
      'Keterampilan Komunikasi Profesional',
      'Etika Profesi & Pengembangan Kurikulum',
    ],
    coursesTaught: ['SI218', 'SI227', 'SI235', 'SI247'],
  },
  {
    id: 'onno-widodo-purbo',
    name: 'Dr. Ir. Onno Widodo Purbo, M.Eng., Ph.D.',
    role: 'Rektor Institut Teknologi Tangerang Selatan',
    nuptk: '9149740641130153',
    homebase: 'Pimpinan & Lintas Prodi FIK',
    expertiseGroup: 'IT Governance, Audit & Infrastruktur',
    specialties: [
      'Jaringan Komputer, Infrastruktur Internet & Open Source',
      'Keamanan Siber & Teknologi Pendidikan Terbuka',
      'Transformasi Digital Nasional',
    ],
    coursesTaught: ['Kuliah Umum', 'SI216', 'SI222', 'SI234'],
    featured: true,
  },
  {
    id: 'tb-ai-munandar',
    name: 'Dr. Tb. Ai Munandar, S.Kom., M.T.',
    role: 'Kepala Penjaminan Mutu Internal (PMI) ITTS · Tim Kurikulum',
    nuptk: '1245762663131123',
    homebase: 'Pimpinan & Lintas Prodi FIK',
    expertiseGroup: 'Data Science, AI & Decision Support',
    specialties: [
      'Sistem Penjaminan Mutu Internal (SPMI) & Akreditasi',
      'Kecerdasan Buatan & Sistem Penunjang Keputusan',
      'Evaluasi Kurikulum Berbasis OBE',
    ],
    coursesTaught: ['SI217', 'SI228', 'Penjaminan Mutu OBE'],
  },
  {
    id: 'aolia-ikhwanudin',
    name: 'Aolia Ikhwanudin, S.Kom., M.Kom.',
    role: 'Pimpinan Fakultas Ilmu Komputer · Penanggung Jawab Kurikulum SI',
    nuptk: '8152765666130313',
    homebase: 'Pimpinan & Lintas Prodi FIK',
    expertiseGroup: 'Software Engineering, Web/Mobile & UX',
    specialties: [
      'Tata Kelola Fakultas & Akademik',
      'Rekayasa Perangkat Lunak',
      'Pengembangan Ekosistem Kemahasiswaan',
    ],
    coursesTaught: ['SI204', 'SI238', 'Tata Kelola FIK'],
  },
];

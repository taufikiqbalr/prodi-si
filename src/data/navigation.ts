export const navigation = [
  { label: 'Beranda', href: '/' },
  {
    label: 'Profil',
    links: [
      { label: 'Tentang program studi', href: '/profil' },
      { label: 'Visi dan misi', href: '/profil#vmts' },
      { label: 'Pengelola program studi', href: '/profil#tata-pamong' },
      { label: 'Fasilitas kampus', href: '/profil#fasilitas' },
      { label: 'Akreditasi dan mutu', href: '/akreditasi' },
    ],
  },
  {
    label: 'Akademik',
    links: [
      { label: 'Kurikulum dan mata kuliah', href: '/kurikulum' },
      { label: 'Direktori dosen', href: '/dosen' },
      { label: 'Capaian pembelajaran', href: '/kurikulum#cpl' },
      { label: 'Dokumen akademik', href: '/akreditasi#dokumen-publik' },
    ],
  },
  { label: 'Riset & PkM', href: '/riset-pkm' },
  { label: 'Mahasiswa', href: '/kemahasiswaan' },
  { label: 'Layanan', href: '/layanan' },
];

export interface SearchEntry {
  title: string;
  href: string;
  group: string;
  keywords?: string;
}

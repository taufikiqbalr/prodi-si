import { COURSES } from './courses';
import { LECTURERS } from './lecturers';
import { RESEARCH_AND_PKM } from './research';
import { navigation, type SearchEntry } from './navigation';

// Build on the server so the course syllabi never enter the header bundle.
export const searchIndex: SearchEntry[] = [
  { title: 'Katalog mata kuliah dan RPKPS', href: '/kurikulum#katalog-mk', group: 'Akademik', keywords: 'rps sks silabus semester' },
  { title: 'Pendaftaran mahasiswa baru', href: '/layanan#pmb', group: 'PMB', keywords: 'biaya kelas pagi sore daftar reguler karyawan beasiswa' },
  { title: 'Kontak dan peta kampus', href: '/layanan#kontak', group: 'Layanan', keywords: 'alamat lokasi email telepon whatsapp bsd' },
  { title: 'Prospek karier dan sertifikasi', href: '/kemahasiswaan#karier', group: 'Mahasiswa', keywords: 'kerja karir profil lulusan' },
  { title: 'Tracer study dan survei kepuasan', href: '/layanan#survei', group: 'Layanan', keywords: 'alumni lulusan formulir' },
  { title: 'Pertanyaan umum', href: '/layanan#faq', group: 'Layanan', keywords: 'faq' },
  { title: 'Layanan akademik', href: '/layanan#akademik', group: 'Layanan', keywords: 'portal dokumen' },
  { title: 'MBKM dan kerja praktik', href: '/kemahasiswaan#mbkm', group: 'Mahasiswa', keywords: 'magang praktek' },
  { title: 'Organisasi mahasiswa', href: '/kemahasiswaan', group: 'Mahasiswa', keywords: 'hmsi himpunan' },
  { title: 'Penjaminan mutu', href: '/akreditasi#spmi', group: 'Akreditasi', keywords: 'spmi ppepp' },
  { title: 'Kriteria LAM INFOKOM', href: '/akreditasi#kriteria', group: 'Akreditasi', keywords: 'mutu bukti' },
  { title: 'Buku kurikulum dan berkas unduhan', href: '/akreditasi#dokumen-publik', group: 'Akademik', keywords: 'drive pdf dokumen matriks cpl' },
  ...navigation.flatMap(({ label, href, links }) =>
    links ? links.map(link => ({ title: link.label, group: label, href: link.href }))
      : [{ title: label, href, group: 'Halaman' }]
  ),
  ...COURSES.map(c => ({
    title: c.kode + ' · ' + c.nama, href: '/kurikulum?mk=' + c.kode,
    group: 'Semester ' + c.semester, keywords: 'mata kuliah rpkps ' + c.cpls.join(' '),
  })),
  ...LECTURERS.map(l => ({
    title: l.name, href: '/dosen?q=' + encodeURIComponent(l.id) + '#direktori',
    group: 'Dosen', keywords: [l.role, ...l.specialties].join(' '),
  })),
  ...RESEARCH_AND_PKM.map(r => ({
    title: r.title, href: '/riset-pkm?q=' + encodeURIComponent(r.id) + '#pkm',
    group: 'Riset & PkM', keywords: [r.category, ...r.keywords, r.authors].join(' '),
  })),
];

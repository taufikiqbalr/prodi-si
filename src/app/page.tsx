import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Award, BookOpen, CalendarDays, GraduationCap } from 'lucide-react';
import { ProgramHighlights } from '@/components/ProgramHighlights';
import { ProjectPicker, type Project } from '@/components/ProjectPicker';
import { PROFIL_LULUSAN, SITE_INFO } from '@/data/site';
import { COURSES, SEMESTER_SUMMARY } from '@/data/courses';
import { RESEARCH_AND_PKM } from '@/data/research';
import styles from './home.module.css';

const credits = SEMESTER_SUMMARY.reduce((sum, s) => sum + s.sksTotal, 0);
const facts = [
  { icon: GraduationCap, value: 'S.Kom.', label: 'Gelar lulusan', href: '/profil' },
  { icon: CalendarDays, value: SEMESTER_SUMMARY.length + ' Semester', label: 'Masa studi', href: '/kurikulum#struktur' },
  { icon: BookOpen, value: credits + ' SKS', label: COURSES.length + ' mata kuliah', href: '/kurikulum#katalog-mk' },
  { icon: Award, value: SITE_INFO.akreditasiPeringkat.split(' (')[0], label: 'Akreditasi LAM INFOKOM', href: '/akreditasi' },
];

const interests = [
  {
    id: 'aplikasi', label: 'Bikin aplikasi', profile: 'PL-02', image: 'itts-kelas',
    title: 'Pesan makan sebelum kelas selesai',
    brief: 'Jam istirahat singkat, antrean kantin panjang. Rancang aplikasi untuk memilih menu, memesan, dan menentukan jam pengambilan. Coba prototipenya bersama teman sekelas.',
    codes: ['SI211', 'SI224', 'SI223'],
  },
  {
    id: 'data', label: 'Olah data', profile: 'PL-03', image: 'analitik',
    title: 'Kapan kopi susu paling laris?',
    brief: 'Baca riwayat transaksi kedai kopi. Bandingkan penjualan per jam dan hari, lalu buat grafik untuk membantu barista menyiapkan stok besok.',
    codes: ['SI213', 'SI226'],
  },
  {
    id: 'bisnis', label: 'Rintis bisnis', profile: 'PL-06', image: 'itts-komunitas',
    title: 'Bikin pasar buku bekas antarkampus',
    brief: 'Temukan mahasiswa yang ingin menjual buku semester lalu. Buat etalase daring, tentukan cara pembayaran, dan uji promosi yang mendatangkan pembeli.',
    codes: ['SI235', 'SI252'],
  },
  {
    id: 'proses', label: 'Urai masalah', profile: 'PL-01', image: 'literasi',
    title: 'Pangkas antrean masuk konser',
    brief: 'Telusuri perjalanan penonton dari pembelian tiket sampai masuk ke lokasi. Cari bagian yang paling lama, lalu coba alur baru bersama panitia.',
    codes: ['SI207', 'SI212'],
  },
  {
    id: 'sistem', label: 'Kelola stok', profile: 'PL-04', image: 'itts-laboratorium',
    title: 'Satu stok untuk toko dan marketplace',
    brief: 'Pembeli sudah bayar, tapi barangnya habis di toko. Hubungkan catatan penjualan, gudang, dan pengadaan agar stok berubah saat pesanan masuk.',
    codes: ['SI221', 'SI242'],
  },
  {
    id: 'audit', label: 'Jaga privasi', profile: 'PL-05', image: 'komunitas',
    title: 'Siapa yang bisa lihat data peserta?',
    brief: 'Gunakan data contoh sebuah acara kampus. Petakan akses setiap panitia dan tentukan siapa saja yang perlu melihat nomor telepon atau bukti pembayaran peserta.',
    codes: ['SI219', 'SI241'],
  },
] as const;

const projects: Project[] = interests.map(({ codes, ...project }) => ({
  ...project,
  roles: PROFIL_LULUSAN.find(item => item.code === project.profile)!.roles,
  courses: codes.map(code => {
    const { kode, nama, semester } = COURSES.find(item => item.kode === code)!;
    return { kode, nama, semester };
  }),
}));

const stories = [
  { id: 'xews-looker-metik-2026', image: 'analitik', category: 'Penelitian', title: 'Bisakah data kuliah membantu dosen mengenali mahasiswa yang perlu dukungan?' },
  { id: 'pkm-orange-2026', image: 'literasi', category: 'Pengabdian masyarakat', title: 'Mengolah data tanpa menulis kode dengan Orange Data Mining' },
  { id: 'wpcc-itts-2026', image: 'komunitas', category: 'Komunitas', title: 'Kelas membuat situs bersama WordPress Campus Connect' },
];

export default function HomePage() {
  return (
    <>
      <ProgramHighlights />
      <nav className={styles.facts} aria-label="Ringkasan program studi">
        <div className="container">
          {facts.map(({ icon: Icon, value, label, href }) => (
            <Link href={href} key={href} data-reveal="">
              <Icon size={39} strokeWidth={1.45} aria-hidden="true" />
              <span><strong>{value}</strong>{label}</span>
            </Link>
          ))}
        </div>
      </nav>

      <ProjectPicker projects={projects} />

      <section className="section section-paper-alt">
        <div className="container">
          <div className={styles.heading} data-reveal="">
            <div className="stack-sm">
              <h2>Cerita dari kampus</h2>
            </div>
            <Link href="/riset-pkm" className="editorial-link">
              Semua kegiatan <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.stories}>
            {stories.map(({ id, category, title, image }) => (
              <Link href={'/riset-pkm?q=' + id + '#pkm'} key={id} prefetch={false} data-reveal="">
                <div className={styles.cover}>
                  <img alt="" src={'/images/' + image + '.webp'} width="750" height="500" loading="lazy" />
                </div>
                <span>{category} · {RESEARCH_AND_PKM.find(r => r.id === id)?.year}</span>
                <h3>{title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={'section section-warm ' + styles.admissions}>
        <div className="container" data-reveal="">
          <div className="stack-sm">
            <span className="kicker">Penerimaan mahasiswa baru</span>
            <h2>Kuliah pagi atau sore?</h2>
            <p className="text-secondary">Bandingkan jadwal kelas dan cari tahu syarat masuk S1 Sistem Informasi ITTS.</p>
          </div>
          <div className="flex-wrap-gap">
            <Link href="/layanan#pmb" className="btn btn-primary">
              Lihat pilihan kelas <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/layanan#kontak" className="btn btn-outline">Hubungi kampus</Link>
          </div>
        </div>
      </section>
    </>
  );
}

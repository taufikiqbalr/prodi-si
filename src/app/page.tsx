import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Award, BookOpen, CalendarDays, GraduationCap, Plus } from 'lucide-react';
import { ProgramHighlights } from '@/components/ProgramHighlights';
import { SITE_INFO } from '@/data/site';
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
    title: 'Analisis sistem dan bisnis',
    task: 'Cari tahu mengapa proses pemesanan sering terhambat. Petakan langkahnya, wawancarai pengguna, lalu rancang alur yang lebih sederhana.',
    codes: ['SI207', 'SI212'],
  },
  {
    title: 'Pengembangan aplikasi',
    task: 'Ubah sketsa antarmuka menjadi aplikasi web atau ponsel. Uji apakah pengguna bisa menyelesaikan tugasnya tanpa kebingungan.',
    codes: ['SI211', 'SI224', 'SI223'],
  },
  {
    title: 'Analisis data',
    task: 'Gunakan riwayat penjualan untuk menemukan pola musiman dan sajikan perkiraan kebutuhan stok kepada tim gudang.',
    codes: ['SI213', 'SI226'],
  },
  {
    title: 'Sistem perusahaan dan ERP',
    task: 'Hubungkan data pembelian, persediaan, dan keuangan agar beberapa divisi bisa bekerja dengan catatan yang sama.',
    codes: ['SI221', 'SI242'],
  },
  {
    title: 'Tata kelola dan audit TI',
    task: 'Tinjau siapa saja yang dapat mengakses data pelanggan. Susun rekomendasi bagi pengelola sistem berdasarkan hasil audit.',
    codes: ['SI219', 'SI241'],
  },
  {
    title: 'Bisnis digital',
    task: 'Rancang layanan untuk pelanggan usaha lokal, uji minat mereka, dan tentukan cara memasarkan produk tersebut.',
    codes: ['SI235', 'SI252'],
  },
];

const stories = [
  { id: 'xews-looker-metik-2026', image: 'analitik', category: 'Penelitian', title: 'Mengenali risiko akademik mahasiswa sejak dini lewat data perkuliahan' },
  { id: 'pkm-orange-2026', image: 'literasi', category: 'Pengabdian masyarakat', title: 'Belajar mengolah data tanpa menulis kode dengan Orange Data Mining' },
  { id: 'wpcc-itts-2026', image: 'komunitas', category: 'Komunitas', title: 'Belajar membangun situs bersama komunitas WordPress Campus Connect' },
];

export default function HomePage() {
  return (
    <>
      <ProgramHighlights />
      <nav className={styles.facts} aria-label="Ringkasan program studi">
        <div className="container">
          {facts.map(({ icon: Icon, value, label, href }) => (
            <Link href={href} key={href}>
              <Icon size={39} strokeWidth={1.45} aria-hidden="true" />
              <span><strong>{value}</strong>{label}</span>
            </Link>
          ))}
        </div>
      </nav>

      <section className={'section ' + styles.explore} id="karier">
        <div className="container editorial-split">
          <div className="stack-md">
            <span className="kicker">Bidang studi dan karier</span>
            <h2>Apa yang ingin kamu pelajari?</h2>
            <p className="text-secondary">
              Lihat contoh pekerjaan di enam bidang Sistem Informasi. Pilih mata kuliahnya
              untuk membaca materi dan rencana belajar setiap pekan.
            </p>
            <img src="/images/itts-kelas.webp" width="1280" height="960" loading="lazy"
              alt="Mahasiswa ITTS belajar menggunakan laptop di ruang kuliah" />
          </div>
          <div>
            {interests.map(({ title, task, codes }, i) => (
              <details name="bidang" key={title} open={i === 0}>
                <summary>{title} <Plus size={21} aria-hidden="true" /></summary>
                <p>{task}</p>
                {codes.map(code => (
                  <Link href={'/kurikulum?mk=' + code} prefetch={false} key={code}>
                    {COURSES.find(c => c.kode === code)?.nama}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </details>
            ))}
            <Link href="/kemahasiswaan#karier" className="editorial-link mt-lg">
              Lihat prospek karier dan sertifikasi <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-paper-alt">
        <div className="container">
          <div className={styles.heading}>
            <div className="stack-sm">
              <span className="kicker">Riset dan pengabdian</span>
              <h2>Kegiatan program studi</h2>
            </div>
            <Link href="/riset-pkm" className="editorial-link">
              Semua kegiatan <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.stories}>
            {stories.map(({ id, category, title, image }) => (
              <Link href={'/riset-pkm?q=' + id + '#pkm'} key={id} prefetch={false}>
                <img alt="" src={'/images/' + image + '.webp'} width="750" height="500" loading="lazy" />
                <span>{category} · {RESEARCH_AND_PKM.find(r => r.id === id)?.year}</span>
                <h3>{title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={'section section-warm ' + styles.admissions}>
        <div className="container">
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

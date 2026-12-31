import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { DRIVE_LINKS, SITE_INFO } from '@/data/site';

const columns = [
  ['Program studi', [
    ['Profil dan visi', '/profil'],
    ['Dosen', '/dosen'],
    ['Laboratorium', '/profil#fasilitas'],
    ['Akreditasi', '/akreditasi'],
    ['Penjaminan mutu', '/akreditasi#spmi'],
  ]],
  ['Akademik', [
    ['Katalog mata kuliah', '/kurikulum'],
    ['Buku kurikulum (PDF)', DRIVE_LINKS.bukuKurikulumPdf],
    ['Arsip RPKPS', DRIVE_LINKS.rpkpsRootFolder],
    ['Riset dan pengabdian', '/riset-pkm'],
    ['Kegiatan mahasiswa', '/kemahasiswaan'],
  ]],
  ['Layanan', [
    ['Pendaftaran mahasiswa', SITE_INFO.pmbUrl],
    ['Pilihan kelas', '/layanan#pmb'],
    ['Karier dan sertifikasi', '/kemahasiswaan#karier'],
    ['Tracer study dan survei', '/layanan#survei'],
    ['Pertanyaan umum', '/layanan#faq'],
  ]],
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="stack-sm">
            <Link href="/" className="site-brand">
              <img src="/images/lambang-itts.webp" alt="ITTS" width={46} height={46} loading="lazy" />
              <span>Sistem Informasi<small>Fakultas Ilmu Komputer</small></span>
            </Link>
            <p className="text-sm">{SITE_INFO.alamat}</p>
            <ul className="footer-list">
              <li><a href={'mailto:' + SITE_INFO.email}>{SITE_INFO.email}</a></li>
              <li><a href="tel:+6287772771775">{SITE_INFO.telepon}</a></li>
              <li><Link href="/layanan#kontak">Peta dan kontak kampus →</Link></li>
            </ul>
          </div>
          {columns.map(([title, links]) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul className="footer-list">
                {links.map(([label, href]) => (
                  <li key={href}>
                    {href.startsWith('/') ? <Link href={href}>{label}</Link> :
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {label} <ArrowUpRight size={13} aria-hidden="true" />
                      </a>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {SITE_INFO.universitas}</span>
          <a href={SITE_INFO.instagram} target="_blank" rel="noopener noreferrer">Instagram @ittstangsel ↗</a>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { DRIVE_LINKS, SITE_INFO } from '@/data/site';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="stack-sm">
            <div className="flex-wrap-gap">
              <img
                src="/images/logo-itts.png"
                alt="Lambang ITTS"
                width={48}
                height={48}
                loading="lazy"
              />
              <div>
                <h2 style={{ marginBlockEnd: '0.15rem' }}>S1 Sistem Informasi ITTS</h2>
                <p className="text-xs" style={{ color: 'oklch(0.78 0.08 186)' }}>
                  Fakultas Ilmu Komputer · Kode Prodi {SITE_INFO.kodeProdi}
                </p>
              </div>
            </div>
            <p className="text-sm" style={{ color: 'oklch(0.84 0.014 220)' }}>
              {SITE_INFO.visi}
            </p>
            <div className="stack-sm text-sm" style={{ marginBlockStart: '0.35rem' }}>
              <div className="flex-wrap-gap" style={{ alignItems: 'flex-start' }}>
                <MapPin size={16} aria-hidden="true" style={{ marginBlockStart: '0.2rem', flexShrink: 0 }} />
                <span>{SITE_INFO.alamat}</span>
              </div>
              <div className="flex-wrap-gap">
                <Phone size={15} aria-hidden="true" />
                <span>{SITE_INFO.telepon}</span>
              </div>
              <div className="flex-wrap-gap">
                <Mail size={15} aria-hidden="true" />
                <span>
                  {SITE_INFO.email} · {SITE_INFO.kaprodiEmail}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3>Profil &amp; Akreditasi</h3>
            <ul className="footer-list">
              <li><Link href="/profil">Identitas &amp; VMTS Prodi</Link></li>
              <li><Link href="/profil#tata-pamong">Tata Pamong &amp; Pengelola</Link></li>
              <li><Link href="/profil#fasilitas">Laboratorium &amp; Fasilitas</Link></li>
              <li><Link href="/dosen">Direktori Dosen &amp; Kelompok Keahlian</Link></li>
              <li><Link href="/akreditasi">Portal 9 Kriteria LAM INFOKOM</Link></li>
              <li><Link href="/akreditasi#spmi">Penjaminan Mutu (SPMI PPEPP)</Link></li>
            </ul>
          </div>

          <div>
            <h3>Akademik &amp; Tridharma</h3>
            <ul className="footer-list">
              <li><Link href="/kurikulum">Kurikulum OBE 2024 (Rev. 2026)</Link></li>
              <li><Link href="/kurikulum#katalog-mk">Katalog 53 MK &amp; RPKPS 16 Pekan</Link></li>
              <li><Link href="/riset-pkm">Peta Jalan Riset &amp; Publikasi 2026</Link></li>
              <li><Link href="/riset-pkm#pkm">Pengabdian Masyarakat (PkM)</Link></li>
              <li><Link href="/kemahasiswaan">Kemahasiswaan, HMSI &amp; MBKM</Link></li>
              <li><Link href="/kemahasiswaan#tracer-study">Prospek Karier &amp; Tracer Study</Link></li>
            </ul>
          </div>

          <div>
            <h3>Dokumen Publik &amp; Layanan</h3>
            <ul className="footer-list">
              <li>
                <a href={DRIVE_LINKS.bukuKurikulumPdf} target="_blank" rel="noopener noreferrer">
                  Buku Kurikulum SI 2024 PDF <ExternalLink size={12} aria-hidden="true" style={{ display: 'inline' }} />
                </a>
              </li>
              <li>
                <a href={DRIVE_LINKS.rpkpsRootFolder} target="_blank" rel="noopener noreferrer">
                  Repositori 53 RPKPS (DOCX/PDF) <ExternalLink size={12} aria-hidden="true" style={{ display: 'inline' }} />
                </a>
              </li>
              <li>
                <a href={DRIVE_LINKS.templateExcelKurikulum} target="_blank" rel="noopener noreferrer">
                  Matriks CPL–CPMK–Asesmen (.xlsx) <ExternalLink size={12} aria-hidden="true" style={{ display: 'inline' }} />
                </a>
              </li>
              <li><Link href="/layanan">PMB Reguler &amp; Kelas Karyawan</Link></li>
              <li><Link href="/layanan#survei">Formulir Tracer Study &amp; Survei</Link></li>
              <li>
                <a href={SITE_INFO.pmbUrl} target="_blank" rel="noopener noreferrer">
                  Portal PMB ITTS <ExternalLink size={12} aria-hidden="true" style={{ display: 'inline' }} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Program Studi S1 Sistem Informasi — Fakultas Ilmu Komputer, Institut Teknologi Tangerang Selatan.
          </p>
          <p>
            SK Akreditasi LAM INFOKOM: <span className="mono">{SITE_INFO.akreditasiSK}</span> · Kode PT {SITE_INFO.kodePT}
          </p>
        </div>
      </div>
    </footer>
  );
}

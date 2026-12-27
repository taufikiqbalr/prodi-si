import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { DRIVE_LINKS, SITE_INFO } from '@/data/site';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="stack-sm">
            <div className="flex-wrap-gap" style={{ gap: '0.85rem' }}>
              <img
                src="/images/logo-itts.png"
                alt="Lambang ITTS"
                width={46}
                height={46}
                loading="lazy"
              />
              <div>
                <h2>Program Studi S1 Sistem Informasi</h2>
                <p className="mono text-xs" style={{ color: 'oklch(0.8 0.095 80)', marginBlockStart: '0.2rem' }}>
                  FAKULTAS ILMU KOMPUTER · ITTS ({SITE_INFO.kodeProdi})
                </p>
              </div>
            </div>
            <p className="serif text-sm" style={{ fontStyle: 'italic', color: 'var(--band-ivory-muted)', maxInlineSize: '42ch' }}>
              “{SITE_INFO.visi}”
            </p>
            <p className="text-xs" style={{ color: 'var(--band-ivory-muted)', lineHeight: 1.7 }}>
              {SITE_INFO.alamat}
              <br />
              Telp/WA: {SITE_INFO.telepon} · Email: {SITE_INFO.email} / {SITE_INFO.kaprodiEmail}
            </p>
          </div>

          <div>
            <h3>Program Studi</h3>
            <ul className="footer-list">
              <li><Link href="/profil">Identitas &amp; VMTS</Link></li>
              <li><Link href="/profil#tata-pamong">Tata Pamong &amp; Pimpinan</Link></li>
              <li><Link href="/profil#fasilitas">Laboratorium &amp; Sarana BSD</Link></li>
              <li><Link href="/dosen">Direktori Dosen &amp; Kelompok Keahlian</Link></li>
              <li><Link href="/akreditasi">Portal 9 Kriteria LAM INFOKOM</Link></li>
              <li><Link href="/akreditasi#spmi">Sistem Penjaminan Mutu (PPEPP)</Link></li>
            </ul>
          </div>

          <div>
            <h3>Akademik &amp; Riset</h3>
            <ul className="footer-list">
              <li><Link href="/kurikulum">Kurikulum OBE 2024 (Rev. 2026)</Link></li>
              <li><Link href="/kurikulum#katalog-mk">Katalog 53 MK &amp; RPKPS 16 Pekan</Link></li>
              <li><Link href="/riset-pkm">Peta Jalan Riset &amp; Publikasi</Link></li>
              <li><Link href="/riset-pkm#pkm">Pengabdian Masyarakat (PkM)</Link></li>
              <li><Link href="/kemahasiswaan">Kemahasiswaan, HMSI &amp; MBKM</Link></li>
              <li><Link href="/kemahasiswaan#tracer-study">Prospek Karier &amp; Tracer Study</Link></li>
            </ul>
          </div>

          <div>
            <h3>Arsip Publik &amp; PMB</h3>
            <ul className="footer-list">
              <li>
                <a href={DRIVE_LINKS.bukuKurikulumPdf} target="_blank" rel="noopener noreferrer">
                  Buku Kurikulum SI 2024 (PDF) <ArrowUpRight size={12} aria-hidden="true" style={{ display: 'inline' }} />
                </a>
              </li>
              <li>
                <a href={DRIVE_LINKS.rpkpsRootFolder} target="_blank" rel="noopener noreferrer">
                  Repositori 53 RPKPS (DOCX/PDF) <ArrowUpRight size={12} aria-hidden="true" style={{ display: 'inline' }} />
                </a>
              </li>
              <li>
                <a href={DRIVE_LINKS.templateExcelKurikulum} target="_blank" rel="noopener noreferrer">
                  Matriks CPL–CPMK (.xlsx) <ArrowUpRight size={12} aria-hidden="true" style={{ display: 'inline' }} />
                </a>
              </li>
              <li><Link href="/layanan">PMB Reguler &amp; Kelas Karyawan</Link></li>
              <li><Link href="/layanan#survei">Formulir Tracer Study &amp; Survei</Link></li>
              <li>
                <a href={SITE_INFO.pmbUrl} target="_blank" rel="noopener noreferrer">
                  pmb.itts.ac.id <ArrowUpRight size={12} aria-hidden="true" style={{ display: 'inline' }} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Program Studi S1 Sistem Informasi — Institut Teknologi Tangerang Selatan
          </span>
          <span>
            SK LAM INFOKOM {SITE_INFO.akreditasiSK} · KODE PT {SITE_INFO.kodePT}
          </span>
        </div>
      </div>
    </footer>
  );
}

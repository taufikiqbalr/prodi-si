import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  DRIVE_LINKS,
  FASE_KURIKULUM,
  PROFIL_LULUSAN,
  SITE_INFO,
} from '@/data/site';
import { RESEARCH_AND_PKM } from '@/data/research';
import { LAM_INFOKOM_CRITERIA } from '@/data/accreditation';

export default function HomePage() {
  const featuredWorks = RESEARCH_AND_PKM.slice(0, 4);

  return (
    <>
      {/* Full-Bleed Architectural Editorial Hero (Above the fold — NO content-visibility: auto) */}
      <section className="hero-editorial">
        <img
          src="/images/hero-campus.jpg"
          alt="Ilustrasi arsitektur kampus modern berorientasi teknologi di kawasan Tangerang Selatan"
          width={1600}
          height={900}
          className="hero-bg-media"
          fetchPriority="high"
          loading="eager"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="container hero-content">
          <div className="hero-inner">
            <span className="kicker" style={{ color: 'oklch(0.82 0.095 80)' }}>
              Fakultas Ilmu Komputer · Kode Prodi {SITE_INFO.kodeProdi} · Akreditasi LAM INFOKOM
            </span>

            <h1 id="main-content" tabIndex={-1}>
              Ilmu Sistem Informasi untuk <em>Transformasi Organisasi</em> &amp; Masyarakat Digital.
            </h1>

            <p className="hero-lead">
              Program Studi Sarjana (S1) Sistem Informasi Institut Teknologi Tangerang Selatan memadukan
              rekayasa perangkat lunak, analitika data, arsitektur enterprise, dan tata kelola TI dalam
              kerangka <strong>Kurikulum OBE 2024 (Penyesuaian 2026)</strong> yang terbuka dan akuntabel
              menuju <strong>Akreditasi Unggul</strong>.
            </p>

            <div className="hero-actions">
              <Link href="/kurikulum" className="btn btn-ivory">
                <span>Kurikulum 2024 &amp; 53 RPKPS</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/akreditasi" className="btn btn-outline-ivory">
                <span>Portal Akreditasi LAM INFOKOM</span>
              </Link>
              <a
                href={DRIVE_LINKS.bukuKurikulumPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-ivory"
              >
                <span>Buku Kurikulum PDF</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Bottom Ledger Strip */}
        <div className="hero-ledger" aria-label="Ringkasan Data Resmi Program Studi">
          <div className="container hero-ledger-grid">
            <div className="hero-ledger-cell">
              <span className="ledger-fig">147 SKS</span>
              <span className="ledger-label">53 Mata Kuliah · 123T / 24P</span>
            </div>
            <div className="hero-ledger-cell">
              <span className="ledger-fig">53 / 53</span>
              <span className="ledger-label">RPKPS 16 Pekan Terpublikasi</span>
            </div>
            <div className="hero-ledger-cell">
              <span className="ledger-fig">027 / 2023</span>
              <span className="ledger-label">SK LAM INFOKOM · s.d. 2028</span>
            </div>
            <div className="hero-ledger-cell">
              <span className="ledger-fig">≤ 20 SKS</span>
              <span className="ledger-label">Patuh Permendiktisaintek 39/2025</span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Monograph: Visi & Sambutan Kaprodi + Studio Photography */}
      <section className="section">
        <div className="container stack-lg">
          <figure className="visi-monograph reveal-on-scroll">
            <span className="kicker">Visi Program Studi Sistem Informasi ITTS</span>
            <blockquote className="visi-quote">“{SITE_INFO.visi}”</blockquote>
            <figcaption className="mono text-xs text-muted">
              DISAHKAN DALAM BUKU KURIKULUM 2024 (PENYESUAIAN 2026) · FAKULTAS ILMU KOMPUTER ITTS
            </figcaption>
          </figure>

          <div className="editorial-split">
            <div className="stack-md reveal-on-scroll">
              <span className="kicker">Pengantar Ketua Program Studi</span>
              <h2>Pendidikan Berbasis Capaian yang Transparan dan Relevan dengan Industri</h2>
              <p className="text-secondary">
                Sistem Informasi berada di persimpangan strategis antara teknologi komputasi dan
                kebutuhan nyata organisasi. Di Institut Teknologi Tangerang Selatan — dipimpin Rektor{' '}
                <strong>{SITE_INFO.rektor}</strong> — mahasiswa dilatih merancang solusi digital yang
                terukur, etis, dan berdampak ekonomi melalui pendekatan <em>Outcome-Based Education (OBE)</em>.
              </p>
              <p className="text-secondary">
                Keterbukaan seluruh 53 RPKPS mata kuliah, matriks pemetaan 12 CPL, direktori dosen, dan
                bukti kinerja 9 Kriteria LAM INFOKOM di portal ini merupakan komitmen tata kelola prodi
                yang kredibel menuju peringkat Akreditasi Unggul.
              </p>

              <div
                style={{
                  paddingBlockStart: '1.15rem',
                  borderBlockStart: '1px solid var(--color-rule)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <strong style={{ display: 'block', fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }}>
                    {SITE_INFO.kaprodi}
                  </strong>
                  <span className="mono text-xs text-muted">
                    KETUA PROGRAM STUDI S1 SISTEM INFORMASI · NUPTK 8740767668130322
                  </span>
                </div>
                <Link href="/profil" className="editorial-link">
                  <span>Baca Profil &amp; VMTS</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <figure className="editorial-figure reveal-on-scroll">
              <div className="editorial-photo-wrap">
                <img
                  src="/images/lab-analytics.jpg"
                  alt="Ilustrasi kolaborasi mahasiswa dan dosen mendiskusikan arsitektur sistem informasi di studio"
                  width={1408}
                  height={768}
                  className="editorial-photo"
                  loading="lazy"
                />
              </div>
              <figcaption className="editorial-caption">
                <span>01 / STUDIO ANALISIS SISTEM &amp; DATA</span>
                <span>ILUSTRASI EDITORIAL · BSD SERPONG UTARA</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Swiss Editorial Index: 6 Profil Lulusan (NO card soup!) */}
      <section className="section section-paper-alt defer-section">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Standar IS2020 · KKNI Level 6</span>
              <h2>Enam Profil Lulusan Sarjana Sistem Informasi</h2>
            </div>
            <div className="stack-xs">
              <p className="text-sm text-secondary">
                Setiap profil lulusan diturunkan secara terukur ke 12 Capaian Pembelajaran Lulusan (CPL)
                dan 20 Bahan Kajian inti bidang Sistem Informasi.
              </p>
              <div>
                <Link href="/kemahasiswaan#karier" className="editorial-link">
                  <span>Arah Profesi &amp; Sertifikasi Profesi</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="editorial-list">
            {PROFIL_LULUSAN.map((pl) => (
              <article key={pl.code} className="editorial-row reveal-on-scroll">
                <span className="index-num">{pl.code}</span>
                <div className="stack-xs">
                  <h3>{pl.title}</h3>
                  <span className="mono text-xs text-muted">
                    {pl.cplDominan} · {pl.acuan}
                  </span>
                </div>
                <div className="stack-xs">
                  <p className="text-sm text-secondary">{pl.description}</p>
                  <p className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                    {pl.roles.join('  /  ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Monumental Deep-Navy Band: 4 Fase Kurikulum OBE 2024 */}
      <section className="section band-ink defer-section">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Kurikulum 2024 · Penyesuaian 2026</span>
              <h2>Empat Fase Pembelajaran Menuju Kompetensi Profesional</h2>
            </div>
            <div className="stack-sm">
              <p className="text-sm lead-muted">
                Disesuaikan penuh terhadap Permendiktisaintek No. 39 Tahun 2025 (Semester 1 = 19 SKS,
                Semester 2 = 20 SKS) dengan seluruh 53 RPKPS 16 pekan tersedia untuk inspeksi publik.
              </p>
              <div>
                <Link href="/kurikulum" className="editorial-link">
                  <span>Buka Katalog Interaktif 53 Mata Kuliah</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="hairline-grid-4">
            {FASE_KURIKULUM.map((f, idx) => (
              <article key={f.fase} className="stack-sm">
                <div className="flex-wrap-gap justify-between">
                  <span className="index-num">FASE 0{idx + 1}</span>
                  <span className="mono text-xs lead-muted">{f.semester}</span>
                </div>
                <p
                  className="serif"
                  style={{ fontSize: 'clamp(1.75rem, 1.3rem + 1vw, 2.35rem)', color: 'var(--band-ivory)', lineHeight: 1.1 }}
                >
                  {f.sks.split(' ')[0]} <span style={{ fontSize: '1rem', opacity: 0.72 }}>SKS</span>
                </p>
                <h3 style={{ fontSize: '1.15rem' }}>{f.fase}</h3>
                <p className="text-sm lead-muted">{f.fokus}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Magazine Spotlight: Riset, Publikasi & Pengabdian 2026 */}
      <section className="section defer-section">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Tridharma Perguruan Tinggi · 2026</span>
              <h2>Penelitian, Publikasi Ilmiah &amp; Pengabdian Masyarakat</h2>
            </div>
            <div className="stack-xs">
              <p className="text-sm text-secondary">
                Riset terapan di bidang Explainable AI, analitika akademik, literasi sains data masyarakat,
                dan kolaborasi ekosistem web terbuka bersama LPPM ITTS.
              </p>
              <div>
                <Link href="/riset-pkm" className="editorial-link">
                  <span>Telusuri Repositori Riset &amp; PkM</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="editorial-split-wide">
            <div className="editorial-list">
              {featuredWorks.map((item, idx) => (
                <article
                  key={item.id}
                  style={{
                    paddingBlock: '1.45rem',
                    borderBlockEnd: '1px solid var(--color-rule)',
                    display: 'grid',
                    gap: '0.45rem',
                  }}
                >
                  <div className="flex-wrap-gap justify-between">
                    <span className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                      0{idx + 1} · {item.category.toUpperCase()}
                    </span>
                    <span className="mono text-xs text-muted">{item.year}</span>
                  </div>
                  <h3 style={{ fontSize: '1.2rem' }}>{item.title}</h3>
                  <p className="text-sm text-secondary">{item.summary}</p>
                  <div className="flex-wrap-gap justify-between text-xs text-muted" style={{ marginBlockStart: '0.2rem' }}>
                    <span>{item.venue}</span>
                    {item.link && (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-xs"
                      >
                        <span>{item.link.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="stack-md">
              <figure className="editorial-figure">
                <div className="editorial-photo-wrap">
                  <img
                    src="/images/academic-colloquium.jpg"
                    alt="Ilustrasi ruang kolokium dan seminar penelitian akademik"
                    width={1408}
                    height={768}
                    className="editorial-photo"
                    loading="lazy"
                  />
                </div>
                <figcaption className="editorial-caption">
                  <span>02 / KOLOKIUM &amp; SEMINAR ILMIAH</span>
                  <span>LPPM ITTS · 2026</span>
                </figcaption>
              </figure>

              <div className="dossier-panel dossier-panel-brass">
                <span className="kicker">Keterbukaan Bukti Akreditasi</span>
                <h3>9 Kriteria LAM INFOKOM Terdokumentasi Publik</h3>
                <p className="text-sm text-secondary">
                  Asesor dan pemangku kepentingan dapat menelusuri tautan bukti LED/LKPS mulai dari VMTS,
                  SPMI PPEPP, 53 RPKPS, direktori dosen ber-NUPTK, hingga instrumen Tracer Study.
                </p>
                <div className="mono text-xs text-muted">
                  {LAM_INFOKOM_CRITERIA.map((c) => `K0${c.number}`).join(' · ')}
                </div>
                <div>
                  <Link href="/akreditasi" className="btn btn-ink btn-sm">
                    <span>Buka Portal Akreditasi</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Closing Band: PMB & Layanan */}
      <section className="section section-warm defer-section">
        <div className="container editorial-split">
          <div className="stack-sm">
            <span className="kicker">Penerimaan Mahasiswa Baru · BSD Serpong Utara</span>
            <h2>Mulai Perjalanan Akademik S1 Sistem Informasi di ITTS</h2>
            <p className="text-secondary">
              Tersedia jalur <strong>Kelas Reguler</strong> bagi lulusan SMA/SMK/MA serta{' '}
              <strong>Kelas Eksekutif / Karyawan</strong> bagi profesional industri yang ingin meraih
              gelar Sarjana Komputer (S.Kom.) dengan jadwal adaptif dan kurikulum OBE mutakhir.
            </p>
          </div>
          <div className="stack-md" style={{ justifyItems: 'start' }}>
            <div className="ledger-dl" style={{ inlineSize: '100%' }}>
              <div className="ledger-dl-row">
                <dt>Lokasi Kampus</dt>
                <dd>Komplek Komersial BSD Kav. 9, Serpong Utara, Tangerang Selatan</dd>
              </div>
              <div className="ledger-dl-row">
                <dt>Kontak Resmi PMB</dt>
                <dd>{SITE_INFO.telepon} · {SITE_INFO.pmbEmail}</dd>
              </div>
            </div>
            <div className="hero-actions">
              <a
                href={SITE_INFO.pmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Daftar di pmb.itts.ac.id</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href="/layanan" className="btn btn-outline">
                <span>Tracer Study, FAQ &amp; Kontak</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

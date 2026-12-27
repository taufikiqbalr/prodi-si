import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileText,
  FlaskConical,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  DRIVE_LINKS,
  FASE_KURIKULUM,
  PROFIL_LULUSAN,
  SITE_INFO,
} from '@/data/site';
import { RESEARCH_AND_PKM } from '@/data/research';
import { LAM_INFOKOM_CRITERIA } from '@/data/accreditation';

export default function HomePage() {
  const featuredWorks = RESEARCH_AND_PKM.slice(0, 3);

  return (
    <>
      {/* Above-the-fold Institutional Hero (NO content-visibility: auto here) */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="stack-md">
            <div className="flex-wrap-gap">
              <span className="badge badge-brand">
                <ShieldCheck size={14} aria-hidden="true" />
                Terakreditasi LAM INFOKOM · Menuju Unggul
              </span>
              <span className="badge badge-gold">Kurikulum OBE 2024 (Penyesuaian 2026)</span>
            </div>

            <h1 id="main-content" tabIndex={-1}>
              Program Studi S1 Sistem Informasi — Institut Teknologi Tangerang Selatan
            </h1>

            <p className="hero-lead">
              Memadukan rekayasa teknologi informasi, analitik data, arsitektur enterprise, dan tata kelola TI
              berwawasan technopreneur. Seluruh <strong>53 RPKPS mata kuliah</strong>, Buku Kurikulum OBE 2024,
              serta bukti kinerja <strong>9 Kriteria LAM INFOKOM</strong> dipublikasikan terbuka untuk mahasiswa,
              mitra industri, dan asesor.
            </p>

            <div className="hero-actions">
              <Link href="/kurikulum" className="btn btn-primary">
                <BookOpen size={17} aria-hidden="true" />
                <span>Eksplorasi Kurikulum &amp; 53 RPKPS</span>
              </Link>
              <Link href="/akreditasi" className="btn btn-secondary">
                <Award size={17} aria-hidden="true" />
                <span>Portal Akreditasi &amp; SPMI</span>
              </Link>
              <Link href="/layanan" className="btn btn-ghost">
                <span>PMB &amp; Tracer Study</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="hero-panel" aria-label="Ringkasan Identitas dan Kinerja Program Studi">
            <div className="hero-crest-row">
              <img
                src="/images/logo-itts.png"
                alt="Lambang Resmi Institut Teknologi Tangerang Selatan"
                width={68}
                height={68}
                fetchPriority="high"
                loading="eager"
              />
              <div>
                <p className="eyebrow">Fakultas Ilmu Komputer</p>
                <h2 style={{ fontSize: '1.15rem', marginBlockStart: '0.15rem' }}>
                  S1 Sistem Informasi ({SITE_INFO.kodeProdi})
                </h2>
                <p className="text-xs text-muted">
                  SK Akreditasi: <span className="mono">{SITE_INFO.akreditasiSK}</span>
                </p>
              </div>
            </div>

            <div className="hero-metrics">
              <div className="metric-tile">
                <span className="metric-value">147 SKS</span>
                <span className="metric-label">53 Mata Kuliah (123T / 24P)</span>
              </div>
              <div className="metric-tile">
                <span className="metric-value">100%</span>
                <span className="metric-label">53 RPKPS 16 Pekan Publik</span>
              </div>
              <div className="metric-tile">
                <span className="metric-value">6 PL · 12 CPL</span>
                <span className="metric-label">Standar IS2020 &amp; KKNI Lv. 6</span>
              </div>
              <div className="metric-tile">
                <span className="metric-value">≤ 20 SKS</span>
                <span className="metric-label">Patuh Permendiktisaintek 39/2025</span>
              </div>
            </div>

            <div className="flex-wrap-gap justify-between text-xs text-muted">
              <span>Kampus BSD Kav. 9, Serpong Utara</span>
              <a
                href={DRIVE_LINKS.bukuKurikulumPdf}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-brand-strong)', fontWeight: 700, textDecoration: 'none' }}
              >
                Unduh Buku Kurikulum PDF →
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Quick Access Strip */}
      <section className="section" style={{ paddingBlock: '1.75rem' }} aria-label="Akses Cepat Layanan Program Studi">
        <div className="container">
          <div className="quick-strip">
            <Link href="/kurikulum#katalog-mk" className="quick-link">
              <span className="icon-box"><BookOpen size={20} aria-hidden="true" /></span>
              <span>
                <strong style={{ display: 'block', fontSize: '0.9rem' }}>53 RPKPS Terbuka</strong>
                <span className="text-xs text-muted">Silabus 16 pekan &amp; PDF</span>
              </span>
            </Link>
            <Link href="/akreditasi" className="quick-link">
              <span className="icon-box"><ClipboardCheck size={20} aria-hidden="true" /></span>
              <span>
                <strong style={{ display: 'block', fontSize: '0.9rem' }}>9 Kriteria LAM INFOKOM</strong>
                <span className="text-xs text-muted">Matriks bukti LED/LKPS</span>
              </span>
            </Link>
            <Link href="/dosen" className="quick-link">
              <span className="icon-box"><Users size={20} aria-hidden="true" /></span>
              <span>
                <strong style={{ display: 'block', fontSize: '0.9rem' }}>Direktori Dosen</strong>
                <span className="text-xs text-muted">NUPTK &amp; 4 Kelompok Keahlian</span>
              </span>
            </Link>
            <Link href="/riset-pkm" className="quick-link">
              <span className="icon-box"><FlaskConical size={20} aria-hidden="true" /></span>
              <span>
                <strong style={{ display: 'block', fontSize: '0.9rem' }}>Riset &amp; PkM 2026</strong>
                <span className="text-xs text-muted">Publikasi SINTA &amp; Hilirisasi</span>
              </span>
            </Link>
            <Link href="/layanan#survei" className="quick-link">
              <span className="icon-box"><GraduationCap size={20} aria-hidden="true" /></span>
              <span>
                <strong style={{ display: 'block', fontSize: '0.9rem' }}>Tracer Study</strong>
                <span className="text-xs text-muted">Alumni &amp; Pengguna Lulusan</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Visi & Sambutan Kaprodi */}
      <section className="section section-tinted">
        <div className="container stack-lg">
          <figure className="quote-panel reveal-on-scroll">
            <span className="eyebrow">Visi Program Studi Sistem Informasi ITTS</span>
            <blockquote className="quote-serif">
              “{SITE_INFO.visi}”
            </blockquote>
            <figcaption className="text-sm text-secondary">
              Acuan resmi Buku Kurikulum 2024 (Penyesuaian 2026) — Fakultas Ilmu Komputer, Institut Teknologi Tangerang Selatan
            </figcaption>
          </figure>

          <div className="card-grid-2">
            <article className="card card-accent stack-sm reveal-on-scroll">
              <span className="eyebrow">Sambutan Ketua Program Studi</span>
              <h2>Menyiapkan Pemimpin Transformasi Digital yang Berintegritas</h2>
              <p className="text-secondary">
                Di tengah percepatan kecerdasan buatan dan transformasi organisasi, Program Studi S1 Sistem Informasi
                ITTS berkomitmen menyelenggarakan pendidikan berbasis <em>Outcome-Based Education (OBE)</em> yang
                transparan, terukur, dan relevan dengan kebutuhan industri BSD maupun nasional. Publikasi terbuka Buku
                Kurikulum 2024 Penyesuaian 2026 beserta 53 dokumen RPKPS adalah wujud budaya mutu kami menuju
                Akreditasi Unggul LAM INFOKOM.
              </p>
              <div className="flex-wrap-gap justify-between mt-sm">
                <div>
                  <strong style={{ display: 'block', color: 'var(--color-navy)' }}>{SITE_INFO.kaprodi}</strong>
                  <span className="text-xs text-muted">Ketua Program Studi Sistem Informasi · NUPTK 8740767668130322</span>
                </div>
                <Link href="/profil" className="btn btn-ghost btn-sm">
                  Profil &amp; VMTS →
                </Link>
              </div>
            </article>

            <article className="card stack-sm reveal-on-scroll">
              <span className="eyebrow">Ekosistem Teknologi ITTS</span>
              <h2>Dipimpin Praktisi &amp; Pakar Teknologi Nasional</h2>
              <p className="text-secondary">
                Bernaung di bawah Fakultas Ilmu Komputer Institut Teknologi Tangerang Selatan yang dipimpin Rektor{' '}
                <strong>{SITE_INFO.rektor}</strong>, mahasiswa Sistem Informasi belajar dalam ekosistem terbuka yang
                memadukan ketajaman bisnis, analitika data, sistem enterprise, open-source, keamanan informasi, dan
                kolaborasi komunitas teknologi seperti <em>WordPress Campus Connect</em> dan riset terapan LPPM.
              </p>
              <div className="flex-wrap-gap mt-sm">
                <span className="badge badge-brand">Kelas Reguler &amp; Eksekutif</span>
                <span className="badge">Kampus BSD City</span>
                <span className="badge">Open-Science &amp; OBE</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6 Profil Lulusan (CSS Subgrid aligned cards) */}
      <section className="section defer-section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header">
              <span className="eyebrow">Kompetensi &amp; Arah Karier</span>
              <h2>6 Profil Lulusan S1 Sistem Informasi (S.Kom.)</h2>
              <p className="text-secondary">
                Dirumuskan berdasarkan standar internasional IS2020, CC2020, KKNI Level 6, COBIT/ITIL, serta kebutuhan
                talenta digital kawasan industri Tangerang Selatan dan nasional.
              </p>
            </div>
            <Link href="/kemahasiswaan#karier" className="btn btn-secondary">
              Lihat Arah Profesi &amp; Sertifikasi →
            </Link>
          </div>

          <div className="subgrid-list">
            {PROFIL_LULUSAN.map((pl) => (
              <article key={pl.code} className="card subgrid-card reveal-on-scroll">
                <div className="stack-sm">
                  <div className="flex-wrap-gap justify-between">
                    <span className="code-chip">{pl.code}</span>
                    <span className="text-xs text-muted">{pl.acuan}</span>
                  </div>
                  <h3>{pl.title}</h3>
                </div>

                <p className="text-sm text-secondary">{pl.description}</p>

                <div className="flex-wrap-gap" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  {pl.roles.map((r) => (
                    <span key={r} className="badge">
                      {r}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Arsitektur Kurikulum OBE 4 Fase */}
      <section className="section section-tinted defer-section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header">
              <span className="eyebrow">Kurikulum 2024 · Penyesuaian 2026</span>
              <h2>Struktur 4 Fase Pembelajaran Berbasis Capaian (147 SKS)</h2>
              <p className="text-secondary">
                Telah diselaraskan dengan <strong>Permendiktisaintek No. 39 Tahun 2025</strong> (Semester 1 = 19 SKS,
                Semester 2 = 20 SKS) tanpa menambah beban studi dan lengkap dengan 53 dokumen RPKPS 16 pekan.
              </p>
            </div>
            <Link href="/kurikulum" className="btn btn-primary">
              Buka Katalog 53 MK &amp; RPKPS
            </Link>
          </div>

          <div className="card-grid-4">
            {FASE_KURIKULUM.map((f, idx) => (
              <article key={f.fase} className="card stack-sm reveal-on-scroll">
                <div className="flex-wrap-gap justify-between">
                  <span className="code-chip">Fase 0{idx + 1}</span>
                  <span className="badge badge-brand">{f.semester}</span>
                </div>
                <h3>{f.fase}</h3>
                <p className="metric-value" style={{ fontSize: '1.15rem', color: 'var(--color-brand-strong)' }}>
                  {f.sks}
                </p>
                <p className="text-sm text-secondary">{f.fokus}</p>
                <p className="text-xs text-muted" style={{ marginBlockStart: 'auto', paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  <CheckCircle2 size={13} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '0.3rem', color: 'var(--color-success)' }} />
                  {f.compliance}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sorotan Riset, PkM & Agenda 2026 */}
      <section className="section defer-section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header">
              <span className="eyebrow">Tridharma Perguruan Tinggi</span>
              <h2>Sorotan Riset, Publikasi &amp; Pengabdian Masyarakat 2026</h2>
              <p className="text-secondary">
                Karya penelitian dosen dan mahasiswa di bidang Explainable AI, analitika akademik, literasi data
                masyarakat, dan kolaborasi ekosistem web terbuka.
              </p>
            </div>
            <Link href="/riset-pkm" className="btn btn-secondary">
              Lihat Semua Riset &amp; PkM →
            </Link>
          </div>

          <div className="subgrid-list">
            {featuredWorks.map((item) => (
              <article key={item.id} className="card subgrid-card reveal-on-scroll">
                <div className="stack-sm">
                  <div className="flex-wrap-gap justify-between">
                    <span className="badge badge-brand">{item.category}</span>
                    <span className="mono text-xs text-muted">{item.year}</span>
                  </div>
                  <h3>{item.title}</h3>
                </div>

                <div className="stack-sm">
                  <p className="text-sm text-secondary">{item.summary}</p>
                  <p className="text-xs text-muted">
                    <strong>Venue / Skema:</strong> {item.venue}
                  </p>
                </div>

                <div className="flex-wrap-gap justify-between" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  <span className="text-xs text-muted">{item.cluster}</span>
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs"
                      style={{ color: 'var(--color-brand-strong)', fontWeight: 700, textDecoration: 'none' }}
                    >
                      {item.link.label} <ExternalLink size={12} aria-hidden="true" style={{ display: 'inline' }} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Transparansi 9 Kriteria LAM INFOKOM & Ajakan PMB */}
      <section className="section section-tinted defer-section">
        <div className="container">
          <div className="card-grid-2">
            <div className="card stack-md">
              <span className="eyebrow">Keterbukaan Informasi Akreditasi</span>
              <h2>Portal Bukti Publik 9 Kriteria LAM INFOKOM</h2>
              <p className="text-secondary">
                Menunjang asesmen berbasis bukti (<em>evidence-based assessment</em>) Instrumen Akreditasi LAM INFOKOM
                Versi 2.1, seluruh tautan indikator utama dari Kriteria 1 hingga Kriteria 9 tersedia terstruktur pada
                portal ini.
              </p>
              <div className="flex-wrap-gap">
                {LAM_INFOKOM_CRITERIA.map((c) => (
                  <span key={c.code} className="badge badge-success">
                    <CheckCircle2 size={12} aria-hidden="true" />
                    K{c.number}
                  </span>
                ))}
              </div>
              <div className="hero-actions">
                <Link href="/akreditasi" className="btn btn-primary">
                  <FileText size={16} aria-hidden="true" />
                  <span>Buka Matriks 9 Kriteria</span>
                </Link>
                <a
                  href={DRIVE_LINKS.rpkpsRootFolder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span>Repositori 53 RPKPS Drive</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="card stack-md" style={{ background: 'var(--color-surface-tint)' }}>
              <span className="eyebrow">Penerimaan Mahasiswa Baru (PMB)</span>
              <h2>Bergabung Menjadi Generasi Inovator Sistem Informasi ITTS</h2>
              <p className="text-secondary">
                Tersedia jalur <strong>Kelas Reguler</strong> dan <strong>Kelas Eksekutif / Karyawan</strong> di lokasi
                strategis Komplek Komersial BSD Kav. 9, Serpong Utara, Tangerang Selatan dengan kurikulum OBE mutakhir
                dan dukungan bimbingan karier.
              </p>
              <div className="stack-sm text-sm">
                <div className="flex-wrap-gap">
                  <Building2 size={16} aria-hidden="true" />
                  <span>Komplek Komersial BSD Kav. 9, Serpong Utara, Tangerang Selatan</span>
                </div>
                <div className="flex-wrap-gap">
                  <Award size={16} aria-hidden="true" />
                  <span>Gelar Lulusan: Sarjana Komputer (S.Kom.) · Akreditasi LAM INFOKOM</span>
                </div>
              </div>
              <div className="hero-actions">
                <a
                  href={SITE_INFO.pmbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Daftar Online di pmb.itts.ac.id</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <Link href="/layanan" className="btn btn-secondary">
                  Info Biaya, FAQ &amp; Konsultasi
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

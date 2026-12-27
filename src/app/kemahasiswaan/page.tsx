import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Briefcase, Compass, Handshake, Users } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import {
  CERTIFICATIONS,
  MBKM_PATHWAYS,
  PARTNERS,
  STUDENT_ECOSYSTEM,
} from '@/data/research';
import { PROFIL_LULUSAN, TRACER_INDICATORS } from '@/data/site';

export const metadata: Metadata = {
  title: 'Kemahasiswaan, Karier, MBKM & Kerja Sama',
  description:
    'Himpunan Mahasiswa Sistem Informasi (HMSI), kelompok studi mahasiswa, skema MBKM & Kerja Praktik, prospek karier & sertifikasi, mitra kerja sama, serta indikator Tracer Study ITTS.',
};

export default function KemahasiswaanPage() {
  return (
    <>
      <PageBanner
        crumb="Kemahasiswaan & Karier"
        eyebrow="Kriteria 2, 3 & 9 LAM INFOKOM"
        title="Kemahasiswaan, MBKM, Prospek Karier & Kerja Sama"
        description="Ekosistem pengembangan karakter, kepemimpinan HMSI, pembelajaran di luar program studi (MBKM), prospek karier global, jejaring mitra industri BSD, serta pelacakan lulusan (Tracer Study)."
        actions={
          <>
            <Link href="/layanan#survei" className="btn btn-primary">
              Isi Tracer Study / Survei Alumni
            </Link>
            <Link href="/kurikulum" className="btn btn-secondary">
              Lihat Kurikulum &amp; Kerja Praktik (SI250)
            </Link>
          </>
        }
      />

      {/* Ekosistem Kemahasiswaan */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Kehidupan Kampus &amp; Organisasi</span>
            <h2>HMSI, Kelompok Studi &amp; Inkubator Technopreneur</h2>
            <p className="text-secondary">
              Mahasiswa didorong aktif mengembangkan kepemimpinan, portofolio proyek nyata, serta partisipasi
              kompetisi nasional seperti GEMASTIK dan komunitas teknologi terbuka.
            </p>
          </div>

          <div className="card-grid-2">
            {STUDENT_ECOSYSTEM.map((org) => (
              <article key={org.name} className="card card-accent stack-sm">
                <span className="badge badge-brand" style={{ justifySelf: 'start' }}>
                  <Users size={13} aria-hidden="true" />
                  {org.type}
                </span>
                <h3>{org.name}</h3>
                <p className="text-sm text-secondary">{org.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MBKM & Pembelajaran di Luar Prodi */}
      <section className="section section-tinted defer-section" id="mbkm">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Bab 11 Buku Kurikulum · Pembelajaran di Luar Prodi</span>
            <h2>Skema MBKM, Kerja Praktik &amp; Konversi SKS OBE</h2>
            <p className="text-secondary">
              Seluruh kegiatan pembelajaran di luar program studi diekuivalensikan secara transparan terhadap CPL/CPMK
              dengan pendampingan dosen pembimbing dan monitoring mutu.
            </p>
          </div>

          <div className="subgrid-list">
            {MBKM_PATHWAYS.map((m) => (
              <article key={m.program} className="card subgrid-card">
                <div className="stack-sm">
                  <span className="badge badge-gold" style={{ justifySelf: 'start' }}>
                    <Compass size={13} aria-hidden="true" />
                    {m.sks}
                  </span>
                  <h3>{m.program}</h3>
                </div>
                <p className="text-sm text-secondary">{m.desc}</p>
                <p className="text-xs text-muted" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  Rekognisi &amp; konversi ditetapkan oleh Program Studi Sistem Informasi ITTS.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Prospek Karier & Sertifikasi */}
      <section className="section defer-section" id="karier">
        <div className="container stack-lg">
          <div className="section-header" style={{ marginBlockEnd: 0 }}>
            <span className="eyebrow">Arah Profesi &amp; Daya Saing Global</span>
            <h2>Prospek Karier Lulusan &amp; Sertifikasi Profesional</h2>
            <p className="text-secondary">
              Kurikulum 2024 mempersiapkan lulusan bergelar <strong>Sarjana Komputer (S.Kom.)</strong> untuk memasuki
              jalur profesi strategis serta mendukung perolehan sertifikasi internasional maupun BNSP.
            </p>
          </div>

          <div className="card-grid">
            {PROFIL_LULUSAN.map((pl) => (
              <article key={pl.code} className="card stack-sm">
                <div className="flex-wrap-gap justify-between">
                  <span className="code-chip">{pl.code}</span>
                  <Briefcase size={16} aria-hidden="true" style={{ color: 'var(--color-brand)' }} />
                </div>
                <h3>{pl.title}</h3>
                <div className="flex-wrap-gap">
                  {pl.roles.map((r) => (
                    <span key={r} className="badge badge-brand">
                      {r}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="card stack-md" style={{ background: 'var(--color-surface-tint)' }}>
            <div className="flex-wrap-gap">
              <Award size={20} aria-hidden="true" style={{ color: 'var(--color-brand-strong)' }} />
              <h3>Rekomendasi Sertifikasi &amp; Micro-Credential Pendukung</h3>
            </div>
            <div className="card-grid">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.name} className="card" style={{ padding: '0.85rem 1rem' }}>
                  <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--color-navy)' }}>
                    {cert.name}
                  </strong>
                  <span className="text-xs text-muted">{cert.track}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Kerja Sama & Mitra */}
      <section className="section section-tinted defer-section" id="kerja-sama">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Kriteria 2 · Kolaborasi Eksternal</span>
            <h2>Jejaring Kerja Sama Industri, Komunitas &amp; Asosiasi</h2>
          </div>

          <div className="card-grid">
            {PARTNERS.map((p) => (
              <article key={p.name} className="card stack-sm">
                <span className="icon-box">
                  <Handshake size={20} aria-hidden="true" />
                </span>
                <h3>{p.name}</h3>
                <p className="text-sm text-secondary">{p.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tracer Study */}
      <section className="section defer-section" id="tracer-study">
        <div className="container stack-md">
          <div className="section-header-row">
            <div className="section-header">
              <span className="eyebrow">Kriteria 9 · Luaran &amp; Pelacakan Lulusan</span>
              <h2>9 Indikator Resmi Tracer Study &amp; Umpan Balik Pengguna</h2>
              <p className="text-secondary">
                Digunakan sebagai dasar evaluasi kurikulum berbasis data untuk menjaga relevansi kompetensi lulusan
                (Tabel 2.8 Buku Kurikulum 2024).
              </p>
            </div>
            <Link href="/layanan#survei" className="btn btn-primary">
              Buka Formulir Tracer Study →
            </Link>
          </div>

          <div className="card-grid">
            {TRACER_INDICATORS.map((t) => (
              <article key={t.no} className="card stack-sm">
                <span className="code-chip" style={{ justifySelf: 'start' }}>IND-{t.no}</span>
                <h3>{t.indikator}</h3>
                <p className="text-sm text-secondary">{t.uraian}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

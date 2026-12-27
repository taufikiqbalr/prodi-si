import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
        title="Kemahasiswaan, MBKM, Karier & Kerja Sama"
        description="Ekosistem pembinaan karakter, kepemimpinan HMSI, pembelajaran di luar program studi (MBKM), prospek karier global, jejaring mitra industri BSD, serta pelacakan lulusan (Tracer Study)."
        actions={
          <>
            <Link href="/layanan#survei" className="btn btn-primary btn-sm">
              <span>Isi Tracer Study</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/kurikulum" className="btn btn-outline btn-sm">
              Kerja Praktik (SI250)
            </Link>
          </>
        }
      />

      {/* Ekosistem Kemahasiswaan + Campus Commons Photo */}
      <section className="section">
        <div className="container stack-lg">
          <div className="editorial-split">
            <figure className="editorial-figure">
              <div className="editorial-photo-wrap">
                <img
                  src="/images/campus-commons.jpg"
                  alt="Ilustrasi ruang kolaborasi dan perpustakaan akademik mahasiswa"
                  width={1408}
                  height={768}
                  className="editorial-photo"
                  loading="lazy"
                />
              </div>
              <figcaption className="editorial-caption">
                <span>KOMUNITAS &amp; RUANG BELAJAR MAHASISWA</span>
                <span>ILUSTRASI EDITORIAL</span>
              </figcaption>
            </figure>

            <div className="stack-sm">
              <span className="kicker">Kehidupan Kampus &amp; Organisasi</span>
              <h2>HMSI, Kelompok Studi &amp; Inkubator Technopreneur</h2>
              <p className="text-secondary">
                Mahasiswa Sistem Informasi ITTS dibina melalui organisasi kemahasiswaan, kelompok studi
                berbasis proyek, kompetisi ilmiah nasional (seperti GEMASTIK), serta kolaborasi komunitas
                teknologi terbuka di Tangerang Selatan.
              </p>
            </div>
          </div>

          <div className="hairline-grid-2">
            {STUDENT_ECOSYSTEM.map((org, idx) => (
              <article key={org.name} className="stack-xs">
                <div className="flex-wrap-gap justify-between">
                  <span className="index-num">0{idx + 1}</span>
                  <span className="mono text-xs text-muted">{org.type.toUpperCase()}</span>
                </div>
                <h3>{org.name}</h3>
                <p className="text-sm text-secondary">{org.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MBKM (Deep Navy Monumental Band) */}
      <section className="section band-ink defer-section" id="mbkm">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Bab 11 Buku Kurikulum · Pembelajaran di Luar Prodi</span>
              <h2>Skema MBKM, Kerja Praktik &amp; Rekognisi SKS OBE</h2>
            </div>
            <p className="text-sm lead-muted">
              Seluruh kegiatan pembelajaran luar prodi diekuivalensikan secara transparan terhadap CPL
              dan CPMK dengan pendampingan dosen pembimbing serta evaluasi mutu prodi.
            </p>
          </div>

          <div className="hairline-grid-4">
            {MBKM_PATHWAYS.map((m, i) => (
              <article key={m.program} className="stack-sm">
                <span className="index-num">JALUR 0{i + 1} · {m.sks}</span>
                <h3 style={{ fontSize: '1.15rem' }}>{m.program}</h3>
                <p className="text-sm lead-muted">{m.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Prospek Karier & Sertifikasi */}
      <section className="section defer-section" id="karier">
        <div className="container stack-lg">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Arah Profesi &amp; Sertifikasi</span>
              <h2>Prospek Karier Lulusan (S.Kom.) &amp; Micro-Credential</h2>
            </div>
            <p className="text-sm text-secondary">
              Kurikulum 2024 menyiapkan lulusan untuk jalur profesi strategis dan selaras dengan
              sertifikasi kompetensi internasional maupun BNSP.
            </p>
          </div>

          <div className="hairline-grid-3">
            {PROFIL_LULUSAN.map((pl) => (
              <article key={pl.code} className="stack-xs">
                <span className="index-num">{pl.code}</span>
                <h3 style={{ fontSize: '1.12rem' }}>{pl.title}</h3>
                <p className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                  {pl.roles.join(' / ')}
                </p>
              </article>
            ))}
          </div>

          <div className="dossier-panel dossier-panel-brass">
            <span className="kicker">Penguatan Daya Saing Lulusan</span>
            <h3>Rekomendasi Sertifikasi Profesional Pendukung</h3>
            <dl className="ledger-dl">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.name} className="ledger-dl-row">
                  <dt>{cert.track}</dt>
                  <dd>{cert.name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Kerja Sama */}
      <section className="section section-paper-alt defer-section" id="kerja-sama">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Kriteria 2 · Kolaborasi Eksternal</span>
              <h2>Jejaring Kerja Sama Industri, Komunitas &amp; Asosiasi</h2>
            </div>
            <p className="text-sm text-secondary">
              Mendukung pembelajaran berbasis praktik nyata, narasumber industri, penempatan magang, dan
              hilirisasi pengabdian masyarakat.
            </p>
          </div>

          <div className="hairline-grid-3">
            {PARTNERS.map((p, i) => (
              <article key={p.name} className="stack-xs">
                <span className="index-num">M0{i + 1}</span>
                <h3 style={{ fontSize: '1.12rem' }}>{p.name}</h3>
                <p className="text-sm text-secondary">{p.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9 Indikator Tracer Study */}
      <section className="section defer-section" id="tracer-study">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Kriteria 9 · Tabel 2.8 Buku Kurikulum</span>
              <h2>Sembilan Indikator Resmi Tracer Study</h2>
            </div>
            <div className="stack-xs">
              <p className="text-sm text-secondary">
                Digunakan sebagai dasar evaluasi kurikulum berbasis data dari alumni dan pengguna lulusan.
              </p>
              <div>
                <Link href="/layanan#survei" className="editorial-link">
                  <span>Buka Formulir Tracer Study Daring</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="hairline-grid-3">
            {TRACER_INDICATORS.map((t) => (
              <article key={t.no} className="stack-xs">
                <span className="index-num">IND-{t.no}</span>
                <h3 style={{ fontSize: '1.1rem' }}>{t.indikator}</h3>
                <p className="text-sm text-secondary">{t.uraian}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBanner } from '@/components/PageBanner';
import { LecturerDirectory } from '@/components/LecturerDirectory';
import { EXPERTISE_GROUPS } from '@/data/lecturers';

export const metadata: Metadata = {
  title: 'Direktori Dosen & Kelompok Keahlian',
  description:
    'Profil dosen tetap Program Studi S1 Sistem Informasi ITTS lengkap dengan NUPTK, 4 Kelompok Keahlian, bidang riset, dan mata kuliah ampu.',
};

export default function DosenPage() {
  return (
    <>
      <PageBanner
        crumb="Dosen & Kelompok Keahlian"
        eyebrow="Kriteria 4 LAM INFOKOM · Sumber Daya Manusia"
        title="Direktori Dosen & Kelompok Keahlian"
        description="Program Studi S1 Sistem Informasi ITTS didukung tim dosen tetap berkualifikasi S2/S3 dengan NUPTK terdaftar PDDikti, terbagi ke dalam 4 Kelompok Keahlian yang terintegrasi dengan Kurikulum OBE 2024 dan peta jalan riset LPPM."
        actions={
          <Link href="/riset-pkm" className="btn btn-primary">
            Lihat Portofolio Riset &amp; PkM Dosen →
          </Link>
        }
      />

      {/* 4 Kelompok Keahlian */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Klaster Kepakaran</span>
            <h2>4 Kelompok Keahlian (KK) Sistem Informasi ITTS</h2>
            <p className="text-secondary">
              Pengelompokan kepakaran dosen selaras dengan 6 Profil Lulusan dan 20 Bahan Kajian Kurikulum 2024.
            </p>
          </div>

          <div className="subgrid-list">
            {EXPERTISE_GROUPS.map((g, i) => (
              <article key={g.id} className="card subgrid-card">
                <div className="stack-sm">
                  <span className="code-chip" style={{ justifySelf: 'start' }}>KK-0{i + 1}</span>
                  <h3>{g.title}</h3>
                </div>
                <p className="text-sm text-secondary">{g.focus}</p>
                <div className="text-xs text-muted" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  <strong>Kode MK Terkait:</strong> <span className="mono">{g.relatedCourses.join(', ')}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Direktori Interaktif */}
      <section className="section defer-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Direktori Publik</span>
            <h2>Daftar Dosen Tetap Prodi SI &amp; Pimpinan Fakultas</h2>
            <p className="text-secondary">
              Gunakan pencarian atau filter Kelompok Keahlian untuk menelusuri profil dosen, nomor NUPTK resmi,
              kepakaran, dan mata kuliah yang diampu.
            </p>
          </div>
          <LecturerDirectory />
        </div>
      </section>
    </>
  );
}

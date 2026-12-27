import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
        title="Staf Pengajar & Kelompok Keahlian"
        description="Program Studi S1 Sistem Informasi ITTS didukung dosen tetap berkualifikasi S2/S3 dengan NUPTK terdaftar pada PDDikti, terbagi ke dalam empat Kelompok Keahlian yang terintegrasi dengan Kurikulum OBE 2024 dan peta jalan riset LPPM."
        actions={
          <Link href="/riset-pkm" className="btn btn-primary btn-sm">
            <span>Portofolio Riset &amp; PkM</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        }
      />

      {/* 4 Kelompok Keahlian */}
      <section className="section section-paper-alt">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Klaster Kepakaran</span>
              <h2>Empat Kelompok Keahlian Sistem Informasi</h2>
            </div>
            <p className="text-sm text-secondary">
              Pengelompokan keilmuan dosen selaras dengan 6 Profil Lulusan dan 20 Bahan Kajian untuk
              menjamin kualitas pengajaran, penelitian, dan bimbingan Tugas Akhir.
            </p>
          </div>

          <div className="hairline-grid-4">
            {EXPERTISE_GROUPS.map((g, i) => (
              <article key={g.id} className="stack-sm">
                <span className="index-num">KK-0{i + 1}</span>
                <h3 style={{ fontSize: '1.15rem' }}>{g.title}</h3>
                <p className="text-sm text-secondary">{g.focus}</p>
                <p className="mono text-xs text-muted" style={{ marginBlockStart: 'auto' }}>
                  {g.relatedCourses.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Direktori Interaktif */}
      <section className="section defer-section">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Direktori Publik · PDDikti ITTS</span>
              <h2>Daftar Dosen Prodi SI &amp; Pimpinan Fakultas</h2>
            </div>
            <p className="text-sm text-secondary">
              Telusuri profil pengajar berdasarkan Kelompok Keahlian, homebase, nomor NUPTK resmi,
              maupun kode mata kuliah yang diampu.
            </p>
          </div>
          <LecturerDirectory />
        </div>
      </section>
    </>
  );
}

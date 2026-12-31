import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { LecturerDirectory } from '@/components/LecturerDirectory';
import { COURSES } from '@/data/courses';
import { EXPERTISE_GROUPS, LECTURERS } from '@/data/lecturers';
import { RESEARCH_AND_PKM } from '@/data/research';

export const metadata: Metadata = {
  title: 'Direktori Dosen & Kelompok Keahlian',
  description:
    'Cari dosen Sistem Informasi ITTS berdasarkan nama, bidang keahlian, atau mata kuliah. Lihat profil pengajar dan temukan riset mereka.',
};

export default function DosenPage() {
  const courses = Object.fromEntries(COURSES.map(({ kode, nama }) => [kode, nama]));
  const researchers = LECTURERS.filter(({ name }) =>
    RESEARCH_AND_PKM.some(({ authors }) => authors.includes(name)),
  ).map(({ id }) => id);

  return (
    <>
      <PageBanner
        crumb="Dosen"
        eyebrow="Sistem Informasi ITTS"
        title="Direktori dosen"
        description="Kenali para pengajar, temukan dosen yang menekuni topik pilihanmu, atau buka rencana perkuliahan dari profil mereka."
        actions={
          <>
            <a href="#keahlian" className="btn btn-outline btn-sm">
              Kelompok keahlian
              <ArrowDown size={14} aria-hidden="true" />
            </a>
            <Link href="/riset-pkm" className="editorial-link">
              Riset &amp; PkM
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="section" id="direktori" aria-label="Dosen dan pimpinan fakultas">
        <div className="container">
          <LecturerDirectory courses={courses} researchers={researchers} />
        </div>
      </section>

      <section className="section section-paper-alt" id="keahlian">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Bidang kajian</span>
              <h2>Kelompok keahlian</h2>
            </div>
            <p className="text-sm text-secondary">
              Pilih bidang yang menarik perhatianmu untuk melihat dosen yang mengajar atau meneliti topik tersebut.
            </p>
          </div>

          <div className="hairline-grid-4">
            {EXPERTISE_GROUPS.map((group, index) => (
              <article key={group.id} className="stack-sm">
                <span className="index-num">0{index + 1}</span>
                <h3 style={{ fontSize: '1.15rem' }}>{group.title}</h3>
                <p className="text-sm text-secondary">{group.focus}</p>
                <p className="mono text-xs text-muted">{group.relatedCourses.join(' · ')}</p>
                <div style={{ marginBlockStart: 'auto' }}>
                  <Link
                    href={`/dosen?kelompok=${index + 1}#direktori`}
                    className="editorial-link"
                    aria-label={`Lihat dosen ${group.title}`}
                  >
                    Lihat dosen
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

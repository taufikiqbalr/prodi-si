import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { CurriculumExplorer } from '@/components/CurriculumExplorer';
import {
  BAHAN_KAJIAN,
  CPL_LIST,
  DRIVE_LINKS,
  FASE_KURIKULUM,
} from '@/data/site';
import { SEMESTER_SUMMARY } from '@/data/courses';

export const metadata: Metadata = {
  title: 'Kurikulum dan mata kuliah',
  description:
    'Jelajahi 53 mata kuliah S1 Sistem Informasi ITTS. Temukan prasyarat, jumlah SKS, rencana belajar mingguan, dan bobot penilaian di setiap semester.',
};

export default function KurikulumPage() {
  return (
    <>
      <PageBanner
        crumb="Kurikulum"
        eyebrow="Kurikulum 2024 · Penyesuaian 2026"
        title="Kurikulum Sistem Informasi"
        description="Selama delapan semester, mahasiswa menempuh 53 mata kuliah dengan total 147 SKS. Porsinya terdiri dari 123 SKS teori dan 24 SKS praktikum."
        actions={
          <>
            <a
              href={DRIVE_LINKS.bukuKurikulumPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>Buku kurikulum (PDF)</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="#struktur" className="btn btn-outline btn-sm">Tahapan studi</a>
          </>
        }
      />

      <section className="section" id="katalog-mk" aria-labelledby="judul-katalog">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Rencana perkuliahan</span>
              <h2 id="judul-katalog">Daftar mata kuliah</h2>
            </div>
            <p className="text-sm text-secondary">
              Pilih silabus untuk melihat materi tiap pekan, capaian pembelajaran, bobot penilaian,
              dan referensi kuliah.
            </p>
          </div>
          <CurriculumExplorer />
        </div>
      </section>

      <section className="section band-ink" id="struktur">
        <div className="container stack-lg">
          <div className="flex-wrap-gap justify-between">
            <h2>Tahapan studi</h2>
            <a
              href={DRIVE_LINKS.rpkpsRootFolder}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-ivory btn-sm"
            >
              <span>Semua dokumen RPKPS</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className="hairline-grid-4">
            {FASE_KURIKULUM.map((f, i) => (
              <article key={f.fase} className="stack-xs">
                <div className="flex-wrap-gap justify-between">
                  <span className="index-num">FASE 0{i + 1}</span>
                  <span className="mono text-xs lead-muted">{f.semester}</span>
                </div>
                <p
                  className="serif"
                  style={{ fontSize: 'clamp(1.6rem, 1.25rem + 0.9vw, 2.2rem)', color: 'var(--band-ivory)', lineHeight: 1.15 }}
                >
                  {f.sks.split(' ')[0]} <span style={{ fontSize: '0.95rem', opacity: 0.72 }}>SKS</span>
                </p>
                <h3 style={{ fontSize: '1.15rem' }}>{f.fase}</h3>
                <p className="text-sm lead-muted">{f.fokus}</p>
              </article>
            ))}
          </div>

          <div
            style={{
              paddingBlockStart: '1.25rem',
              borderBlockStart: '1px solid var(--band-rule)',
              display: 'grid',
              gap: '0.85rem',
            }}
          >
            <h3>Folder RPKPS per semester (PDF)</h3>
            <div className="flex-wrap-gap">
              {SEMESTER_SUMMARY.map((s) => (
                <a
                  key={s.semester}
                  href={DRIVE_LINKS.semesterFolders[s.semester].pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-ivory btn-sm"
                >
                  <span>
                    Semester {s.semester} · {s.sksTotal} SKS
                  </span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12 CPL */}
      <section className="section section-paper-alt defer-section" id="cpl">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Kurikulum berbasis capaian (OBE)</span>
              <h2>Capaian pembelajaran lulusan</h2>
            </div>
            <p className="text-sm text-secondary">
              Gunakan kode CPL pada filter mata kuliah untuk menemukan kelas yang melatih
              kemampuan tertentu.
            </p>
          </div>

          <div className="hairline-grid-3">
            {CPL_LIST.map((item) => (
              <article key={item.code} className="stack-xs">
                <div className="flex-wrap-gap justify-between">
                  <span className="index-num">{item.code}</span>
                  <span className="mono text-xs text-muted">{item.aspek}</span>
                </div>
                <p className="text-sm text-secondary">{item.description}</p>
                <p className="mono text-xs text-muted" style={{ marginBlockStart: 'auto', paddingBlockStart: '0.4rem' }}>
                  Acuan: {item.referensi}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 20 Bahan Kajian */}
      <section className="section defer-section" id="bahan-kajian">
        <div className="container stack-md">
          <div className="editorial-head" style={{ marginBlockEnd: '0.75rem' }}>
            <div className="stack-xs">
              <span className="kicker">Bidang keilmuan</span>
              <h2>Bahan kajian</h2>
            </div>
            <p className="text-sm text-secondary">
              Dua puluh bahan kajian ini menjadi dasar penyusunan mata kuliah Sistem Informasi.
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="bk-table-caption"
            className="table-wrapper"
          >
            <table className="data-table stack-mobile">
              <caption id="bk-table-caption">
                Daftar 20 Bahan Kajian Kurikulum 2024 S1 Sistem Informasi ITTS
              </caption>
              <thead>
                <tr>
                  <th scope="col">Kode</th>
                  <th scope="col">Bahan Kajian</th>
                  <th scope="col">Kategori</th>
                  <th scope="col">Deskripsi</th>
                  <th scope="col">Acuan</th>
                </tr>
              </thead>
              <tbody>
                {BAHAN_KAJIAN.map((bk) => (
                  <tr key={bk.code}>
                    <th scope="row" className="mono" style={{ color: 'var(--color-teal-strong)' }}>
                      {bk.code}
                    </th>
                    <td data-label="Bahan Kajian">
                      <strong className="serif" style={{ fontSize: '1rem' }}>{bk.name}</strong>
                    </td>
                    <td data-label="Kategori" className="mono text-xs">
                      {bk.kategori}
                    </td>
                    <td data-label="Deskripsi" className="text-sm text-secondary">
                      {bk.description}
                    </td>
                    <td data-label="Acuan" className="mono text-xs text-muted">
                      {bk.acuan}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

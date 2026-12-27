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
  title: 'Kurikulum OBE 2024 (Rev. 2026) & 53 RPKPS',
  description:
    'Katalog interaktif 53 mata kuliah (147 SKS) lengkap dengan silabus RPKPS 16 pekan, 12 CPL, 20 Bahan Kajian, bobot penilaian OBE, dan unduhan resmi Google Drive Prodi S1 Sistem Informasi ITTS.',
};

export default function KurikulumPage() {
  return (
    <>
      <PageBanner
        crumb="Kurikulum & RPKPS"
        eyebrow="Kriteria 6 LAM INFOKOM · Outcome-Based Education (OBE)"
        title="Kurikulum 2024 (Penyesuaian 2026) & Katalog 53 RPKPS"
        description="Struktur 147 SKS (53 mata kuliah: 123 SKS Teori & 24 SKS Praktikum) berbasis IS2020, CC2020, dan KKNI Level 6 yang diselaraskan penuh dengan Permendiktisaintek No. 39 Tahun 2025 (Semester 1 = 19 SKS, Semester 2 = 20 SKS)."
        actions={
          <>
            <a
              href={DRIVE_LINKS.bukuKurikulumPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>Buku Kurikulum PDF</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={DRIVE_LINKS.rpkpsRootFolder}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <span>Repositori 53 RPKPS Drive</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </>
        }
      />

      {/* Ringkasan 4 Fase & Distribusi SKS */}
      <section className="section band-ink">
        <div className="container stack-lg">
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
                <h2 style={{ fontSize: '1.15rem' }}>{f.fase}</h2>
                <p className="text-xs lead-muted">{f.fokus}</p>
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
            <span className="mono text-xs" style={{ color: 'oklch(0.8 0.095 80)' }}>
              UNDUHAN LANGSUNG FOLDER RPKPS PDF PER SEMESTER (GOOGLE DRIVE RESMI · 53 DOCX + 53 PDF TERVERIFIKASI)
            </span>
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
                    Smt {s.semester} ({s.count} MK · {s.sksTotal} SKS)
                  </span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Katalog Interaktif 53 MK + Modal RPKPS */}
      <section className="section" id="katalog-mk">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Registrar Katalog · 53 Mata Kuliah</span>
              <h2>Sebaran Mata Kuliah &amp; Inspektor RPKPS 16 Pekan</h2>
            </div>
            <p className="text-sm text-secondary">
              Saring berdasarkan semester, capaian pembelajaran (CPL), praktikum, atau topik materi. Klik{' '}
              <strong>Detail RPKPS</strong> untuk membuka lembar silabus 16 pekan lengkap.
            </p>
          </div>
          <CurriculumExplorer />
        </div>
      </section>

      {/* 12 CPL */}
      <section className="section section-paper-alt defer-section" id="cpl">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Capaian Pembelajaran Lulusan · Tabel 5.7</span>
              <h2>Dua Belas Capaian Pembelajaran Lulusan (CPL)</h2>
            </div>
            <p className="text-sm text-secondary">
              Mencakup dimensi Sikap, Pengetahuan, Keterampilan Umum, dan Keterampilan Khusus berbasis
              SN-Dikti, IS2020, CC2020, COBIT/ITIL, serta University Value PRIMA.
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
              <span className="kicker">Body of Knowledge · Tabel 6.1</span>
              <h2>Dua Puluh Bahan Kajian Sistem Informasi</h2>
            </div>
            <p className="text-sm text-secondary">
              Fondasi keilmuan utama dan pendukung yang dipetakan merata pada seluruh 53 mata kuliah.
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

import type { Metadata } from 'next';
import { CheckCircle2, ExternalLink, FileDown } from 'lucide-react';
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
        title="Kurikulum 2024 (Penyesuaian 2026) & Portal 53 RPKPS"
        description="Struktur kurikulum 147 SKS (53 mata kuliah: 123 SKS Teori & 24 SKS Praktikum) yang dirancang mengacu IS2020, CC2020, KKNI Level 6, serta telah disesuaikan penuh terhadap Permendiktisaintek No. 39 Tahun 2025 (maksimal 20 SKS/semester pada tahun pertama)."
        actions={
          <>
            <a
              href={DRIVE_LINKS.bukuKurikulumPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FileDown size={16} aria-hidden="true" />
              <span>Unduh Buku Kurikulum PDF</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={DRIVE_LINKS.rpkpsRootFolder}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <span>Repositori 53 RPKPS (DOCX/PDF)</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </>
        }
      />

      {/* Ringkasan Kepatuhan SKS & 4 Fase */}
      <section className="section section-tinted">
        <div className="container stack-lg">
          <div className="card-grid-4">
            <div className="metric-tile" style={{ backgroundColor: 'var(--color-surface)' }}>
              <span className="metric-value">53 MK</span>
              <span className="metric-label">100% RPKPS 16 Pekan Terpublikasi</span>
            </div>
            <div className="metric-tile" style={{ backgroundColor: 'var(--color-surface)' }}>
              <span className="metric-value">147 SKS</span>
              <span className="metric-label">123 SKS Teori · 24 SKS Praktikum</span>
            </div>
            <div className="metric-tile" style={{ backgroundColor: 'var(--color-surface)' }}>
              <span className="metric-value">19 &amp; 20 SKS</span>
              <span className="metric-label">Smt 1 &amp; Smt 2 (Permendiktisaintek 39/2025)</span>
            </div>
            <div className="metric-tile" style={{ backgroundColor: 'var(--color-surface)' }}>
              <span className="metric-value">55% / 85%</span>
              <span className="metric-label">Ambang Batas Kelulusan Mhs / Kelas</span>
            </div>
          </div>

          <div className="card-grid-4">
            {FASE_KURIKULUM.map((f, i) => (
              <article key={f.fase} className="card stack-sm">
                <div className="flex-wrap-gap justify-between">
                  <span className="code-chip">Fase 0{i + 1}</span>
                  <span className="badge badge-brand">{f.semester}</span>
                </div>
                <h3>{f.fase}</h3>
                <p className="mono text-sm" style={{ fontWeight: 750, color: 'var(--color-brand-strong)' }}>
                  {f.sks}
                </p>
                <p className="text-sm text-secondary">{f.fokus}</p>
              </article>
            ))}
          </div>

          {/* Tautan Cepat Folder RPKPS per Semester */}
          <div className="card stack-sm">
            <div className="flex-wrap-gap justify-between">
              <div>
                <h3>Tautan Langsung Folder RPKPS Resmi per Semester (Google Drive)</h3>
                <p className="text-sm text-secondary">
                  Setiap folder memuat berkas RPKPS format <code>.docx</code> (editable) dan subfolder <code>PDF/</code>{' '}
                  siap cetak yang telah diaudit otomatis.
                </p>
              </div>
              <span className="badge badge-success">
                <CheckCircle2 size={13} aria-hidden="true" />
                53 DOCX + 53 PDF Terverifikasi
              </span>
            </div>
            <div className="pill-group mt-sm">
              {SEMESTER_SUMMARY.map((s) => (
                <a
                  key={s.semester}
                  href={DRIVE_LINKS.semesterFolders[s.semester].pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <span>Semester {s.semester} ({s.count} MK · {s.sksTotal} SKS)</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Katalog Interaktif 53 MK + Modal RPKPS */}
      <section className="section" id="katalog-mk">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Katalog Interaktif Mata Kuliah &amp; Silabus</span>
            <h2>Sebaran 53 Mata Kuliah &amp; Inspektor RPKPS 16 Pekan</h2>
            <p className="text-secondary">
              Saring berdasarkan semester, CPL, atau kata kunci topik. Klik tombol <strong>Detail RPKPS</strong> pada
              mata kuliah mana pun untuk membuka silabus lengkap 16 pekan, CPMK, bobot asesmen OBE, dan referensi APA 7th.
            </p>
          </div>
          <CurriculumExplorer />
        </div>
      </section>

      {/* 12 CPL */}
      <section className="section section-tinted defer-section" id="cpl">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Capaian Pembelajaran Lulusan (Tabel 5.7)</span>
            <h2>12 Capaian Pembelajaran Lulusan (CPL) Program Studi</h2>
            <p className="text-secondary">
              Rumusan kompetensi lulusan mencakup aspek Sikap, Pengetahuan, Keterampilan Umum, dan Keterampilan Khusus
              berbasis SN-Dikti, IS2020, CC2020, COBIT/ITIL, serta University Value PRIMA.
            </p>
          </div>

          <div className="subgrid-list">
            {CPL_LIST.map((item) => (
              <article key={item.code} className="card subgrid-card">
                <div className="flex-wrap-gap justify-between">
                  <span className="code-chip">{item.code}</span>
                  <span className="badge badge-brand">{item.aspek}</span>
                </div>
                <p className="text-sm text-secondary">{item.description}</p>
                <p className="text-xs text-muted" style={{ paddingBlockStart: '0.45rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  <strong>Acuan:</strong> {item.referensi}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 20 Bahan Kajian */}
      <section className="section defer-section" id="bahan-kajian">
        <div className="container stack-md">
          <div className="section-header" style={{ marginBlockEnd: 0 }}>
            <span className="eyebrow">Body of Knowledge (Tabel 6.1)</span>
            <h2>20 Bahan Kajian Keilmuan Sistem Informasi</h2>
            <p className="text-secondary">
              Fondasi materi keilmuan yang dipetakan ke seluruh 53 mata kuliah untuk menjamin kedalaman teoretis dan
              keterampilan praktis.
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
                  <th scope="col">Deskripsi Singkat</th>
                  <th scope="col">Acuan</th>
                </tr>
              </thead>
              <tbody>
                {BAHAN_KAJIAN.map((bk) => (
                  <tr key={bk.code}>
                    <th scope="row" className="mono">
                      <span className="code-chip">{bk.code}</span>
                    </th>
                    <td data-label="Bahan Kajian">
                      <strong style={{ color: 'var(--color-navy)' }}>{bk.name}</strong>
                    </td>
                    <td data-label="Kategori">
                      <span className="badge">{bk.kategori}</span>
                    </td>
                    <td data-label="Deskripsi" className="text-sm text-secondary">
                      {bk.description}
                    </td>
                    <td data-label="Acuan" className="text-xs text-muted">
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

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { AccordionGroup, type AccordionEntry } from '@/components/AccordionGroup';
import {
  LAM_INFOKOM_CRITERIA,
  PPEPP_CYCLE,
  PUBLIC_DOCUMENTS,
} from '@/data/accreditation';
import { BASELINE_MAHASISWA, DRIVE_LINKS, SITE_INFO } from '@/data/site';

export const metadata: Metadata = {
  title: 'Akreditasi LAM INFOKOM & Penjaminan Mutu (SPMI)',
  description:
    'Portal transparansi 9 Kriteria LAM INFOKOM Instrumen 2.1, SK Akreditasi, SPMI siklus PPEPP, data baseline LKPS, dan pusat unduhan dokumen publik Prodi S1 Sistem Informasi ITTS.',
};

export default function AkreditasiPage() {
  const criteriaAccordion: AccordionEntry[] = LAM_INFOKOM_CRITERIA.map((c, index) => ({
    id: `kriteria-${c.number}`,
    defaultOpen: index === 0 || index === 5,
    summary: (
      <span className="flex-wrap-gap justify-between" style={{ inlineSize: '100%' }}>
        <span>
          <span className="index-num" style={{ marginInlineEnd: '0.75rem' }}>
            K0{c.number}
          </span>
          {c.title}
        </span>
        <span className="meta-tag meta-tag-teal">{c.status}</span>
      </span>
    ),
    content: (
      <div className="stack-sm">
        <p className="text-sm">{c.summary}</p>
        <ul className="stack-xs text-sm" style={{ paddingInlineStart: '1.15rem' }}>
          {c.keyIndicators.map((ind) => (
            <li key={ind}>{ind}</li>
          ))}
        </ul>
        <div className="flex-wrap-gap" style={{ paddingBlockStart: '0.35rem', gap: '1rem' }}>
          {c.publicEvidence.map((ev) =>
            ev.external ? (
              <a
                key={ev.label}
                href={ev.href}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs"
              >
                <span>{ev.label}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ) : (
              <Link key={ev.label} href={ev.href} className="editorial-link text-xs">
                <span>{ev.label}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            )
          )}
        </div>
      </div>
    ),
  }));

  return (
    <>
      <PageBanner
        crumb="Akreditasi & SPMI"
        eyebrow="LAM INFOKOM Instrumen v2.1 · Permendiktisaintek 39/2025"
        title="Portal Akreditasi & Penjaminan Mutu (SPMI)"
        description="Pusat keterbukaan informasi publik dan tautan bukti asesmen berbasis bukti (LED & LKPS) Program Studi S1 Sistem Informasi ITTS menuju peringkat Akreditasi Unggul."
        actions={
          <>
            <a
              href={DRIVE_LINKS.finalKurikulumFolder}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>Arsip Kurikulum Drive</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <Link href="/kurikulum" className="btn btn-outline btn-sm">
              Inspeksi 53 RPKPS
            </Link>
          </>
        }
      />

      {/* Sertifikat Akreditasi & Roadmap Unggul */}
      <section className="section">
        <div className="container editorial-split">
          <article className="dossier-panel">
            <span className="kicker">Status Akreditasi Terkini</span>
            <h2>Terakreditasi {SITE_INFO.akreditasiPeringkat}</h2>
            <dl className="ledger-dl">
              <div className="ledger-dl-row">
                <dt>Nomor SK Resmi</dt>
                <dd className="mono">{SITE_INFO.akreditasiSK}</dd>
              </div>
              <div className="ledger-dl-row">
                <dt>Lembaga Akreditasi</dt>
                <dd>LAM INFOKOM (Lembaga Akreditasi Mandiri Informatika dan Komputer)</dd>
              </div>
              <div className="ledger-dl-row">
                <dt>Masa Berlaku</dt>
                <dd>{SITE_INFO.akreditasiBerlaku}</dd>
              </div>
              <div className="ledger-dl-row">
                <dt>Kode Prodi / PT</dt>
                <dd className="mono">
                  {SITE_INFO.kodeProdi} / {SITE_INFO.kodePT}
                </dd>
              </div>
            </dl>
          </article>

          <article className="dossier-panel dossier-panel-brass">
            <span className="kicker">Peta Jalan Re-Akreditasi</span>
            <h2>Akselerasi Menuju Akreditasi Unggul</h2>
            <ol className="editorial-list" style={{ listStyle: 'none', padding: 0 }}>
              {[
                {
                  t: 'Kepatuhan Kurikulum OBE 100%',
                  d: 'Penyesuaian Kurikulum 2024 terhadap Permendiktisaintek No. 39/2025 (≤ 20 SKS tahun pertama) serta publikasi penuh 53 RPKPS terverifikasi.',
                },
                {
                  t: 'Pengukuran CPL & AMI Berkala',
                  d: `Audit Mutu Internal tiap semester bersama PMI ITTS (${SITE_INFO.kepalaPMI}) untuk evaluasi CPMK dan ketuntasan kelas ≥ 85%.`,
                },
                {
                  t: 'Hilirisasi Riset & Publikasi SINTA',
                  d: 'Peningkatan luaran jurnal ilmiah terakreditasi, repositori kode terbuka, dan PkM berbasis teknologi melibatkan mahasiswa.',
                },
                {
                  t: 'Tracer Study & Jejaring Industri BSD',
                  d: 'Pelacakan alumni 9 indikator, survei kepuasan pengguna lulusan daring, serta perluasan magang MBKM.',
                },
              ].map((step, i) => (
                <li
                  key={step.t}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '2.25rem 1fr',
                    gap: '0.65rem',
                    paddingBlock: '0.8rem',
                    borderBlockEnd: '1px solid var(--color-rule)',
                  }}
                >
                  <span className="index-num">0{i + 1}</span>
                  <div className="text-sm text-secondary">
                    <strong style={{ color: 'var(--color-ink)' }}>{step.t}:</strong> {step.d}
                  </div>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      {/* Siklus SPMI PPEPP (Deep Navy Monumental Band) */}
      <section className="section band-ink defer-section" id="spmi">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Sistem Penjaminan Mutu Internal · Bab 12</span>
              <h2>Siklus Pengendalian Mutu PPEPP</h2>
            </div>
            <p className="text-sm lead-muted">
              Setiap tahapan penetapan, pelaksanaan, evaluasi (AMI), pengendalian (RTM), dan peningkatan
              terdokumentasi sistematis bersama Kepala Penjaminan Mutu Internal ITTS.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 13rem), 1fr))',
              borderBlockStart: '1px solid var(--band-rule)',
            }}
          >
            {PPEPP_CYCLE.map((p, idx) => (
              <article
                key={p.name}
                style={{
                  padding: '1.5rem 1.25rem 1.5rem 0',
                  borderBlockEnd: '1px solid var(--band-rule)',
                  display: 'grid',
                  gap: '0.55rem',
                  alignContent: 'start',
                }}
              >
                <span className="index-num">TAHAP 0{idx + 1} · {p.step}</span>
                <h3>{p.name}</h3>
                <p className="text-sm lead-muted">{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Matriks 9 Kriteria LAM INFOKOM */}
      <section className="section defer-section" id="kriteria">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Evidence-Based Accreditation Hub</span>
              <h2 id="criteria-heading">Matriks Bukti 9 Kriteria LAM INFOKOM</h2>
            </div>
            <p className="text-sm text-secondary">
              Pilih kriteria untuk meninjau ringkasan indikator utama serta tautan langsung menuju halaman
              dan dokumen publik pendukung borang LED &amp; LKPS.
            </p>
          </div>

          <AccordionGroup
            labelledBy="criteria-heading"
            items={criteriaAccordion}
            toggleLabelPrefix="kriteria LAM INFOKOM"
          />
        </div>
      </section>

      {/* Baseline Mahasiswa LKPS */}
      <section className="section section-paper-alt defer-section" id="baseline-mahasiswa">
        <div className="container stack-md">
          <div className="editorial-head" style={{ marginBlockEnd: '0.75rem' }}>
            <div className="stack-xs">
              <span className="kicker">Kriteria 3 · Transparansi LKPS (Tabel 2.2)</span>
              <h2>Data Baseline Seleksi &amp; Pertumbuhan Mahasiswa</h2>
            </div>
            <p className="text-sm text-secondary">
              Peningkatan daya tampung (40 → 80) dan jumlah pendaftar (188 → 200) menjadi baseline
              perencanaan sumber daya pembelajaran dan pembimbingan akademik.
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="baseline-mhs-caption"
            className="table-wrapper"
          >
            <table className="data-table stack-mobile">
              <caption id="baseline-mhs-caption">
                Baseline Seleksi &amp; Mahasiswa Aktif Program Studi S1 Sistem Informasi ITTS
              </caption>
              <thead>
                <tr>
                  <th scope="col">Periode</th>
                  <th scope="col">Daya Tampung</th>
                  <th scope="col">Pendaftar</th>
                  <th scope="col">Lulus Seleksi</th>
                  <th scope="col">Maba Reguler</th>
                  <th scope="col">Maba Transfer</th>
                  <th scope="col">Aktif Reguler</th>
                  <th scope="col">Aktif Transfer</th>
                </tr>
              </thead>
              <tbody>
                {BASELINE_MAHASISWA.map((row) => (
                  <tr key={row.tahun}>
                    <th scope="row">{row.tahun}</th>
                    <td data-label="Daya Tampung" className="mono">{row.dayaTampung}</td>
                    <td data-label="Pendaftar" className="mono">{row.pendaftar}</td>
                    <td data-label="Lulus Seleksi" className="mono">{row.lulusSeleksi}</td>
                    <td data-label="Maba Reguler" className="mono">{row.mabaReguler}</td>
                    <td data-label="Maba Transfer" className="mono">{row.mabaTransfer}</td>
                    <td data-label="Aktif Reguler" className="mono">{row.aktifReguler}</td>
                    <td data-label="Aktif Transfer" className="mono">{row.aktifTransfer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pusat Unduhan Dokumen Publik */}
      <section className="section defer-section" id="dokumen-publik">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Arsip Terbuka Program Studi</span>
              <h2>Pusat Unduhan Dokumen Resmi &amp; Bukti Mutu</h2>
            </div>
            <p className="text-sm text-secondary">
              Seluruh dokumen akademik berikut tersedia terbuka untuk sivitas akademika, auditor AMI,
              serta asesor LAM INFOKOM.
            </p>
          </div>

          <div className="editorial-list">
            {PUBLIC_DOCUMENTS.map((doc) => (
              <article key={doc.code} className="editorial-row">
                <span className="index-num">{doc.code}</span>
                <div className="stack-xs">
                  <h3>{doc.title}</h3>
                  <span className="mono text-xs text-muted">{doc.format}</span>
                </div>
                <div className="stack-xs">
                  <p className="text-sm text-secondary">{doc.description}</p>
                  <div>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      <span>Buka / Unduh Dokumen</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

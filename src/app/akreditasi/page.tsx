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
import { BASELINE_MAHASISWA, SITE_INFO } from '@/data/site';

export const metadata: Metadata = {
  title: 'Akreditasi LAM INFOKOM & Penjaminan Mutu (SPMI)',
  description:
    'Portal transparansi 9 Kriteria LAM INFOKOM Instrumen 2.1, SK Akreditasi, SPMI siklus PPEPP, data baseline LKPS, dan pusat unduhan dokumen publik Prodi S1 Sistem Informasi ITTS.',
};

const indicators = [
  ['dayaTampung', 'Daya tampung'],
  ['pendaftar', 'Pendaftar'],
  ['lulusSeleksi', 'Lulus seleksi'],
  ['mabaReguler', 'Mahasiswa baru reguler'],
  ['mabaTransfer', 'Mahasiswa baru transfer'],
  ['aktifReguler', 'Mahasiswa aktif reguler'],
  ['aktifTransfer', 'Mahasiswa aktif transfer'],
] as const;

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
        crumb="Akreditasi"
        eyebrow="LAM INFOKOM"
        title="Akreditasi dan mutu"
        description="Periksa peringkat dan masa berlaku akreditasi S1 Sistem Informasi ITTS. Telusuri dokumen kurikulum dan proses evaluasi mutu program studi."
        actions={
          <>
            <a href="#kriteria" className="btn btn-primary btn-sm">Lihat 9 kriteria</a>
            <a href="#dokumen-publik" className="btn btn-outline btn-sm">Dokumen publik</a>
          </>
        }
      />

      {/* Sertifikat Akreditasi & Roadmap Unggul */}
      <section className="section">
        <div className="container editorial-split">
          <article className="dossier-panel">
            <span className="kicker">Status Akreditasi Terkini</span>
            <h2>Peringkat {SITE_INFO.akreditasiPeringkat}</h2>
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
            <span className="kicker">Rencana pengembangan</span>
            <h2>Prioritas peningkatan mutu</h2>
            <ol className="editorial-list" style={{ listStyle: 'none', padding: 0 }}>
              {[
                {
                  t: 'Evaluasi kurikulum',
                  d: 'Meninjau beban belajar tahun pertama dan memperbarui rencana perkuliahan untuk 53 mata kuliah.',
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
                    <strong style={{ color: 'var(--color-ink)' }}>{step.t}</strong><br />{step.d}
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

      <section className="section section-paper-alt defer-section" id="baseline-mahasiswa">
        <div className="container editorial-split">
          <div className="stack-sm">
            <span className="kicker">Kriteria 3 · LKPS Tabel 2.2</span>
            <h2>Seleksi dan jumlah mahasiswa</h2>
            <p className="text-secondary">
              Daya tampung naik dari 40 menjadi 80 kursi. Pada periode yang sama,
              jumlah pendaftar naik dari 188 menjadi 200 orang.
            </p>
            <p className="text-sm text-secondary" id="periode-lkps">
              TS adalah tahun pelaporan, TS-1 adalah satu tahun sebelumnya.
              Kolom total menjumlahkan kedua periode sesuai data LKPS.
            </p>
          </div>
          <div className="table-wrapper">
            <table className="data-table enrolment-table" aria-describedby="periode-lkps">
              <caption className="visually-hidden" id="baseline-mhs-caption">
                Seleksi dan mahasiswa aktif S1 Sistem Informasi ITTS per periode
              </caption>
              <thead>
                <tr>
                  <th scope="col">Indikator</th>
                  {BASELINE_MAHASISWA.map(({ tahun }) => (
                    <th scope="col" key={tahun} title={tahun}>{tahun.split(' ')[0]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {indicators.map(([field, name]) => (
                  <tr key={field}>
                    <th scope="row">{name}</th>
                    {BASELINE_MAHASISWA.map(row => <td key={row.tahun}>{row[field]}</td>)}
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
              <h2>Dokumen akademik</h2>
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
                      <span>Buka di Google Drive</span>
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

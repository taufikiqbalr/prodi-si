import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, CheckCircle2, ExternalLink, FileDown, ShieldCheck } from 'lucide-react';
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
          <span className="code-chip" style={{ marginInlineEnd: '0.6rem' }}>
            {c.code}
          </span>
          {c.title}
        </span>
        <span className="badge badge-success">{c.status}</span>
      </span>
    ),
    content: (
      <div className="stack-sm">
        <p>{c.summary}</p>
        <div>
          <p className="text-xs text-muted" style={{ fontWeight: 750, marginBlockEnd: '0.35rem' }}>
            Indikator Utama &amp; Kepatuhan Bukti:
          </p>
          <ul className="stack-sm text-sm" style={{ paddingInlineStart: '1.15rem' }}>
            {c.keyIndicators.map((ind) => (
              <li key={ind}>{ind}</li>
            ))}
          </ul>
        </div>
        <div className="flex-wrap-gap" style={{ paddingBlockStart: '0.45rem' }}>
          {c.publicEvidence.map((ev) =>
            ev.external ? (
              <a
                key={ev.label}
                href={ev.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>{ev.label}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : (
              <Link key={ev.label} href={ev.href} className="btn btn-ghost btn-sm">
                {ev.label} →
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
        eyebrow="Transparansi Mutu · LAM INFOKOM & Kemendiktisaintek"
        title="Portal Akreditasi LAM INFOKOM & Penjaminan Mutu (SPMI)"
        description="Pusat keterbukaan informasi publik dan tautan bukti asesmen berbasis bukti (LED & LKPS) Program Studi S1 Sistem Informasi ITTS sesuai Instrumen LAM INFOKOM v2.1 dan Permendiktisaintek No. 39 Tahun 2025."
        actions={
          <>
            <a
              href={DRIVE_LINKS.finalKurikulumFolder}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>Buka Arsip Kurikulum &amp; RPKPS Drive</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <Link href="/kurikulum" className="btn btn-secondary">
              Inspeksi 53 RPKPS Online
            </Link>
          </>
        }
      />

      {/* Status Akreditasi Terkini & Roadmap Unggul */}
      <section className="section">
        <div className="container card-grid-2">
          <article className="card card-accent stack-md">
            <div className="flex-wrap-gap justify-between">
              <span className="badge badge-brand">
                <ShieldCheck size={14} aria-hidden="true" />
                Status Akreditasi Resmi
              </span>
              <span className="badge badge-gold">Berlaku hingga 14 April 2028</span>
            </div>
            <h2>Peringkat Akreditasi: {SITE_INFO.akreditasiPeringkat}</h2>
            <dl className="stack-sm text-sm">
              <div>
                <dt className="text-xs text-muted" style={{ fontWeight: 700 }}>Nomor Surat Keputusan (SK)</dt>
                <dd className="mono" style={{ fontWeight: 700, color: 'var(--color-navy)' }}>{SITE_INFO.akreditasiSK}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted" style={{ fontWeight: 700 }}>Lembaga Akreditasi Mandiri</dt>
                <dd>LAM INFOKOM (Lembaga Akreditasi Mandiri Informatika dan Komputer)</dd>
              </div>
              <div>
                <dt className="text-xs text-muted" style={{ fontWeight: 700 }}>Masa Berlaku Sertifikat</dt>
                <dd>{SITE_INFO.akreditasiBerlaku}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted" style={{ fontWeight: 700 }}>Kode Prodi / Kode PT (PDDikti)</dt>
                <dd className="mono">{SITE_INFO.kodeProdi} / {SITE_INFO.kodePT}</dd>
              </div>
            </dl>
          </article>

          <article className="card stack-md" style={{ background: 'var(--color-surface-tint)' }}>
            <span className="badge badge-gold" style={{ justifySelf: 'start' }}>
              <Award size={14} aria-hidden="true" />
              Target Strategis Re-Akreditasi
            </span>
            <h2>Roadmap Akselerasi Menuju Akreditasi Unggul</h2>
            <ul className="stack-sm text-sm text-secondary" style={{ paddingInlineStart: '1.15rem' }}>
              <li>
                <strong>Kepatuhan Kurikulum OBE 100%:</strong> Penyesuaian Kurikulum 2024 terhadap Permendiktisaintek No.
                39 Tahun 2025 (≤ 20 SKS tahun pertama) serta publikasi penuh 53 RPKPS terverifikasi.
              </li>
              <li>
                <strong>Pengukuran Capaian CPL &amp; AMI Berkala:</strong> Audit Mutu Internal (AMI) tiap semester bersama
                PMI ITTS ({SITE_INFO.kepalaPMI}) untuk evaluasi CPMK, rubrik asesmen, dan ketuntasan kelas ≥ 85%.
              </li>
              <li>
                <strong>Hilirisasi Riset, Publikasi SINTA &amp; PkM:</strong> Peningkatan luaran jurnal ilmiah SINTA 2–3 /
                internasional, repositori kode terbuka, dan PkM kolaboratif melibatkan mahasiswa.
              </li>
              <li>
                <strong>Penguatan Tracer Study &amp; Mitra Industri:</strong> Sistem pelacakan alumni 9 indikator, survei
                kepuasan pengguna lulusan daring, serta perluasan magang MBKM di ekosistem BSD.
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* SPMI PPEPP */}
      <section className="section section-tinted defer-section" id="spmi">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Sistem Penjaminan Mutu Internal (SPMI)</span>
            <h2>Siklus Pengendalian Mutu PPEPP Berkelanjutan</h2>
            <p className="text-secondary">
              Dikoordinasikan bersama Kepala Penjaminan Mutu Internal (PMI) ITTS sebagaimana tertuang dalam Bab 12 Buku
              Kurikulum 2024.
            </p>
          </div>

          <div className="ppepp-grid">
            {PPEPP_CYCLE.map((p) => (
              <article key={p.name} className="ppepp-step">
                <div className="ppepp-letter" aria-hidden="true">{p.step}</div>
                <h3>{p.name}</h3>
                <p className="text-sm text-secondary">{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Matriks 9 Kriteria LAM INFOKOM */}
      <section className="section defer-section" id="kriteria">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Evidence-Based Accreditation Hub</span>
            <h2 id="criteria-heading">Matriks Transparansi 9 Kriteria LAM INFOKOM (Instrumen v2.1)</h2>
            <p className="text-secondary">
              Klik masing-masing kriteria untuk melihat ringkasan pemenuhan indikator dan tautan langsung menuju bukti
              publik yang dapat diverifikasi oleh asesor maupun pemangku kepentingan.
            </p>
          </div>

          <AccordionGroup
            labelledBy="criteria-heading"
            items={criteriaAccordion}
            toggleLabelPrefix="kriteria LAM INFOKOM"
          />
        </div>
      </section>

      {/* Baseline Mahasiswa (LKPS Tabel 2.2) */}
      <section className="section section-tinted defer-section" id="baseline-mahasiswa">
        <div className="container stack-md">
          <div className="section-header" style={{ marginBlockEnd: 0 }}>
            <span className="eyebrow">Kriteria 3 · Transparansi Data LKPS</span>
            <h2>Data Baseline Daya Tampung, Seleksi &amp; Pertumbuhan Mahasiswa</h2>
            <p className="text-secondary">
              Menunjukkan tren peningkatan kapasitas daya tampung (40 → 80) dan minat pendaftar (188 → 200) sebagai
              baseline evaluasi kurikulum dan perencanaan sumber daya pembelajaran (Tabel 2.2 Buku Kurikulum 2024).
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
                Baseline Seleksi dan Mahasiswa Aktif Program Studi S1 Sistem Informasi ITTS
              </caption>
              <thead>
                <tr>
                  <th scope="col">Periode Baseline</th>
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
          <div className="section-header">
            <span className="eyebrow">Keterbukaan Informasi Publik</span>
            <h2>Pusat Unduhan Dokumen Resmi &amp; Bukti Kurikulum</h2>
            <p className="text-secondary">
              Seluruh dokumen akademik berikut dapat diakses secara terbuka untuk keperluan pembelajaran, audit AMI,
              serta verifikasi asesmen kecukupan dan lapangan LAM INFOKOM.
            </p>
          </div>

          <div className="subgrid-list">
            {PUBLIC_DOCUMENTS.map((doc) => (
              <article key={doc.code} className="card subgrid-card">
                <div className="stack-sm">
                  <div className="flex-wrap-gap justify-between">
                    <span className="code-chip">{doc.code}</span>
                    <span className="badge badge-brand">{doc.format}</span>
                  </div>
                  <h3>{doc.title}</h3>
                </div>
                <p className="text-sm text-secondary">{doc.description}</p>
                <div style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <FileDown size={15} aria-hidden="true" />
                    <span>Buka / Unduh Dokumen</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="card mt-lg flex-wrap-gap justify-between" style={{ background: 'var(--color-surface-tint)' }}>
            <div className="flex-wrap-gap">
              <CheckCircle2 size={20} aria-hidden="true" style={{ color: 'var(--color-success)' }} />
              <p className="text-sm">
                <strong>Catatan Verifikasi Asesor:</strong> Seluruh 53 RPKPS telah diaudit otomatis (0 error) dan
                tersinkronisasi 100% dengan Buku Kurikulum SI 2024 Revisi 2026.
              </p>
            </div>
            <Link href="/kurikulum" className="btn btn-secondary btn-sm">
              Inspeksi 53 MK Interaktif →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

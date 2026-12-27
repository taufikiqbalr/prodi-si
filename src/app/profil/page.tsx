import type { Metadata } from 'next';
import Link from 'next/link';
import { Building2, CheckCircle2, ExternalLink, ShieldCheck, Target } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import {
  CAMPUS_FACILITIES,
  DRIVE_LINKS,
  IDENTITAS_RESMI,
  MISI_PRODI,
  PENCIRI_KEILMUAN,
  SITE_INFO,
  SWOT_ANALISIS,
  TUJUAN_PRODI,
  UNSUR_VISI,
} from '@/data/site';

export const metadata: Metadata = {
  title: 'Profil, VMTS, Tata Pamong & Fasilitas',
  description:
    'Identitas resmi, sejarah, visi, misi, tujuan, strategi SWOT, tata pamong, dan fasilitas laboratorium Program Studi S1 Sistem Informasi ITTS (Kode Prodi 57201).',
};

const GOVERNANCE_LEADERS = [
  {
    jabatan: 'Rektor Institut Teknologi Tangerang Selatan',
    nama: SITE_INFO.rektor,
    nuptk: '9149740641130153',
    peran: 'Pimpinan tertinggi institusi dan penetap kebijakan strategis pengembangan akademik serta transformasi digital ITTS.',
  },
  {
    jabatan: 'Pimpinan Fakultas Ilmu Komputer (UPPS)',
    nama: 'Aolia Ikhwanudin, S.Kom., M.Kom.',
    nuptk: '8152765666130313',
    peran: 'Penanggung jawab penyelenggaraan tridharma dan tata kelola unit pengelola program studi (SI, IF, TI).',
  },
  {
    jabatan: 'Ketua Program Studi S1 Sistem Informasi',
    nama: SITE_INFO.kaprodi,
    nuptk: '8740767668130322',
    peran: 'Koordinator operasional kurikulum OBE 2024, penjaminan mutu pembelajaran, pembimbingan mahasiswa, dan kerja sama prodi.',
  },
  {
    jabatan: 'Kepala Penjaminan Mutu Internal (PMI) ITTS',
    nama: SITE_INFO.kepalaPMI,
    nuptk: '1245762663131123',
    peran: 'Penyelenggara SPMI siklus PPEPP, Audit Mutu Internal (AMI), verifikasi RPKPS, dan pendampingan akreditasi LAM INFOKOM.',
  },
  {
    jabatan: 'Kepala Lembaga Penelitian & Pengabdian Masyarakat (LPPM)',
    nama: 'Anas Nasrulloh, S.Kom., M.Kom.',
    nuptk: '7163766667130263',
    peran: 'Koordinator peta jalan riset, pengelolaan hibah penelitian & PkM berbasis teknologi, publikasi ilmiah, serta HKI.',
  },
];

export default function ProfilPage() {
  return (
    <>
      <PageBanner
        crumb="Profil & VMTS"
        eyebrow="Kriteria 1 & 2 LAM INFOKOM"
        title="Profil, Visi–Misi, Tata Pamong & Fasilitas"
        description="Identitas administratif resmi, landasan keilmuan Sistem Informasi, Visi–Misi–Tujuan–Strategi (VMTS), struktur tata pamong Fakultas Ilmu Komputer, serta fasilitas pembelajaran Kampus ITTS BSD."
        actions={
          <>
            <a
              href={DRIVE_LINKS.bukuKurikulumPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>Unduh Buku Kurikulum (Bab 1 VMTS)</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <Link href="/akreditasi" className="btn btn-secondary">
              Lihat Bukti Akreditasi LAM INFOKOM
            </Link>
          </>
        }
      />

      {/* Identitas Resmi */}
      <section className="section">
        <div className="container stack-lg">
          <div className="section-header" style={{ marginBlockEnd: 0 }}>
            <span className="eyebrow">Identitas Program Studi</span>
            <h2>Data Administratif &amp; Legalitas Penyelenggaraan</h2>
            <p className="text-secondary">
              Program Studi S1 Sistem Informasi berdiri berdasarkan SK Menteri Riset, Teknologi, dan Pendidikan Tinggi
              No. <span className="mono">798/KPT/I/2019</span> dan mulai menerima mahasiswa pada tahun 2020 di bawah
              naungan Fakultas Ilmu Komputer ITTS.
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="identitas-table-caption"
            className="table-wrapper"
          >
            <table className="data-table stack-mobile">
              <caption id="identitas-table-caption">
                Tabel Identitas Resmi Program Studi S1 Sistem Informasi ITTS (Acuan Tabel 1.1 Buku Kurikulum 2024)
              </caption>
              <thead>
                <tr>
                  <th scope="col" style={{ inlineSize: '34%' }}>Komponen</th>
                  <th scope="col">Uraian Resmi</th>
                </tr>
              </thead>
              <tbody>
                {IDENTITAS_RESMI.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td data-label="Uraian">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* VMTS */}
      <section className="section section-tinted defer-section" id="vmts">
        <div className="container stack-lg">
          <figure className="quote-panel">
            <span className="eyebrow">Visi Program Studi</span>
            <blockquote className="quote-serif">“{SITE_INFO.visi}”</blockquote>
            <figcaption className="text-sm text-secondary">
              Disahkan dalam Buku Kurikulum 2024 Program Studi S1 Sistem Informasi ITTS (Penyesuaian 2026).
            </figcaption>
          </figure>

          <div>
            <h2 style={{ marginBlockEnd: '1rem' }}>4 Unsur Pokok Visi dalam Kurikulum</h2>
            <div className="card-grid-4">
              {UNSUR_VISI.map((u) => (
                <article key={u.unsur} className="card stack-sm">
                  <span className="badge badge-brand" style={{ justifySelf: 'start' }}>
                    <Target size={13} aria-hidden="true" />
                    Unsur Visi
                  </span>
                  <h3>{u.unsur}</h3>
                  <p className="text-sm text-secondary">{u.makna}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ marginBlockEnd: '1rem' }}>Misi Program Studi &amp; Implikasi Kurikulum 2024</h2>
            <div className="stack-sm">
              {MISI_PRODI.map((m) => (
                <article key={m.no} className="card card-accent">
                  <div className="flex-wrap-gap justify-between" style={{ marginBlockEnd: '0.45rem' }}>
                    <span className="code-chip">MISI {m.no}</span>
                  </div>
                  <p style={{ fontWeight: 700, color: 'var(--color-navy)', marginBlockEnd: '0.45rem' }}>
                    {m.misi}
                  </p>
                  <p className="text-sm text-secondary">
                    <strong>Implikasi Kurikulum OBE:</strong> {m.implikasi}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="card stack-md">
            <span className="eyebrow">Tujuan Penyelenggaraan</span>
            <h2>5 Tujuan Strategis Program Studi</h2>
            <ol className="stack-sm" style={{ paddingInlineStart: '1.25rem' }}>
              {TUJUAN_PRODI.map((t) => (
                <li key={t} className="text-secondary">
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Karakteristik Keilmuan & SWOT */}
      <section className="section defer-section">
        <div className="container stack-lg">
          <div className="section-header" style={{ marginBlockEnd: 0 }}>
            <span className="eyebrow">Karakteristik Keilmuan</span>
            <h2>6 Penciri Keilmuan Sistem Informasi ITTS</h2>
            <p className="text-secondary">
              Disiplin sosio-teknis yang menyatukan ilmu komputer, proses bisnis, tata kelola organisasi, dan
              kewirausahaan digital.
            </p>
          </div>

          <div className="subgrid-list">
            {PENCIRI_KEILMUAN.map((p) => (
              <article key={p.title} className="card subgrid-card">
                <h3>{p.title}</h3>
                <p className="text-sm text-secondary">{p.desc}</p>
                <p className="text-xs text-muted" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  <strong>MK Pendukung:</strong> {p.courses}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-md">
            <div className="section-header" style={{ marginBlockEnd: '1.25rem' }}>
              <span className="eyebrow">Evaluasi Diri Strategis</span>
              <h2>Analisis SWOT Pengembangan Program Studi</h2>
            </div>
            <div className="card-grid-2">
              {SWOT_ANALISIS.map((s) => (
                <article key={s.quadrant} className="card stack-sm">
                  <div className="flex-wrap-gap justify-between">
                    <h3>{s.quadrant}</h3>
                    <span className="badge badge-brand">{s.tag}</span>
                  </div>
                  <ul className="stack-sm text-sm text-secondary" style={{ paddingInlineStart: '1.15rem' }}>
                    {s.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tata Pamong */}
      <section className="section section-tinted defer-section" id="tata-pamong">
        <div className="container stack-lg">
          <div className="section-header" style={{ marginBlockEnd: 0 }}>
            <span className="eyebrow">Tata Pamong &amp; Kepemimpinan</span>
            <h2>Struktur Pengelola &amp; Unit Penunjang Mutu</h2>
            <p className="text-secondary">
              Dikelola dengan prinsip kredibel, transparan, akuntabel, bertanggung jawab, dan adil serta berlandaskan
              University Value <strong>PRIMA</strong>.
            </p>
          </div>

          <div className="card-grid">
            {GOVERNANCE_LEADERS.map((g) => (
              <article key={g.nama} className="card stack-sm">
                <span className="badge badge-gold" style={{ justifySelf: 'start' }}>
                  <ShieldCheck size={13} aria-hidden="true" />
                  {g.jabatan}
                </span>
                <h3>{g.nama}</h3>
                <p className="mono text-xs text-muted">NUPTK: {g.nuptk}</p>
                <p className="text-sm text-secondary">{g.peran}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fasilitas */}
      <section className="section defer-section" id="fasilitas">
        <div className="container stack-lg">
          <div className="section-header-row">
            <div className="section-header">
              <span className="eyebrow">Kriteria 5 · Sarana &amp; Prasarana</span>
              <h2>Laboratorium &amp; Fasilitas Kampus BSD Serpong Utara</h2>
              <p className="text-secondary">
                Menunjang 24 SKS praktikum, proyek kolaboratif perangkat lunak, pembelajaran hibrida, serta ekosistem
                digital kampus di {SITE_INFO.alamat}.
              </p>
            </div>
            <Link href="/layanan" className="btn btn-secondary">
              Lokasi &amp; Jadwal Kunjungan →
            </Link>
          </div>

          <div className="subgrid-list">
            {CAMPUS_FACILITIES.map((fac) => (
              <article key={fac.name} className="card subgrid-card">
                <div className="stack-sm">
                  <span className="badge badge-brand" style={{ justifySelf: 'start' }}>
                    <Building2 size={13} aria-hidden="true" />
                    {fac.category}
                  </span>
                  <h3>{fac.name}</h3>
                </div>
                <p className="text-sm text-secondary">{fac.description}</p>
                <p className="text-xs text-muted" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  <CheckCircle2 size={13} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '0.3rem', color: 'var(--color-success)' }} />
                  {fac.capacity}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

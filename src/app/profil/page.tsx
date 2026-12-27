import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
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
    'Identitas resmi, sejarah, visi, misi, tujuan, analisis SWOT, tata pamong, dan fasilitas laboratorium Program Studi S1 Sistem Informasi ITTS (Kode Prodi 57201).',
};

const GOVERNANCE_LEADERS = [
  {
    no: '01',
    jabatan: 'Rektor Institut Teknologi Tangerang Selatan',
    nama: SITE_INFO.rektor,
    nuptk: '9149740641130153',
    peran: 'Pimpinan tertinggi institusi dan penetap kebijakan strategis pengembangan akademik serta transformasi digital ITTS.',
  },
  {
    no: '02',
    jabatan: 'Pimpinan Fakultas Ilmu Komputer (UPPS)',
    nama: 'Aolia Ikhwanudin, S.Kom., M.Kom.',
    nuptk: '8152765666130313',
    peran: 'Penanggung jawab penyelenggaraan tridharma dan tata kelola unit pengelola program studi (SI, IF, TI).',
  },
  {
    no: '03',
    jabatan: 'Ketua Program Studi S1 Sistem Informasi',
    nama: SITE_INFO.kaprodi,
    nuptk: '8740767668130322',
    peran: 'Koordinator operasional Kurikulum OBE 2024, penjaminan mutu pembelajaran, pembimbingan mahasiswa, dan kerja sama prodi.',
  },
  {
    no: '04',
    jabatan: 'Kepala Penjaminan Mutu Internal (PMI) ITTS',
    nama: SITE_INFO.kepalaPMI,
    nuptk: '1245762663131123',
    peran: 'Penyelenggara SPMI siklus PPEPP, Audit Mutu Internal (AMI), verifikasi RPKPS, dan pendampingan akreditasi LAM INFOKOM.',
  },
  {
    no: '05',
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
        title="Profil Institusi, VMTS, Tata Pamong & Fasilitas"
        description="Identitas administratif resmi, landasan keilmuan Sistem Informasi, Visi–Misi–Tujuan–Strategi (VMTS), struktur tata pamong Fakultas Ilmu Komputer, serta sarana pembelajaran Kampus ITTS BSD."
        actions={
          <>
            <a
              href={DRIVE_LINKS.bukuKurikulumPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>Buku Kurikulum (Bab 1)</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <Link href="/akreditasi" className="btn btn-outline btn-sm">
              Portal Akreditasi
            </Link>
          </>
        }
      />

      {/* Identitas Resmi */}
      <section className="section">
        <div className="container editorial-split-wide">
          <div className="stack-md">
            <div className="stack-xs">
              <span className="kicker">Identitas Resmi · Tabel 1.1</span>
              <h2>Legalitas &amp; Data Administratif Program Studi</h2>
              <p className="text-sm text-secondary">
                Program Studi S1 Sistem Informasi berdiri berdasarkan Keputusan Menteri Riset, Teknologi,
                dan Pendidikan Tinggi No. <span className="mono">798/KPT/I/2019</span> dan mulai menerima
                mahasiswa baru pada tahun 2020 di bawah Fakultas Ilmu Komputer ITTS.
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
                  Identitas Resmi Program Studi S1 Sistem Informasi ITTS
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={{ inlineSize: '36%' }}>Komponen</th>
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

          <aside className="stack-md" aria-label="Ringkasan Sejarah Singkat">
            <figure className="editorial-figure">
              <div className="editorial-photo-wrap">
                <img
                  src="/images/hero-campus.jpg"
                  alt="Ilustrasi eksterior gedung kampus teknologi modern BSD"
                  width={1600}
                  height={900}
                  className="editorial-photo"
                  loading="lazy"
                />
              </div>
              <figcaption className="editorial-caption">
                <span>KAWASAN BSD SERPONG UTARA</span>
                <span>KODE PT 042015</span>
              </figcaption>
            </figure>

            <div className="dossier-panel">
              <span className="kicker">Unit Pengelola (UPPS)</span>
              <h3>Fakultas Ilmu Komputer ITTS</h3>
              <p className="text-sm text-secondary">
                Menaungi tiga program studi serumpun komputasi: <strong>Sistem Informasi</strong>,{' '}
                <strong>Informatika</strong>, dan <strong>Teknologi Informasi</strong>, untuk memenuhi
                kebutuhan sumber daya manusia digital di Tangerang Selatan dan nasional.
              </p>
              <Link href="/dosen" className="editorial-link">
                <span>Lihat Direktori Dosen &amp; Pimpinan</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Visi, Misi & Tujuan */}
      <section className="section section-paper-alt defer-section" id="vmts">
        <div className="container stack-lg">
          <figure className="visi-monograph">
            <span className="kicker">Visi Program Studi</span>
            <blockquote className="visi-quote">“{SITE_INFO.visi}”</blockquote>
            <figcaption className="mono text-xs text-muted">
              LANDASAN PENYELENGGARAAN TRIDHARMA &amp; KURIKULUM OBE 2024
            </figcaption>
          </figure>

          <div>
            <span className="kicker">Penjabaran Visi</span>
            <h2 style={{ marginBlock: '0.5rem 1.5rem' }}>Empat Unsur Pokok Visi dalam Kurikulum</h2>
            <div className="hairline-grid-4">
              {UNSUR_VISI.map((u, idx) => (
                <article key={u.unsur} className="stack-xs">
                  <span className="index-num">0{idx + 1}</span>
                  <h3>{u.unsur}</h3>
                  <p className="text-sm text-secondary">{u.makna}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <span className="kicker">Misi Program Studi · Tabel 1.5</span>
            <h2 style={{ marginBlock: '0.5rem 1.5rem' }}>Lima Misi &amp; Implikasi Kurikulum 2024</h2>
            <div className="editorial-list">
              {MISI_PRODI.map((m) => (
                <article key={m.no} className="editorial-row">
                  <span className="index-num">MISI {m.no}</span>
                  <h3 style={{ fontSize: '1.15rem' }}>{m.misi}</h3>
                  <p className="text-sm text-secondary">
                    <strong style={{ color: 'var(--color-ink)' }}>Implikasi Kurikulum:</strong> {m.implikasi}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="editorial-split-wide">
            <div className="stack-xs">
              <span className="kicker">Tujuan Penyelenggaraan · Tabel 1.6</span>
              <h2>Lima Tujuan Strategis Program Studi</h2>
            </div>
            <ol className="editorial-list" style={{ listStyle: 'none', padding: 0 }}>
              {TUJUAN_PRODI.map((t, i) => (
                <li
                  key={t}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '2.75rem 1fr',
                    gap: '0.75rem',
                    paddingBlock: '1rem',
                    borderBlockEnd: '1px solid var(--color-rule)',
                  }}
                >
                  <span className="index-num">T0{i + 1}</span>
                  <span className="text-sm text-secondary">{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Karakteristik Keilmuan & SWOT */}
      <section className="section defer-section">
        <div className="container stack-lg">
          <div>
            <div className="editorial-head">
              <div className="stack-xs">
                <span className="kicker">Karakteristik Keilmuan</span>
                <h2>Enam Penciri Keilmuan Sistem Informasi</h2>
              </div>
              <p className="text-sm text-secondary">
                Disiplin sosio-teknis yang menyatukan penguasaan rekayasa teknologi informasi dengan proses
                bisnis, tata kelola, dan nilai strategis organisasi.
              </p>
            </div>

            <div className="hairline-grid-3">
              {PENCIRI_KEILMUAN.map((p, idx) => (
                <article key={p.title} className="stack-xs">
                  <span className="index-num">0{idx + 1}</span>
                  <h3>{p.title}</h3>
                  <p className="text-sm text-secondary">{p.desc}</p>
                  <p className="mono text-xs text-muted" style={{ marginBlockStart: '0.4rem' }}>
                    {p.courses}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="editorial-head">
              <div className="stack-xs">
                <span className="kicker">Evaluasi Diri Strategis · Bab 2</span>
                <h2>Matriks SWOT Pengembangan Program Studi</h2>
              </div>
              <p className="text-sm text-secondary">
                Dasar perumusan strategi S-O, W-O, S-T, dan W-T untuk akselerasi mutu menuju peringkat
                Akreditasi Unggul LAM INFOKOM.
              </p>
            </div>

            <div className="hairline-grid-2">
              {SWOT_ANALISIS.map((s) => (
                <article key={s.quadrant} className="stack-sm">
                  <div className="flex-wrap-gap justify-between">
                    <h3>{s.quadrant}</h3>
                    <span className="meta-tag">{s.tag}</span>
                  </div>
                  <ul className="stack-xs text-sm text-secondary" style={{ paddingInlineStart: '1.1rem' }}>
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
      <section className="section section-warm defer-section" id="tata-pamong">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Kriteria 2 · Tata Pamong &amp; Kepemimpinan</span>
              <h2>Struktur Pengelola &amp; Unit Penunjang Mutu</h2>
            </div>
            <p className="text-sm text-secondary">
              Menerapkan prinsip kredibel, transparan, akuntabel, bertanggung jawab, dan adil berlandaskan
              University Value <strong>PRIMA</strong>.
            </p>
          </div>

          <div className="editorial-list">
            {GOVERNANCE_LEADERS.map((g) => (
              <article key={g.nama} className="editorial-row">
                <span className="index-num">{g.no}</span>
                <div className="stack-xs">
                  <span className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                    {g.jabatan.toUpperCase()}
                  </span>
                  <h3>{g.nama}</h3>
                  <span className="mono text-xs text-muted">NUPTK {g.nuptk}</span>
                </div>
                <p className="text-sm text-secondary">{g.peran}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fasilitas */}
      <section className="section defer-section" id="fasilitas">
        <div className="container stack-lg">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Kriteria 5 · Sarana &amp; Prasarana</span>
              <h2>Laboratorium &amp; Ekosistem Pembelajaran BSD</h2>
            </div>
            <p className="text-sm text-secondary">
              Menunjang 24 SKS praktikum terintegrasi, proyek perangkat lunak, kolaborasi riset, serta
              pembelajaran kelas reguler dan eksekutif di Komplek Komersial BSD Kav. 9.
            </p>
          </div>

          <div className="editorial-split">
            <figure className="editorial-figure">
              <div className="editorial-photo-wrap">
                <img
                  src="/images/lab-analytics.jpg"
                  alt="Ilustrasi studio komputasi dan analitik data mahasiswa Sistem Informasi"
                  width={1408}
                  height={768}
                  className="editorial-photo"
                  loading="lazy"
                />
              </div>
              <figcaption className="editorial-caption">
                <span>STUDIO KOMPUTASI &amp; ANALITIKA DATA</span>
                <span>ILUSTRASI EDITORIAL</span>
              </figcaption>
            </figure>

            <figure className="editorial-figure">
              <div className="editorial-photo-wrap">
                <img
                  src="/images/campus-commons.jpg"
                  alt="Ilustrasi ruang baca dan area kolaborasi akademik mahasiswa"
                  width={1408}
                  height={768}
                  className="editorial-photo"
                  loading="lazy"
                />
              </div>
              <figcaption className="editorial-caption">
                <span>RUANG KOLABORASI &amp; LITERASI DIGITAL</span>
                <span>ILUSTRASI EDITORIAL</span>
              </figcaption>
            </figure>
          </div>

          <div className="editorial-list">
            {CAMPUS_FACILITIES.map((fac, idx) => (
              <article key={fac.name} className="editorial-row">
                <span className="index-num">F0{idx + 1}</span>
                <div className="stack-xs">
                  <span className="mono text-xs text-muted">{fac.category.toUpperCase()}</span>
                  <h3>{fac.name}</h3>
                </div>
                <div className="stack-xs">
                  <p className="text-sm text-secondary">{fac.description}</p>
                  <span className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                    {fac.capacity}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

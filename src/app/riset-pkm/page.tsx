import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBanner } from '@/components/PageBanner';
import { ResearchRepository } from '@/components/ResearchRepository';
import { RESEARCH_ROADMAP } from '@/data/research';

export const metadata: Metadata = {
  title: 'Penelitian, Publikasi Ilmiah & Pengabdian Masyarakat',
  description:
    'Peta jalan riset, portofolio penelitian dan publikasi ilmiah SINTA/internasional, hibah Pengabdian kepada Masyarakat (PkM), serta agenda ilmiah Prodi S1 Sistem Informasi ITTS.',
};

export default function RisetPkmPage() {
  return (
    <>
      <PageBanner
        crumb="Riset & PkM"
        eyebrow="Kriteria 7 & 8 LAM INFOKOM · Tridharma Perguruan Tinggi"
        title="Penelitian, Publikasi Ilmiah & Pengabdian Masyarakat"
        description="Peta jalan riset berorientasi hilir untuk kemanfaatan masyarakat dan industri, melibatkan kolaborasi dosen dan mahasiswa melalui LPPM Institut Teknologi Tangerang Selatan."
        actions={
          <Link href="/dosen" className="btn btn-secondary">
            Lihat Direktori Peneliti &amp; Dosen →
          </Link>
        }
      />

      {/* Peta Jalan Penelitian */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Roadmap Riset &amp; Hilirisasi</span>
            <h2>4 Klaster Peta Jalan Penelitian &amp; PkM Prodi SI</h2>
            <p className="text-secondary">
              Seluruh topik Tugas Akhir mahasiswa (SI253), proyek penelitian dosen, dan kegiatan PkM diarahkan
              mendukung empat klaster strategis berikut.
            </p>
          </div>

          <div className="subgrid-list">
            {RESEARCH_ROADMAP.map((r) => (
              <article key={r.cluster} className="card subgrid-card">
                <h3>{r.cluster}</h3>
                <p className="text-sm text-secondary">{r.focus}</p>
                <p className="text-xs text-muted" style={{ paddingBlockStart: '0.5rem', borderBlockStart: '1px solid var(--color-border)' }}>
                  <strong>Target Luaran:</strong> {r.targetOutputs}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Repositori Interaktif */}
      <section className="section defer-section" id="pkm">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Portofolio Terpublikasi 2026</span>
            <h2>Repositori Penelitian, Publikasi, PkM &amp; Agenda Ilmiah</h2>
            <p className="text-secondary">
              Telusuri karya ilmiah, hibah penelitian &amp; PkM LPPM ITTS 2026, serta kolaborasi seminar/workshop
              teknologi terbuka.
            </p>
          </div>
          <ResearchRepository />
        </div>
      </section>
    </>
  );
}

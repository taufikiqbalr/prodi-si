import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
        description="Peta jalan penelitian berorientasi hilir untuk kemanfaatan masyarakat dan industri, melibatkan kolaborasi dosen dan mahasiswa bersama LPPM Institut Teknologi Tangerang Selatan."
        actions={
          <Link href="/dosen" className="btn btn-outline btn-sm">
            <span>Direktori Peneliti &amp; Dosen</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        }
      />

      {/* Editorial Feature + 4 Klaster Peta Jalan */}
      <section className="section section-paper-alt">
        <div className="container stack-lg">
          <div className="editorial-split">
            <div className="stack-sm">
              <span className="kicker">Roadmap Riset &amp; Hilirisasi</span>
              <h2>Empat Klaster Unggulan Riset &amp; Pengabdian Prodi SI</h2>
              <p className="text-secondary">
                Seluruh riset dosen, hibah pengabdian kepada masyarakat LPPM, serta topik Tugas Akhir
                mahasiswa (SI253) diarahkan mendukung empat klaster tematik dengan prinsip sains terbuka
                (<em>open reproducible research</em>) dan kebermanfaatan langsung bagi masyarakat.
              </p>
            </div>
            <figure className="editorial-figure">
              <div className="editorial-photo-wrap">
                <img
                  src="/images/academic-colloquium.jpg"
                  alt="Ilustrasi ruang kolokium penelitian dan seminar ilmiah"
                  width={1408}
                  height={768}
                  className="editorial-photo"
                  loading="lazy"
                />
              </div>
              <figcaption className="editorial-caption">
                <span>KOLOKIUM RISET &amp; SEMINAR ILMIAH</span>
                <span>LPPM ITTS · 2026</span>
              </figcaption>
            </figure>
          </div>

          <div className="hairline-grid-4">
            {RESEARCH_ROADMAP.map((r, i) => (
              <article key={r.cluster} className="stack-xs">
                <span className="index-num">KLASTER 0{i + 1}</span>
                <h3 style={{ fontSize: '1.1rem' }}>{r.cluster.replace(/^Klaster \d+ · /, '')}</h3>
                <p className="text-sm text-secondary">{r.focus}</p>
                <p className="mono text-xs text-muted" style={{ marginBlockStart: 'auto', paddingBlockStart: '0.4rem' }}>
                  Luaran: {r.targetOutputs}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Repositori Interaktif */}
      <section className="section defer-section" id="pkm">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Portofolio Terpublikasi · 2026</span>
              <h2>Indeks Penelitian, Publikasi, PkM &amp; Agenda Ilmiah</h2>
            </div>
            <p className="text-sm text-secondary">
              Telusuri karya ilmiah dosen &amp; mahasiswa, hibah penelitian &amp; PkM berbasis teknologi
              LPPM ITTS 2026, serta kolaborasi komunitas teknologi terbuka.
            </p>
          </div>
          <ResearchRepository />
        </div>
      </section>
    </>
  );
}

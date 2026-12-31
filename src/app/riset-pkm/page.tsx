import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { ResearchRepository } from '@/components/ResearchRepository';
import { RESEARCH_AND_PKM, RESEARCH_ROADMAP } from '@/data/research';

export const metadata: Metadata = {
  title: 'Riset & Pengabdian kepada Masyarakat',
  description:
    'Telusuri riset, publikasi, pengabdian kepada masyarakat, dan kegiatan bersama komunitas di Program Studi S1 Sistem Informasi ITTS.',
};

export default function RisetPkmPage() {
  return (
    <>
      <PageBanner
        crumb="Riset & PkM"
        eyebrow="Sistem Informasi ITTS"
        title="Riset & pengabdian masyarakat"
        description="Dari prediksi risiko akademik hingga pelatihan literasi data, telusuri karya dosen dan mahasiswa bersama mitra dan komunitas."
        actions={
          <>
            <a href="#peta-riset" className="btn btn-outline btn-sm">
              Peta riset
              <ArrowDown size={14} aria-hidden="true" />
            </a>
            <Link href="/dosen" className="editorial-link">
              Direktori dosen
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="section" id="pkm" aria-label="Arsip riset dan kegiatan">
        <div className="container">
          <ResearchRepository />
        </div>
      </section>

      <section className="section section-paper-alt" id="peta-riset">
        <div className="container stack-lg">
          <div className="editorial-split">
            <div className="stack-sm">
              <span className="kicker">Peta riset</span>
              <h2>Empat fokus penelitian</h2>
              <p className="text-secondary">
                Mahasiswa dapat memilih topik tugas akhir dari bidang yang juga diteliti dosen
                dan dikembangkan bersama masyarakat. Masing-masing bidang memiliki sasaran
                yang berbeda, dari publikasi ilmiah hingga aplikasi untuk mitra usaha.
              </p>
            </div>
            <figure className="editorial-figure">
              <div className="editorial-photo-wrap">
                <img
                  src="/images/itts-seminar.webp"
                  alt="Penyerahan sertifikat WordPress Campus Connect di ITTS"
                  width={1280}
                  height={853}
                  className="editorial-photo"
                  loading="lazy"
                />
              </div>
            </figure>
          </div>

          <div className="hairline-grid-4">
            {RESEARCH_ROADMAP.map((entry, i) => {
              const cluster = entry.cluster.replace(/^Klaster \d+ · /, '');
              const count = RESEARCH_AND_PKM.filter((item) => item.cluster === cluster).length;
              return (
                <article key={entry.cluster} className="stack-sm">
                  <span className="index-num">0{i + 1}</span>
                  <h3 style={{ fontSize: '1.15rem' }}>{cluster}</h3>
                  <p className="text-sm text-secondary">{entry.focus}</p>
                  <p className="text-xs text-muted"><strong>Target luaran</strong> · {entry.targetOutputs}</p>
                  {count > 0 && (
                    <div style={{ marginBlockStart: 'auto' }}>
                      <Link
                        href={`/riset-pkm?klaster=${i + 1}#pkm`}
                        className="editorial-link"
                        aria-label={`Lihat karya dan kegiatan ${cluster}`}
                      >
                        Lihat arsip ({count})
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

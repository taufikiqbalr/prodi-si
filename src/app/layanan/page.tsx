import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { AccordionGroup, type AccordionEntry } from '@/components/AccordionGroup';
import { StakeholderForm } from '@/components/StakeholderForm';
import { DRIVE_LINKS, SITE_INFO } from '@/data/site';
import { FAQ_ITEMS } from '@/data/research';

export const metadata: Metadata = {
  title: 'PMB, Layanan Akademik, Tracer Study & Kontak',
  description:
    'Informasi Penerimaan Mahasiswa Baru (Kelas Reguler & Karyawan), layanan akademik terpadu, formulir Tracer Study & survei kepuasan stakeholder, FAQ, dan kontak resmi Prodi S1 Sistem Informasi ITTS.',
};

export default function LayananPage() {
  const faqEntries: AccordionEntry[] = FAQ_ITEMS.map((item, idx) => ({
    id: `faq-${idx + 1}`,
    defaultOpen: idx === 0,
    summary: item.q,
    content: <p className="text-sm">{item.a}</p>,
  }));

  return (
    <>
      <PageBanner
        crumb="PMB & Layanan"
        eyebrow="Penerimaan Mahasiswa Baru & Sekretariat Program Studi"
        title="PMB, Layanan Akademik, Tracer Study & Kontak"
        description="Pilihan perkuliahan Kelas Reguler dan Kelas Eksekutif/Karyawan, akses cepat layanan akademik, formulir daring Tracer Study & survei kepuasan pemangku kepentingan, serta lokasi Kampus BSD."
        actions={
          <a
            href={SITE_INFO.pmbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Portal pmb.itts.ac.id</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        }
      />

      {/* Jalur Perkuliahan PMB */}
      <section className="section">
        <div className="container stack-lg">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Penerimaan Mahasiswa Baru</span>
              <h2>Dua Jalur Perkuliahan Sarjana Sistem Informasi</h2>
            </div>
            <p className="text-sm text-secondary">
              Mengantar lulusan bergelar <strong>Sarjana Komputer (S.Kom.)</strong> dengan beban studi
              terukur 147 SKS dan fleksibilitas jadwal bagi lulusan baru maupun profesional bekerja.
            </p>
          </div>

          <div className="hairline-grid-2">
            <article className="stack-sm">
              <span className="index-num">JALUR 01 · MAHASISWA BARU</span>
              <h3>Kelas Reguler (Pagi / Siang)</h3>
              <p className="text-sm text-secondary">
                Diperuntukkan bagi lulusan SMA/SMK/MA sederajat dengan perkuliahan tatap muka dan
                praktikum laboratorium di Kampus BSD Kav. 9, pembinaan organisasi HMSI, program MBKM,
                dan Kerja Praktik industri.
              </p>
              <ul className="stack-xs text-sm text-secondary" style={{ paddingInlineStart: '1.1rem' }}>
                <li>Masa studi terencana 8 semester (147 SKS / 53 mata kuliah OBE)</li>
                <li>Tersedia Rincian Biaya Kuliah Reguler &amp; jalur beasiswa prestasi ITTS</li>
              </ul>
            </article>

            <article className="stack-sm">
              <span className="index-num">JALUR 02 · PROFESIONAL &amp; TRANSFER</span>
              <h3>Kelas Eksekutif / Karyawan &amp; Alih Jenjang</h3>
              <p className="text-sm text-secondary">
                Dirancang bagi karyawan dan praktisi industri di Tangerang Selatan serta Jabodetabek
                dengan jadwal adaptif, dukungan pembelajaran hibrida/E-Learning, serta konversi SKS
                transparan bagi mahasiswa transfer.
              </p>
              <ul className="stack-xs text-sm text-secondary" style={{ paddingInlineStart: '1.1rem' }}>
                <li>Proyek perkuliahan selaras dengan studi kasus dan tantangan nyata di dunia kerja</li>
                <li>Informasi jadwal &amp; biaya kuliah Eksekutif melalui WhatsApp resmi {SITE_INFO.telepon}</li>
              </ul>
            </article>
          </div>

          <div
            style={{
              paddingBlock: '1.35rem',
              borderBlock: '1px solid var(--color-rule)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <span className="mono text-xs text-muted">TAUTAN CEPAT LAYANAN AKADEMIK &amp; DOKUMEN</span>
            <div className="flex-wrap-gap" style={{ gap: '1.15rem' }}>
              <a href={SITE_INFO.websiteInstitusi} target="_blank" rel="noopener noreferrer" className="editorial-link text-xs">
                <span>itts.ac.id</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={SITE_INFO.pmbUrl} target="_blank" rel="noopener noreferrer" className="editorial-link text-xs">
                <span>pmb.itts.ac.id</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={DRIVE_LINKS.rpkpsRootFolder} target="_blank" rel="noopener noreferrer" className="editorial-link text-xs">
                <span>Repositori 53 RPKPS</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={DRIVE_LINKS.bukuKurikulumPdf} target="_blank" rel="noopener noreferrer" className="editorial-link text-xs">
                <span>Buku Kurikulum PDF</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link href="/akreditasi" className="editorial-link text-xs">
                <span>Portal Akreditasi</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tracer Study Form & Sekretariat */}
      <section className="section section-paper-alt defer-section" id="survei">
        <div className="container editorial-split-wide">
          <StakeholderForm />

          <aside className="stack-md" aria-label="Kontak Resmi dan Lokasi Kampus">
            <div className="dossier-panel dossier-panel-brass">
              <span className="kicker">Sekretariat Program Studi</span>
              <h3>Kontak Resmi &amp; Alamat Kampus</h3>
              <dl className="ledger-dl">
                <div className="ledger-dl-row">
                  <dt>Alamat</dt>
                  <dd>{SITE_INFO.alamat}</dd>
                </div>
                <div className="ledger-dl-row">
                  <dt>Telepon / WA</dt>
                  <dd>
                    {SITE_INFO.telepon}
                    <br />
                    <span className="text-xs text-muted">{SITE_INFO.teleponAlt}</span>
                  </dd>
                </div>
                <div className="ledger-dl-row">
                  <dt>Email Kaprodi</dt>
                  <dd>
                    <a href={`mailto:${SITE_INFO.kaprodiEmail}`}>{SITE_INFO.kaprodiEmail}</a>
                  </dd>
                </div>
                <div className="ledger-dl-row">
                  <dt>Email Institusi</dt>
                  <dd>
                    <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a> ·{' '}
                    <a href={`mailto:${SITE_INFO.pmbEmail}`}>{SITE_INFO.pmbEmail}</a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="editorial-figure">
              <div className="editorial-photo-wrap">
                <iframe
                  title="Peta Lokasi Kampus Institut Teknologi Tangerang Selatan BSD"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=106.6515%2C-6.2710%2C106.6785%2C-6.2500&layer=mapnik"
                  width="600"
                  height="260"
                  loading="lazy"
                  style={{ inlineSize: '100%', blockSize: '16rem', border: 0, display: 'block' }}
                />
              </div>
              <p className="editorial-caption">
                <span>KOMPLEK KOMERSIAL BSD KAV. 9</span>
                <span>SERPONG UTARA · TANGERANG SELATAN</span>
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="section defer-section" id="faq">
        <div className="container">
          <div className="editorial-head">
            <div className="stack-xs">
              <span className="kicker">Informasi Cepat</span>
              <h2 id="faq-heading">Pertanyaan yang Sering Diajukan (FAQ)</h2>
            </div>
            <p className="text-sm text-secondary">
              Ringkasan jawaban mengenai status akreditasi, Kurikulum 2024 Penyesuaian 2026, pilihan kelas
              karyawan, dan akses dokumen RPKPS.
            </p>
          </div>
          <AccordionGroup
            labelledBy="faq-heading"
            items={faqEntries}
            toggleLabelPrefix="pertanyaan umum"
          />
        </div>
      </section>
    </>
  );
}

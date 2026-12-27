import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BookOpen,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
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
    content: <p>{item.a}</p>,
  }));

  return (
    <>
      <PageBanner
        crumb="PMB & Layanan"
        eyebrow="Penerimaan Mahasiswa Baru & Layanan Pemangku Kepentingan"
        title="PMB, Layanan Akademik, Tracer Study & Kontak"
        description="Informasi jalur pendaftaran mahasiswa baru Kelas Reguler & Eksekutif/Karyawan, akses cepat layanan akademik mahasiswa, serta formulir daring Tracer Study dan Survei Kepuasan Pemangku Kepentingan."
        actions={
          <a
            href={SITE_INFO.pmbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>Portal Pendaftaran pmb.itts.ac.id</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        }
      />

      {/* PMB Tracks */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Penerimaan Mahasiswa Baru (PMB ITTS)</span>
            <h2>Pilihan Program Perkuliahan S1 Sistem Informasi</h2>
            <p className="text-secondary">
              Fleksibilitas perkuliahan bagi lulusan SMA/SMK/MA maupun profesional yang ingin meningkatkan kualifikasi
              akademik S1 bergelar <strong>Sarjana Komputer (S.Kom.)</strong>.
            </p>
          </div>

          <div className="card-grid-2">
            <article className="card card-accent stack-sm">
              <span className="badge badge-brand" style={{ justifySelf: 'start' }}>
                <GraduationCap size={14} aria-hidden="true" />
                Jalur Mahasiswa Reguler
              </span>
              <h3>Kelas Reguler (Pagi / Siang)</h3>
              <p className="text-sm text-secondary">
                Diperuntukkan bagi lulusan SMA/SMK/MA sederajat dengan perkuliahan terstruktur di Kampus BSD Kav. 9,
                praktikum intensif di laboratorium komputasi &amp; RPL, kegiatan HMSI, serta program MBKM dan Kerja
                Praktik industri.
              </p>
              <ul className="stack-sm text-sm text-secondary" style={{ paddingInlineStart: '1.15rem' }}>
                <li>Masa studi terencana 8 semester (147 SKS / 53 mata kuliah)</li>
                <li>Tersedia skema Rincian Biaya Kuliah Reguler &amp; jalur beasiswa prestasi ITTS</li>
              </ul>
            </article>

            <article className="card card-accent stack-sm">
              <span className="badge badge-gold" style={{ justifySelf: 'start' }}>
                <ShieldCheck size={14} aria-hidden="true" />
                Jalur Profesional &amp; Konversi
              </span>
              <h3>Kelas Eksekutif / Karyawan &amp; Mahasiswa Transfer</h3>
              <p className="text-sm text-secondary">
                Dirancang khusus bagi karyawan dan praktisi industri di Tangerang Selatan dan Jabodetabek dengan
                jadwal perkuliahan adaptif, dukungan pembelajaran hibrida/E-Learning, serta mekanisme konversi SKS
                transparan bagi mahasiswa transfer/alih jenjang.
              </p>
              <ul className="stack-sm text-sm text-secondary" style={{ paddingInlineStart: '1.15rem' }}>
                <li>Kurikulum OBE yang relevan langsung dengan proyek kerja nyata di kantor/industri</li>
                <li>Informasi jadwal &amp; biaya kuliah Eksekutif melalui WhatsApp PMB resmi {SITE_INFO.telepon}</li>
              </ul>
            </article>
          </div>

          {/* Tautan Layanan Akademik */}
          <div className="card mt-lg stack-md" style={{ background: 'var(--color-surface-tint)' }}>
            <h3>Tautan Layanan Akademik &amp; Dokumen Mahasiswa</h3>
            <div className="pill-group">
              <a href={SITE_INFO.websiteInstitusi} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                Portal Utama itts.ac.id <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a href={SITE_INFO.pmbUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                PMB Online ITTS <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a href={DRIVE_LINKS.rpkpsRootFolder} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                <BookOpen size={14} aria-hidden="true" /> Repositori 53 RPKPS <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a href={DRIVE_LINKS.bukuKurikulumPdf} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                Buku Kurikulum 2024 PDF <ExternalLink size={13} aria-hidden="true" />
              </a>
              <Link href="/akreditasi" className="btn btn-ghost btn-sm">
                Portal Bukti Akreditasi →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tracer Study & Stakeholder Form + Contact Card */}
      <section className="section section-tinted defer-section" id="survei">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Interaksi &amp; Umpan Balik Mutu</span>
            <h2>Tracer Study, Survei Kepuasan &amp; Kontak Resmi Prodi</h2>
            <p className="text-secondary">
              Partisipasi alumni, pengguna lulusan, mahasiswa, dan calon pendaftar sangat berarti dalam siklus
              peningkatan mutu berkelanjutan (PPEPP) Program Studi S1 Sistem Informasi ITTS.
            </p>
          </div>

          <div className="card-grid-2" style={{ alignItems: 'start' }}>
            <StakeholderForm />

            <aside className="stack-md" aria-label="Informasi Kontak dan Lokasi Kampus">
              <div className="card stack-md">
                <h3>Kontak Resmi &amp; Sekretariat Prodi</h3>
                <dl className="stack-sm text-sm">
                  <div className="flex-wrap-gap" style={{ alignItems: 'flex-start' }}>
                    <MapPin size={18} aria-hidden="true" style={{ color: 'var(--color-brand)', marginBlockStart: '0.15rem', flexShrink: 0 }} />
                    <div>
                      <dt className="text-xs text-muted" style={{ fontWeight: 700 }}>Alamat Kampus</dt>
                      <dd>{SITE_INFO.alamat}</dd>
                    </div>
                  </div>
                  <div className="flex-wrap-gap" style={{ alignItems: 'flex-start' }}>
                    <Phone size={18} aria-hidden="true" style={{ color: 'var(--color-brand)', marginBlockStart: '0.15rem', flexShrink: 0 }} />
                    <div>
                      <dt className="text-xs text-muted" style={{ fontWeight: 700 }}>Telepon / WhatsApp Resmi PMB &amp; Omnichannel</dt>
                      <dd>{SITE_INFO.telepon} · {SITE_INFO.teleponAlt}</dd>
                    </div>
                  </div>
                  <div className="flex-wrap-gap" style={{ alignItems: 'flex-start' }}>
                    <Mail size={18} aria-hidden="true" style={{ color: 'var(--color-brand)', marginBlockStart: '0.15rem', flexShrink: 0 }} />
                    <div>
                      <dt className="text-xs text-muted" style={{ fontWeight: 700 }}>Email Resmi</dt>
                      <dd>
                        Kaprodi SI: <a href={`mailto:${SITE_INFO.kaprodiEmail}`}>{SITE_INFO.kaprodiEmail}</a>
                        <br />
                        Institusi &amp; PMB: <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a> ·{' '}
                        <a href={`mailto:${SITE_INFO.pmbEmail}`}>{SITE_INFO.pmbEmail}</a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="card stack-sm">
                <h3>Lokasi Kampus BSD Serpong Utara</h3>
                <p className="text-xs text-muted">
                  Komplek Komersial BSD Kav. 9, Jl. Raya Serpong, Kota Tangerang Selatan — dekat akses stasiun KRL
                  Serpong/Rawa Buntu dan kawasan industri digital BSD City.
                </p>
                <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
                  <iframe
                    title="Peta Lokasi Kampus Institut Teknologi Tangerang Selatan BSD"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=106.6515%2C-6.2710%2C106.6785%2C-6.2500&layer=mapnik"
                    width="600"
                    height="260"
                    loading="lazy"
                    style={{ inlineSize: '100%', blockSize: '16rem', border: 0, display: 'block' }}
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section defer-section" id="faq">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Pertanyaan Umum</span>
            <h2 id="faq-heading">FAQ Akreditasi, Kurikulum 2024 &amp; PMB</h2>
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

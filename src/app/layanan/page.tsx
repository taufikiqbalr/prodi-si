import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { AccordionGroup, type AccordionEntry } from '@/components/AccordionGroup';
import { StakeholderForm } from '@/components/StakeholderForm';
import { DRIVE_LINKS, SITE_INFO } from '@/data/site';
import styles from './layanan.module.css';

export const metadata: Metadata = {
  title: 'Pendaftaran dan layanan akademik',
  description:
    'Bandingkan jadwal kelas S1 Sistem Informasi ITTS, cek syarat pendaftaran, buka dokumen kuliah, atau hubungi tim PMB dan program studi.',
};

const phone = SITE_INFO.telepon.replace(/\D/g, '').replace(/^0/, '62');
const whatsapp = `https://wa.me/${phone}`;
const campusMap = 'https://maps.app.goo.gl/aDnQxqV6PmEQpXXd7';

const admissionLinks = [
  { label: 'Syarat pendaftaran', href: `${SITE_INFO.websiteInstitusi}/syarat` },
  { label: 'Jadwal pendaftaran', href: `${SITE_INFO.websiteInstitusi}/jadwal` },
  { label: 'Langkah pendaftaran', href: `${SITE_INFO.websiteInstitusi}/alur-pendaftaran` },
  { label: 'Jalur masuk dan beasiswa', href: `${SITE_INFO.websiteInstitusi}/jalur-seleksi` },
];

const studyLinks = [
  { label: 'Daftar mata kuliah', href: '/kurikulum' },
  { label: 'Buku kurikulum (PDF)', href: DRIVE_LINKS.bukuKurikulumPdf },
  { label: 'Rencana perkuliahan (RPKPS)', href: DRIVE_LINKS.rpkpsRootFolder },
  { label: 'ITTS Open Course', href: 'https://opencourse.itts.ac.id/' },
];

function ServiceLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className={styles.links}>
      {links.map(({ label, href }) => (
        <li key={href}>
          {href.startsWith('/') ? (
            <Link href={href}>{label} <ArrowRight size={17} aria-hidden="true" /></Link>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

const faqEntries: AccordionEntry[] = [
  {
    id: 'biaya',
    summary: 'Berapa biaya kuliah Sistem Informasi?',
    content: (
      <p>
        Untuk rincian biaya sesuai kelas dan gelombang pendaftaran, hubungi{' '}
        <a href={whatsapp}>tim PMB lewat WhatsApp</a>. Sebutkan program S1 Sistem Informasi
        dan pilihan kelas Anda.
      </p>
    ),
  },
  {
    id: 'konversi',
    summary: 'Bagaimana jika saya pindah kampus atau melanjutkan dari D3?',
    content: (
      <p>
        Pilih jalur alih jenjang atau pindahan di <a href={SITE_INFO.pmbUrl}>portal PMB</a>.
        Siapkan transkrip nilai untuk wawancara dengan ketua program studi. Hasil konversi
        menentukan mata kuliah yang masih perlu Anda ambil.
      </p>
    ),
  },
  {
    id: 'akreditasi',
    summary: 'Apa status akreditasi program studi?',
    content: (
      <p>
        S1 Sistem Informasi ITTS terakreditasi {SITE_INFO.akreditasiPeringkat} untuk periode{' '}
        {SITE_INFO.akreditasiBerlaku}. Lihat <Link href="/akreditasi">dokumen akreditasi</Link>.
      </p>
    ),
  },
  {
    id: 'studi',
    summary: 'Apa yang dipelajari di Sistem Informasi?',
    content: (
      <p>
        Anda akan mempelajari cara kerja organisasi, merancang aplikasi, dan menggunakan data
        untuk mengambil keputusan bisnis. Buka <Link href="/kurikulum">katalog mata kuliah</Link>{' '}
        untuk melihat materi, jumlah SKS, dan rencana belajar per semester.
      </p>
    ),
  },
  {
    id: 'alumni',
    summary: 'Bagaimana alumni dan pengguna lulusan bisa memberi masukan?',
    content: (
      <p>
        Buka <a href="#survei">formulir pesan</a> dan pilih topik tracer study atau survei
        kepuasan. Tinjau drafnya di aplikasi email Anda, lalu kirim ke ketua program studi.
      </p>
    ),
  },
];

export default function LayananPage() {
  return (
    <>
      <PageBanner
        crumb="Layanan"
        eyebrow="S1 Sistem Informasi"
        title="Pendaftaran dan layanan akademik"
        description="Pilih jadwal kuliah, cari dokumen untuk semester ini, atau hubungi program studi."
        actions={
          <>
            <a href={SITE_INFO.pmbUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              Buka portal PMB <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="#kontak" className="btn btn-outline btn-sm">Kontak kampus</a>
          </>
        }
      />

      <section className="section" id="pmb">
        <div className="container editorial-split-wide">
          <div className="stack-md">
            <div className="stack-xs">
              <span className="kicker">Penerimaan mahasiswa baru</span>
              <h2>Pilihan kelas</h2>
              <p className="text-secondary">
                Kedua kelas mengikuti kurikulum 147 SKS selama delapan semester dan
                memberikan gelar {SITE_INFO.gelar}.
              </p>
            </div>
            <dl className={styles.schedule}>
              <div>
                <dt>Reguler 1</dt>
                <dd>
                  <strong>08.00–16.00 WIB</strong>
                  <span>Senin–Jumat, tatap muka di kampus BSD.</span>
                </dd>
              </div>
              <div>
                <dt>Reguler 2</dt>
                <dd>
                  <strong>17.00–21.00 WIB</strong>
                  <span>Senin–Jumat, kombinasi tatap muka dan daring untuk Anda yang bekerja.</span>
                </dd>
              </div>
            </dl>
            <p className="text-sm text-secondary">
              Waktu kuliah mengacu pada <a href={`${SITE_INFO.websiteInstitusi}/faq`}>panduan ITTS</a>.
              Konfirmasikan jadwal semester dan biaya kelas pilihan Anda ke tim PMB.
            </p>
            <div className="flex-wrap-gap">
              <a href={whatsapp} className="btn btn-primary">
                <MessageCircle size={17} aria-hidden="true" /> Tanya PMB di WhatsApp
              </a>
              <a className="editorial-link" href="#faq">Pertanyaan umum <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>

          <div className="stack-lg">
            <nav className="stack-sm" aria-labelledby="pendaftaran">
              <h3 id="pendaftaran">Sebelum mendaftar</h3>
              <ServiceLinks links={admissionLinks} />
            </nav>
            <nav className="stack-sm" aria-labelledby="akademik">
              <h3 id="akademik">Perkuliahan</h3>
              <ServiceLinks links={studyLinks} />
              <div>
                <a href="#survei" className="editorial-link">
                  Tracer study dan survei <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </nav>
          </div>
        </div>
      </section>

      <section className={`section section-paper-alt ${styles.inquiry}`} id="survei">
        <div className="container editorial-split-wide">
          <StakeholderForm />

          <aside className={`stack-md ${styles.contact}`} id="kontak" aria-labelledby="contact-title">
            <div className="stack-xs">
              <span className="kicker">Sekretariat</span>
              <h2 id="contact-title">Kontak kampus</h2>
            </div>
            <dl className="stack-sm">
              <div>
                <dt>Telepon dan WhatsApp PMB</dt>
                <dd><a href={`tel:+${phone}`}>{SITE_INFO.telepon}</a> · <a href={whatsapp}>WhatsApp</a></dd>
              </div>
              <div>
                <dt>Pendaftaran</dt>
                <dd><a href={`mailto:${SITE_INFO.pmbEmail}`}>{SITE_INFO.pmbEmail}</a></dd>
              </div>
              <div>
                <dt>Ketua program studi</dt>
                <dd><a href={`mailto:${SITE_INFO.kaprodiEmail}`}>{SITE_INFO.kaprodiEmail}</a></dd>
              </div>
              <div>
                <dt>Informasi umum</dt>
                <dd><a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a></dd>
              </div>
            </dl>
            <div className="stack-sm">
              <p className="text-sm text-secondary">{SITE_INFO.alamat}</p>
              <iframe
                className={styles.map}
                title="Lokasi kampus ITTS di Jalan Raya Serpong"
                src="https://www.openstreetmap.org/export/embed.html?bbox=106.6517%2C-6.2778%2C106.6617%2C-6.2711&layer=mapnik&marker=-6.2744472%2C106.6567018"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div>
                <a href={campusMap} target="_blank" rel="noopener noreferrer" className="editorial-link">
                  <MapPin size={16} aria-hidden="true" /> Buka di Google Maps <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" id="faq">
        <div className={`container stack-md ${styles.faq}`}>
          <h2 id="faq-heading">Pertanyaan umum</h2>
          <AccordionGroup
            labelledBy="faq-heading"
            items={faqEntries}
            showToggleAll={false}
          />
        </div>
      </section>
    </>
  );
}

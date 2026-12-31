import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/styles/globals.css';
import '@/styles/navigation.css';
import '@/styles/motion.css';
import { PageMotion } from '@/components/PageMotion';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { searchIndex } from '@/data/search';
import { SITE_INFO } from '@/data/site';

const sourceSans = localFont({
  src: './fonts/source-sans-3-latin-wght-normal.woff2',
  weight: '200 900',
  variable: '--font-source-sans',
});

const newsreader = localFont({
  src: [
    { path: './fonts/newsreader-latin-wght-normal.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/newsreader-latin-wght-italic.woff2', weight: '200 800', style: 'italic' },
  ],
  variable: '--font-newsreader',
  preload: false,
  adjustFontFallback: 'Times New Roman',
});

const jakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--font-jakarta',
});

const plexMono = localFont({
  src: './fonts/ibm-plex-mono-latin-500-normal.woff2',
  weight: '500',
  variable: '--font-plex-mono',
  preload: false,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://prodi-si-blush.vercel.app'),
  title: {
    default: 'Program Studi S1 Sistem Informasi — Institut Teknologi Tangerang Selatan (ITTS)',
    template: '%s · S1 Sistem Informasi ITTS',
  },
  description:
    'Kenali S1 Sistem Informasi ITTS di Tangerang Selatan. Telusuri mata kuliah, profil dosen, riset, layanan akademik, dan pendaftaran mahasiswa baru.',
  keywords: [
    'Sistem Informasi ITTS',
    'Institut Teknologi Tangerang Selatan',
    'Kurikulum OBE 2024',
    'LAM INFOKOM',
    'RPKPS Sistem Informasi',
    'Fakultas Ilmu Komputer ITTS',
    'BSD Tangerang Selatan',
  ],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    images: [{ url: '/images/itts-komunitas.webp', width: 1280, height: 853, alt: 'Peserta WordPress Campus Connect di ITTS' }],
    siteName: 'Program Studi S1 Sistem Informasi ITTS',
    title: 'Program Studi S1 Sistem Informasi — ITTS',
    description:
      'Temukan kurikulum, dosen, riset, dan pilihan kelas S1 Sistem Informasi ITTS.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: `${SITE_INFO.prodiName} — ${SITE_INFO.universitas}`,
  alternateName: 'S1 Sistem Informasi ITTS',
  url: 'https://prodi-si-blush.vercel.app',
  email: SITE_INFO.email,
  telephone: SITE_INFO.telepon,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Komplek Komersial BSD Kav. 9, Jl. Raya Serpong, Lengkong Karya',
    addressLocality: 'Serpong Utara, Tangerang Selatan',
    addressRegion: 'Banten',
    postalCode: '15331',
    addressCountry: 'ID',
  },
  parentOrganization: {
    '@type': 'CollegeOrUniversity',
    name: SITE_INFO.universitas,
    url: SITE_INFO.websiteInstitusi,
  },
};

const fouchScript = `(function(){try{var s=localStorage.getItem('color-scheme');if(s==='light'||s==='dark'){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute('content',s);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${sourceSans.variable} ${newsreader.variable} ${jakarta.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: fouchScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link visually-hidden">
          Lewati ke konten utama
        </a>
        <SiteHeader index={searchIndex} />
        <PageMotion>{children}</PageMotion>
        <SiteFooter />
      </body>
    </html>
  );
}

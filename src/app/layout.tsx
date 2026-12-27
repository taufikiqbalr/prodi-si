import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Newsreader, Plus_Jakarta_Sans } from 'next/font/google';
import '@/styles/globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SITE_INFO } from '@/data/site';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'Program Studi S1 Sistem Informasi — Institut Teknologi Tangerang Selatan (ITTS)',
    template: '%s · S1 Sistem Informasi ITTS',
  },
  description:
    'Portal resmi Program Studi S1 Sistem Informasi, Fakultas Ilmu Komputer, Institut Teknologi Tangerang Selatan (ITTS). Kurikulum OBE 2024 (Penyesuaian 2026 — 53 MK / 147 SKS), Repositori 53 RPKPS, Akreditasi LAM INFOKOM, Dosen, Riset & PkM, serta Layanan Akademik.',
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
    siteName: 'Program Studi S1 Sistem Informasi ITTS',
    title: 'Program Studi S1 Sistem Informasi — ITTS',
    description:
      'Portal informasi akademik, Kurikulum OBE 2024 (53 MK & RPKPS terbuka), Transparansi 9 Kriteria LAM INFOKOM, Riset & PkM, serta PMB S1 Sistem Informasi ITTS.',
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
      className={`${newsreader.variable} ${jakarta.variable} ${plexMono.variable}`}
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
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

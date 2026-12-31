import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container stack-md">
        <span className="kicker">404</span>
        <h1 id="main-content" tabIndex={-1}>Halaman tidak ditemukan</h1>
        <p>Periksa alamat halaman atau gunakan pencarian di bagian atas untuk menemukan informasi yang kamu perlukan.</p>
        <div className="flex-wrap-gap">
          <Link href="/" className="btn btn-primary">Ke beranda <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link href="/layanan" className="btn btn-outline">Layanan akademik</Link>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  crumb: string;
  eyebrow?: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export function PageBanner({ crumb, eyebrow, title, description, actions }: PageBannerProps) {
  return (
    <section className="page-banner">
      <div className="container">
        <div className="banner-trail">
          <nav aria-label="Jejak halaman">
            <ol className="breadcrumb">
              <li><Link href="/">Beranda</Link></li>
              <li aria-hidden="true"><ChevronRight size={15} /></li>
              <li aria-current="page">{crumb}</li>
            </ol>
          </nav>
          {eyebrow && <span>{eyebrow}</span>}
        </div>
        <h1 id="main-content" tabIndex={-1}>{title}</h1>
        <p>{description}</p>
        {actions && <div className="banner-actions">{actions}</div>}
      </div>
    </section>
  );
}

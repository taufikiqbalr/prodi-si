import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  crumb: string;
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export function PageBanner({ crumb, eyebrow, title, description, actions }: PageBannerProps) {
  return (
    <section className="page-banner">
      <div className="container page-banner-inner">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb">
            <li>
              <Link href="/">Beranda</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>

        <span className="eyebrow">{eyebrow}</span>
        <h1 id="main-content" tabIndex={-1}>
          {title}
        </h1>
        <p className="hero-lead">{description}</p>
        {actions && <div className="hero-actions">{actions}</div>}
      </div>
    </section>
  );
}

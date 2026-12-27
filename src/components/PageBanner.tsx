import Link from 'next/link';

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
      <div className="container page-banner-grid">
        <div className="stack-xs">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li>
                <Link href="/">Beranda</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{crumb}</li>
            </ol>
          </nav>
          <span className="kicker">{eyebrow}</span>
          <h1 id="main-content" tabIndex={-1} style={{ marginBlockStart: '0.35rem' }}>
            {title}
          </h1>
        </div>

        <div className="stack-sm">
          <p className="text-sm text-secondary" style={{ lineHeight: 1.72 }}>
            {description}
          </p>
          {actions && <div className="flex-wrap-gap">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ExternalLink, Menu } from 'lucide-react';
import { DRIVE_LINKS, SITE_INFO } from '@/data/site';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil' },
  { href: '/kurikulum', label: 'Kurikulum' },
  { href: '/dosen', label: 'Dosen' },
  { href: '/akreditasi', label: 'Akreditasi' },
  { href: '/riset-pkm', label: 'Riset & PkM' },
  { href: '/kemahasiswaan', label: 'Mahasiswa' },
  { href: '/layanan', label: 'Layanan' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastCollapsedWidth = 0;

    const syncLayout = () => {
      const wasWide = header.classList.contains('is-wide');
      if (!wasWide && inner.clientWidth <= lastCollapsedWidth && lastCollapsedWidth > 0) {
        return;
      }

      const wasOpen = !wasWide && menu.matches(':popover-open');
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        lastCollapsedWidth = 0;
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        lastCollapsedWidth = inner.clientWidth;
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // ignore if already open
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    syncLayout();

    const ro = new ResizeObserver(() => {
      syncLayout();
    });
    ro.observe(header);
    ro.observe(menu);

    return () => {
      ro.disconnect();
    };
  }, []);

  const handleLinkClick = () => {
    const menu = menuRef.current;
    if (menu && menu.hasAttribute('popover') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // ignore if already closed
      }
    }
  };

  return (
    <>
      <div className="top-ribbon">
        <div className="container top-ribbon-inner">
          <div className="top-ribbon-meta">
            <span className="ribbon-badge">Kode Prodi 57201 · Akreditasi LAM INFOKOM</span>
            <span>Fakultas Ilmu Komputer — Institut Teknologi Tangerang Selatan (BSD Serpong Utara)</span>
          </div>
          <div className="top-ribbon-links">
            <a href={DRIVE_LINKS.rpkpsRootFolder} target="_blank" rel="noopener noreferrer">
              Repositori 53 RPKPS
            </a>
            <a href={DRIVE_LINKS.bukuKurikulumPdf} target="_blank" rel="noopener noreferrer">
              Buku Kurikulum PDF
            </a>
            <a href={SITE_INFO.websiteInstitusi} target="_blank" rel="noopener noreferrer">
              itts.ac.id
            </a>
          </div>
        </div>
      </div>

      <header ref={headerRef} className="site-header">
        <div ref={innerRef} className="container header-inner">
          <Link href="/" className="site-brand">
            <img
              src="/images/logo-itts.png"
              alt="Lambang Institut Teknologi Tangerang Selatan"
              width={44}
              height={44}
              className="site-brand-logo"
              fetchPriority="high"
            />
            <span className="site-brand-text">
              <span className="site-brand-title">S1 Sistem Informasi</span>
              <span className="site-brand-sub">Fakultas Ilmu Komputer · ITTS</span>
            </span>
          </Link>

          <div className="header-nav-wrap">
            <nav className="site-nav" aria-label="Utama">
              <button
                type="button"
                className="menu-button"
                popoverTarget="site-menu"
                popoverTargetAction="toggle"
                aria-controls="site-menu"
              >
                <Menu size={18} aria-hidden="true" />
                <span>Menu</span>
              </button>

              <ul
                ref={menuRef}
                id="site-menu"
                className="site-menu"
                {...({ popover: 'auto' } as Record<string, string>)}
              >
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        onClick={handleLinkClick}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                <li className="mobile-only-pmb">
                  <a
                    href={SITE_INFO.pmbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                    onClick={handleLinkClick}
                  >
                    <span>Daftar PMB ITTS</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>

            <div className="header-actions">
              <ThemeToggle />
              <a
                href={SITE_INFO.pmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm header-pmb-cta"
              >
                <span>Daftar PMB</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

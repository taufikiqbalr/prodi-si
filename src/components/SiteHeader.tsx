'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Landmark, Menu, X } from 'lucide-react';
import { SITE_INFO } from '@/data/site';
import { navigation, type SearchEntry } from '@/data/navigation';
import { ThemeToggle } from './ThemeToggle';
import { SiteSearch } from './SiteSearch';

export function SiteHeader({ index }: { index: SearchEntry[] }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const [group, setGroup] = useState('');
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function collapse() {
    setExpanded(false);
    setGroup('');
  }

  useEffect(collapse, [pathname]);

  useEffect(() => {
    if (!expanded && !group) return;
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) collapse();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (group) {
        header.current?.querySelector<HTMLButtonElement>('.nav-group[aria-expanded=true]')?.focus();
        setGroup('');
      } else {
        toggle.current?.focus();
        setExpanded(false);
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [expanded, group]);

  return (
    <>
      <div className="utility">
        <div className="container">
          <span><Landmark size={15} aria-hidden="true" />{SITE_INFO.universitas}</span>
          <div>
            <a href={SITE_INFO.websiteInstitusi} target="_blank" rel="noopener noreferrer">
              Portal ITTS <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <Link href="/layanan#kontak">Kontak</Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
      <header ref={header} className="site-header">
        <div className="container header-inner">
          <Link href="/" className="site-brand" onClick={collapse}>
            <img src="/images/lambang-itts.webp" alt="ITTS" width={48} height={48} />
            <span>Sistem Informasi<small>Fakultas Ilmu Komputer</small></span>
          </Link>
          <button type="button" className="nav-icon nav-toggle" ref={toggle}
            aria-label={expanded ? 'Tutup menu' : 'Buka menu'} aria-controls="main-nav"
            aria-expanded={expanded} onClick={() => { setExpanded(!expanded); setGroup(''); }}>
            {expanded ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav aria-label="Utama" id="main-nav" className={expanded ? 'expanded' : ''}>
            {navigation.map(({ label, href, links }) => {
              if (href) return (
                <Link href={href} key={href} aria-current={pathname === href ? 'page' : undefined} onClick={collapse}>
                  {label}
                </Link>
              );
              const active = links?.some(item => item.href === pathname);
              return (
                <div className="nav-parent" key={label} onBlur={e => {
                  if (group === label && !e.currentTarget.contains(e.relatedTarget)) setGroup('');
                }}>
                  <button type="button" className="nav-group" data-active={active} aria-expanded={group === label}
                    aria-controls={'links-' + label} onClick={() => setGroup(group === label ? '' : label)}>
                    {label} <ChevronDown size={15} aria-hidden="true" />
                  </button>
                  <div className="nav-links" id={'links-' + label} hidden={group !== label}>
                    {links?.map(item => (
                      <Link href={item.href} key={item.href} onClick={collapse}
                        aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>
                    ))}
                  </div>
                </div>
              );
            })}
            <a href={SITE_INFO.pmbUrl} className="mobile-apply" onClick={collapse} target="_blank" rel="noopener noreferrer">
              Daftar PMB <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
          <div className="header-actions">
            <SiteSearch index={index} onOpen={collapse} />
            <a href={SITE_INFO.pmbUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              Daftar PMB <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

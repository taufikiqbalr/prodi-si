'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RESEARCH_AND_PKM } from '@/data/research';

const CATEGORIES = [
  'ALL',
  'Penelitian & Publikasi',
  'Pengabdian Masyarakat (PkM)',
  'Event & Kolaborasi',
] as const;

export function ResearchRepository() {
  const [category, setCategory] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_AND_PKM.filter((item) => {
      if (category !== 'ALL' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.authors.toLowerCase().includes(q) ||
        item.venue.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <div className="stack-lg">
      <search>
        <div className="filter-bar">
          <div className="filter-row">
            <div className="form-field" style={{ flex: '1 1 20rem' }}>
              <label htmlFor="research-search" className="form-label">
                Cari Judul Riset, Publikasi SINTA, Kegiatan PkM, atau Kata Kunci
              </label>
              <input
                id="research-search"
                type="search"
                className="form-control"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Contoh: Looker Studio, Tabular, Orange, WordPress, AI..."
                autoCorrect="off"
                spellCheck={false}
              />
            </div>
          </div>

          <div className="tab-strip" role="group" aria-label="Filter Kategori Tridharma">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className="tab-btn"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat === 'ALL' ? `Semua Karya (${RESEARCH_AND_PKM.length})` : cat}
              </button>
            ))}
          </div>

          <div className="mono text-xs text-muted" role="status" aria-live="polite">
            MENAMPILKAN {filtered.length} DARI {RESEARCH_AND_PKM.length} PUBLIKASI &amp; KEGIATAN TRIDHARMA 2026
          </div>
        </div>
      </search>

      <div className="editorial-list">
        {filtered.map((item, idx) => (
          <article key={item.id} className="editorial-row">
            <div className="stack-xs">
              <span className="index-num">0{idx + 1}</span>
              <span className="mono text-xs text-muted">{item.year}</span>
            </div>

            <div className="stack-xs">
              <span className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                {item.category.toUpperCase()}
              </span>
              <h3>{item.title}</h3>
              <p className="text-sm" style={{ fontWeight: 500 }}>
                {item.authors}
              </p>
              <p className="text-xs text-muted">{item.venue}</p>
            </div>

            <div className="stack-sm">
              <p className="text-sm text-secondary">{item.summary}</p>
              <p className="mono text-xs text-muted">{item.keywords.join(' · ')}</p>
              {item.link && (
                <div>
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-xs"
                  >
                    <span>{item.link.label}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

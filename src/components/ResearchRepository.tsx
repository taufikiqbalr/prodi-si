'use client';

import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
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

          <div className="pill-group" role="group" aria-label="Filter Kategori Tridharma">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className="pill-btn"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat === 'ALL' ? `Semua Karya (${RESEARCH_AND_PKM.length})` : cat}
              </button>
            ))}
          </div>

          <div className="flex-wrap-gap text-sm text-muted" role="status" aria-live="polite">
            <Search size={15} aria-hidden="true" />
            <span>
              Menampilkan <strong>{filtered.length}</strong> publikasi &amp; kegiatan Tridharma 2026.
            </span>
          </div>
        </div>
      </search>

      <div className="stack-md">
        {filtered.map((item) => (
          <article key={item.id} className="card card-accent stack-sm">
            <div className="flex-wrap-gap justify-between">
              <div className="flex-wrap-gap">
                <span className="badge badge-brand">{item.category}</span>
                <span className="badge">{item.cluster}</span>
              </div>
              <span className="code-chip">{item.year}</span>
            </div>

            <h3>{item.title}</h3>
            <p className="text-sm" style={{ fontWeight: 600, color: 'var(--color-navy)' }}>
              {item.authors}
            </p>
            <p className="text-xs text-muted">{item.venue}</p>
            <p className="text-sm text-secondary">{item.summary}</p>

            <div
              className="flex-wrap-gap justify-between"
              style={{ paddingBlockStart: '0.6rem', borderBlockStart: '1px solid var(--color-border)' }}
            >
              <div className="flex-wrap-gap">
                {item.keywords.map((kw) => (
                  <span key={kw} className="badge">
                    {kw}
                  </span>
                ))}
              </div>
              {item.link && (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <span>{item.link.label}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

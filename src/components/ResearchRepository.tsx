'use client';

import { ArrowUpRight } from 'lucide-react';
import { RESEARCH_AND_PKM, RESEARCH_ROADMAP } from '@/data/research';
import { DirectoryFilters, matchesQuery, useDirectoryFilters } from './DirectoryFilters';
import styles from './DirectoryFilters.module.css';

const categories = [
  { value: 'penelitian', label: 'Penelitian & Publikasi' },
  { value: 'pkm', label: 'Pengabdian Masyarakat (PkM)' },
  { value: 'kegiatan', label: 'Event & Kolaborasi' },
];
const clusters = RESEARCH_ROADMAP.map((entry, i) => ({
  value: String(i + 1),
  label: entry.cluster.replace(/^Klaster \d+ · /, ''),
})).filter(({ label }) => RESEARCH_AND_PKM.some((item) => item.cluster === label));
const selectors = [
  { key: 'kategori', label: 'Kategori', all: 'Semua kategori', options: categories },
  { key: 'klaster', label: 'Klaster riset', all: 'Semua klaster', options: clusters },
];

export function ResearchRepository() {
  const filters = useDirectoryFilters(selectors);
  const { q, kategori, klaster } = filters.values;
  const category = categories.find((entry) => entry.value === kategori)?.label;
  const cluster = clusters.find((entry) => entry.value === klaster)?.label;
  const query = RESEARCH_AND_PKM.find(({ id }) => id === q)?.title ?? q;
  const filtered = RESEARCH_AND_PKM.filter((item) => {
    if (category && item.category !== category) return false;
    if (cluster && item.cluster !== cluster) return false;
    return matchesQuery(query, [
      item.title, item.authors, item.venue, item.summary, item.category, item.cluster,
      String(item.year), ...item.keywords,
    ]);
  });

  return (
    <div className="stack-md">
      <h2 className="visually-hidden">Arsip riset dan kegiatan</h2>
      <DirectoryFilters
        {...filters}
        values={{ ...filters.values, q: query }}
        label="Cari riset dan kegiatan"
        hint="Judul, penulis, atau tahun"
        result={`${filtered.length} dari ${RESEARCH_AND_PKM.length} karya dan kegiatan`}
        empty={filtered.length === 0}
      />

      {filtered.length > 0 && (
        <div className="editorial-list">
          {filtered.map((item) => (
            <article key={item.id} className="editorial-row" id={item.id}>
              <span className="index-num">{item.year}</span>
              <div className="stack-xs">
                <span className={`text-xs ${styles.topic}`}>{item.category}</span>
                <h3>{item.title}</h3>
                <p className="text-sm">{item.authors}</p>
                <p className="text-xs text-muted">{item.venue}</p>
              </div>
              <div className="stack-sm">
                <p className="text-sm text-secondary">{item.summary}</p>
                <p className="text-xs text-secondary">
                  <strong>Klaster</strong> · {item.cluster}
                </p>
                <p className="text-xs text-muted">{item.keywords.join(' · ')}</p>
                {item.link && (
                  <div>
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      {item.link.label}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

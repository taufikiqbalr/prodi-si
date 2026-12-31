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
    <div>
      <h2 className="visually-hidden">Arsip riset dan kegiatan</h2>
      <DirectoryFilters
        {...filters}
        values={{ ...filters.values, q: query }}
        label="Cari riset dan kegiatan"
        hint="Judul, penulis, atau tahun"
        count={filtered.length}
        total={RESEARCH_AND_PKM.length}
        noun="karya dan kegiatan"
      />

      {filtered.length > 0 && (
        <div className="editorial-list">
          {filtered.map((item) => (
            <article key={item.id} className={styles.research} id={item.id}>
              <div className={styles.citation}>
                <p className={styles.category}>
                  <span>{item.category}</span>
                  <time dateTime={String(item.year)}>{item.year}</time>
                </p>
                <h3>{item.title}</h3>
                <p>{item.authors}</p>
                <p className={styles.venue}>{item.venue}</p>
                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    {item.link.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
              <div className={styles.abstract}>
                <p>{item.summary}</p>
                <dl>
                  <dt>Klaster</dt>
                  <dd>{item.cluster}</dd>
                  <dt>Kata kunci</dt>
                  <dd>{item.keywords.join(', ')}</dd>
                </dl>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

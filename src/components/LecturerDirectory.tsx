'use client';

import { useMemo, useState } from 'react';
import { Mail } from 'lucide-react';
import { EXPERTISE_GROUPS, LECTURERS } from '@/data/lecturers';

function initials(name: string) {
  const clean = name
    .replace(/^(Dr\.|Ir\.|Prof\.)\s*/gi, '')
    .split(',')[0]
    .trim();
  const parts = clean.split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')).toUpperCase();
}

export function LecturerDirectory() {
  const [group, setGroup] = useState<string>('ALL');
  const [homebase, setHomebase] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LECTURERS.filter((d) => {
      if (group !== 'ALL' && d.expertiseGroup !== group) return false;
      if (homebase !== 'ALL' && d.homebase !== homebase) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.role.toLowerCase().includes(q) ||
        d.nuptk.toLowerCase().includes(q) ||
        d.specialties.some((s) => s.toLowerCase().includes(q)) ||
        d.coursesTaught.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [group, homebase, query]);

  return (
    <div className="stack-lg">
      <search>
        <div className="filter-bar">
          <div className="filter-row">
            <div className="form-field" style={{ flex: '1 1 20rem' }}>
              <label htmlFor="lecturer-search" className="form-label">
                Cari Dosen, NUPTK, Bidang Kepakaran, atau Kode MK
              </label>
              <input
                id="lecturer-search"
                type="search"
                className="form-control"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Contoh: Taufik, COBIT, ERP, SI225, NUPTK..."
                autoCorrect="off"
                spellCheck={false}
              />
            </div>

            <div className="form-field" style={{ flex: '0 1 17rem' }}>
              <label htmlFor="homebase-filter" className="form-label">
                Unit / Homebase
              </label>
              <select
                id="homebase-filter"
                className="form-control"
                value={homebase}
                onChange={(e) => setHomebase(e.target.value)}
              >
                <option value="ALL">Semua Dosen &amp; Pimpinan ({LECTURERS.length})</option>
                <option value="Sistem Informasi">Dosen Prodi Sistem Informasi (9)</option>
                <option value="Pimpinan & Lintas Prodi FIK">Pimpinan ITTS &amp; Lintas FIK (3)</option>
              </select>
            </div>
          </div>

          <div className="tab-strip" role="group" aria-label="Filter Kelompok Keahlian">
            <button
              type="button"
              className="tab-btn"
              aria-pressed={group === 'ALL'}
              onClick={() => setGroup('ALL')}
            >
              Semua Kelompok ({LECTURERS.length})
            </button>
            {EXPERTISE_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                className="tab-btn"
                aria-pressed={group === g.id}
                onClick={() => setGroup(g.id)}
              >
                {g.id}
              </button>
            ))}
          </div>

          <div className="flex-wrap-gap justify-between mono text-xs text-muted" role="status" aria-live="polite">
            <span>
              MENAMPILKAN {filtered.length} DARI {LECTURERS.length} PROFIL DOSEN TERDAFTAR
            </span>
            {(group !== 'ALL' || homebase !== 'ALL' || query) && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setGroup('ALL');
                  setHomebase('ALL');
                  setQuery('');
                }}
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>
      </search>

      {filtered.length === 0 ? (
        <p className="text-secondary" style={{ paddingBlock: '2rem' }}>
          Tidak ada dosen yang cocok dengan kriteria pencarian.
        </p>
      ) : (
        <div className="editorial-list">
          {filtered.map((d) => (
            <div key={d.id} className="cq-card-wrap">
              <article className="faculty-entry">
                <div className="monogram-seal" aria-hidden="true">
                  {initials(d.name)}
                </div>

                <div className="stack-xs">
                  <span className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                    {d.homebase.toUpperCase()} · {d.expertiseGroup.toUpperCase()}
                  </span>
                  <h3>{d.name}</h3>
                  <p className="text-sm text-secondary">{d.role}</p>
                  <p className="mono text-xs text-muted">
                    NUPTK: {d.nuptk}
                    {d.nidn ? ` · NIDN: ${d.nidn}` : ''}
                  </p>
                </div>

                <div className="stack-xs">
                  <p className="text-sm text-secondary">
                    <strong style={{ color: 'var(--color-ink)' }}>Kepakaran:</strong>{' '}
                    {d.specialties.join(' · ')}
                  </p>
                  <p className="mono text-xs text-muted">
                    MK Ampu: {d.coursesTaught.join(', ')}
                  </p>
                  {d.email && (
                    <div>
                      <a href={`mailto:${d.email}`} className="editorial-link text-xs">
                        <Mail size={13} aria-hidden="true" />
                        <span>{d.email}</span>
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

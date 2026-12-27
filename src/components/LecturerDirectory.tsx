'use client';

import { useMemo, useState } from 'react';
import { BookOpen, Mail, Search } from 'lucide-react';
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
            <div className="form-field" style={{ flex: '1 1 18rem' }}>
              <label htmlFor="lecturer-search" className="form-label">
                Cari Dosen, NUPTK, Bidang Keahlian, atau Kode MK
              </label>
              <div style={{ position: 'relative' }}>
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
            </div>

            <div className="form-field" style={{ flex: '0 1 16rem' }}>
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

          <div className="stack-sm">
            <span className="text-xs text-muted" style={{ fontWeight: 700 }}>
              Filter Kelompok Keahlian:
            </span>
            <div className="pill-group" role="group" aria-label="Filter Kelompok Keahlian">
              <button
                type="button"
                className="pill-btn"
                aria-pressed={group === 'ALL'}
                onClick={() => setGroup('ALL')}
              >
                Semua Kelompok ({LECTURERS.length})
              </button>
              {EXPERTISE_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={group === g.id}
                  onClick={() => setGroup(g.id)}
                >
                  {g.id}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-wrap-gap justify-between text-sm text-muted" role="status" aria-live="polite">
            <span className="flex-wrap-gap">
              <Search size={15} aria-hidden="true" />
              Menampilkan <strong>{filtered.length}</strong> dari {LECTURERS.length} profil dosen terdaftar.
            </span>
            {(group !== 'ALL' || homebase !== 'ALL' || query) && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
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
        <div className="card" style={{ textAlign: 'center', paddingBlock: '2.5rem' }}>
          <p className="text-secondary">Tidak ada dosen yang cocok dengan kriteria pencarian.</p>
        </div>
      ) : (
        <div className="card-grid-2">
          {filtered.map((d) => (
            <div key={d.id} className="cq-card-wrap">
              <article className="lecturer-card">
                <div className="avatar-monogram" aria-hidden="true">
                  {initials(d.name)}
                </div>

                <div className="stack-sm">
                  <div className="flex-wrap-gap">
                    <span className="badge badge-brand">{d.homebase}</span>
                    <span className="badge">{d.expertiseGroup}</span>
                  </div>

                  <div>
                    <h3>{d.name}</h3>
                    <p className="text-sm text-secondary">{d.role}</p>
                    <p className="mono text-xs text-muted" style={{ marginBlockStart: '0.2rem' }}>
                      NUPTK: {d.nuptk}
                      {d.nidn ? ` · NIDN: ${d.nidn}` : ''}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted" style={{ fontWeight: 700, marginBlockEnd: '0.3rem' }}>
                      Bidang Kepakaran:
                    </p>
                    <div className="flex-wrap-gap">
                      {d.specialties.map((s) => (
                        <span key={s} className="badge">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="flex-wrap-gap justify-between text-xs text-muted"
                    style={{ paddingBlockStart: '0.55rem', borderBlockStart: '1px solid var(--color-border)' }}
                  >
                    <span className="flex-wrap-gap">
                      <BookOpen size={13} aria-hidden="true" />
                      <strong>MK Ampu:</strong> {d.coursesTaught.join(', ')}
                    </span>
                    {d.email && (
                      <a
                        href={`mailto:${d.email}`}
                        className="flex-wrap-gap"
                        style={{ color: 'var(--color-brand-strong)', fontWeight: 700, textDecoration: 'none' }}
                      >
                        <Mail size={13} aria-hidden="true" />
                        <span>{d.email}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

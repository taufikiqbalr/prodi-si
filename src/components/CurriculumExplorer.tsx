'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ExternalLink, FileText, Search, X } from 'lucide-react';
import { COURSES, SEMESTER_SUMMARY, type Course } from '@/data/courses';
import { CPL_LIST, DRIVE_LINKS } from '@/data/site';

const WEIGHT_COLORS = [
  'oklch(0.50 0.10 186)',
  'oklch(0.58 0.12 225)',
  'oklch(0.64 0.13 80)',
  'oklch(0.52 0.12 152)',
  'oklch(0.45 0.08 255)',
];

export function CurriculumExplorer() {
  const [semester, setSemester] = useState<number | 'ALL'>('ALL');
  const [cpl, setCpl] = useState<string>('ALL');
  const [onlyPrak, setOnlyPrak] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((c) => {
      if (semester !== 'ALL' && c.semester !== semester) return false;
      if (cpl !== 'ALL' && !c.cpls.includes(cpl)) return false;
      if (onlyPrak && c.sksPraktikum === 0) return false;
      if (!q) return true;
      return (
        c.kode.toLowerCase().includes(q) ||
        c.nama.toLowerCase().includes(q) ||
        c.prasyarat.toLowerCase().includes(q) ||
        c.cpls.some((x) => x.toLowerCase().includes(q)) ||
        c.deskripsi.some((p) => p.toLowerCase().includes(q)) ||
        c.mingguan.some((m) => m.topik.toLowerCase().includes(q))
      );
    });
  }, [semester, cpl, onlyPrak, query]);

  const totalFilteredSks = useMemo(
    () => filtered.reduce((sum, c) => sum + c.sksTotal, 0),
    [filtered]
  );

  // Open native modal dialog when selectedCourse changes
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedCourse && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedCourse]);

  // Sync close state + Safari closedby="any" light-dismiss fallback (Modern Web Guidance)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = '';
      setSelectedCourse(null);
    };
    dialog.addEventListener('close', onClose);

    let cleanupFallback: (() => void) | undefined;
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', onClose);
      cleanupFallback?.();
    };
  }, []);

  const driveSem = selectedCourse ? DRIVE_LINKS.semesterFolders[selectedCourse.semester] : null;

  return (
    <div className="stack-lg">
      {/* Semester Quick Selector Bar */}
      <search>
        <div className="filter-bar">
          <div className="stack-sm">
            <span className="text-xs text-muted" style={{ fontWeight: 750 }}>
              Pilih Semester (Total 53 MK · 147 SKS — Penyesuaian 2026):
            </span>
            <div className="pill-group" role="group" aria-label="Filter Semester">
              <button
                type="button"
                className="pill-btn"
                aria-pressed={semester === 'ALL'}
                onClick={() => setSemester('ALL')}
              >
                Semua (53 MK · 147 SKS)
              </button>
              {SEMESTER_SUMMARY.map((s) => (
                <button
                  key={s.semester}
                  type="button"
                  className="pill-btn"
                  aria-pressed={semester === s.semester}
                  onClick={() => setSemester(s.semester)}
                >
                  Smt {s.semester} ({s.sksTotal} SKS)
                </button>
              ))}
            </div>
          </div>

          <div className="filter-row">
            <div className="form-field" style={{ flex: '1 1 18rem' }}>
              <label htmlFor="course-search" className="form-label">
                Cari Kode MK, Nama Mata Kuliah, atau Topik RPKPS
              </label>
              <input
                id="course-search"
                type="search"
                className="form-control"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Contoh: SI227, Basis Data, COBIT, ERP, Machine Learning..."
                autoCorrect="off"
                spellCheck={false}
              />
            </div>

            <div className="form-field" style={{ flex: '0 1 14rem' }}>
              <label htmlFor="cpl-filter" className="form-label">
                Filter Capaian (CPL)
              </label>
              <select
                id="cpl-filter"
                className="form-control"
                value={cpl}
                onChange={(e) => setCpl(e.target.value)}
              >
                <option value="ALL">Semua 12 CPL</option>
                {CPL_LIST.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.code} ({item.aspek})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field" style={{ flex: '0 0 auto' }}>
              <label className="radio-option" style={{ paddingInline: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={onlyPrak}
                  onChange={(e) => setOnlyPrak(e.target.checked)}
                />
                <span className="text-sm" style={{ fontWeight: 650 }}>
                  Hanya MK Berpraktikum
                </span>
              </label>
            </div>
          </div>

          <div className="flex-wrap-gap justify-between text-sm text-muted" role="status" aria-live="polite">
            <span className="flex-wrap-gap">
              <Search size={15} aria-hidden="true" />
              Menampilkan <strong>{filtered.length} mata kuliah</strong> ({totalFilteredSks} SKS). Klik baris atau tombol{' '}
              <strong>Detail RPKPS</strong> untuk melihat silabus lengkap 16 pekan.
            </span>
            {(semester !== 'ALL' || cpl !== 'ALL' || onlyPrak || query) && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setSemester('ALL');
                  setCpl('ALL');
                  setOnlyPrak(false);
                  setQuery('');
                }}
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>
      </search>

      {/* Responsive Data Table */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="katalog-mk-caption"
        className="table-wrapper"
      >
        <table className="data-table stack-mobile">
          <caption id="katalog-mk-caption">
            Daftar Mata Kuliah Kurikulum 2024 (Penyesuaian 2026) — S1 Sistem Informasi ITTS
          </caption>
          <thead>
            <tr>
              <th scope="col">Kode</th>
              <th scope="col">Mata Kuliah</th>
              <th scope="col">Smt</th>
              <th scope="col">SKS (T/P)</th>
              <th scope="col">CPL</th>
              <th scope="col">Prasyarat</th>
              <th scope="col">RPKPS 16 Pekan</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', paddingBlock: '2rem' }}>
                  Tidak ada mata kuliah yang sesuai dengan filter pencarian.
                </td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr key={c.kode}>
                  <th scope="row" className="mono" style={{ whiteSpace: 'nowrap' }}>
                    <span className="code-chip">{c.kode}</span>
                  </th>
                  <td data-label="Mata Kuliah">
                    <strong style={{ color: 'var(--color-navy)', display: 'block' }}>{c.nama}</strong>
                    <span className="text-xs text-muted">
                      {c.cpmks.map((x) => x.kode).join(', ')}
                    </span>
                  </td>
                  <td data-label="Semester" className="mono" style={{ whiteSpace: 'nowrap' }}>
                    Smt {c.semester}
                  </td>
                  <td data-label="SKS (T/P)" className="mono" style={{ whiteSpace: 'nowrap' }}>
                    {c.sksTotal} ({c.sksTeori}/{c.sksPraktikum})
                  </td>
                  <td data-label="CPL">
                    <div className="flex-wrap-gap">
                      {c.cpls.map((code) => (
                        <span key={code} className="badge badge-brand">
                          {code}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td data-label="Prasyarat" className="text-sm text-secondary" style={{ maxInlineSize: '15rem' }}>
                    {c.prasyarat}
                  </td>
                  <td data-label="RPKPS">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setSelectedCourse(c)}
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      <span>
                        Detail RPKPS <span className="visually-hidden">{c.kode} {c.nama}</span>
                      </span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Native <dialog closedby="any"> Modal for Full 16-Week RPKPS Inspection */}
      <dialog
        ref={dialogRef}
        className="rpkps-dialog"
        aria-labelledby="rpkps-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {selectedCourse && (
          <>
            <div className="dialog-head">
              <div className="stack-sm" style={{ gap: '0.35rem' }}>
                <div className="flex-wrap-gap">
                  <span className="code-chip">{selectedCourse.kode}</span>
                  <span className="badge badge-brand">Semester {selectedCourse.semester}</span>
                  <span className="badge">
                    {selectedCourse.sksTotal} SKS ({selectedCourse.sksTeori} Teori / {selectedCourse.sksPraktikum} Praktikum)
                  </span>
                  {selectedCourse.cpls.map((code) => (
                    <span key={code} className="badge badge-gold">
                      {code}
                    </span>
                  ))}
                </div>
                <h1 id="rpkps-dialog-title">{selectedCourse.nama}</h1>
                <p className="text-xs text-muted">
                  Prasyarat: <strong>{selectedCourse.prasyarat}</strong> · Ambang Batas Lulus: 55,00% Mahasiswa / 85,00% Kelas
                </p>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  className="btn btn-secondary btn-sm"
                  aria-label="Tutup detail RPKPS"
                  autoFocus
                >
                  <X size={16} aria-hidden="true" />
                  <span>Tutup</span>
                </button>
              </form>
            </div>

            <div className="dialog-body">
              {/* Deskripsi */}
              <section className="stack-sm">
                <h2>A. Deskripsi Mata Kuliah</h2>
                {selectedCourse.deskripsi.map((para, idx) => (
                  <p key={idx} className="text-sm text-secondary">
                    {para}
                  </p>
                ))}
              </section>

              {/* CPMK */}
              <section className="stack-sm">
                <h2>B. Capaian Pembelajaran Mata Kuliah (CPMK)</h2>
                <div className="stack-sm">
                  {selectedCourse.cpmks.map((m) => (
                    <div key={m.kode} className="card" style={{ padding: '0.8rem 1rem' }}>
                      <div className="flex-wrap-gap" style={{ marginBlockEnd: '0.25rem' }}>
                        <span className="code-chip">{m.kode}</span>
                        <span className="badge badge-brand">{m.cpl}</span>
                      </div>
                      <p className="text-sm text-secondary">{m.deskripsi}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Bobot Penilaian Bab 10 */}
              <section className="stack-sm">
                <h2>C. Komposisi Bobot Penilaian OBE (Total 100%)</h2>
                <div className="weight-bar" aria-hidden="true">
                  {selectedCourse.bobot.map((w, i) => (
                    <div
                      key={w.key}
                      className="weight-seg"
                      style={{
                        inlineSize: `${w.bobot}%`,
                        backgroundColor: WEIGHT_COLORS[i % WEIGHT_COLORS.length],
                      }}
                    />
                  ))}
                </div>
                <div className="flex-wrap-gap">
                  {selectedCourse.bobot.map((w, i) => (
                    <span key={w.key} className="badge">
                      <span
                        aria-hidden="true"
                        style={{
                          inlineSize: '0.6rem',
                          blockSize: '0.6rem',
                          borderRadius: '99px',
                          backgroundColor: WEIGHT_COLORS[i % WEIGHT_COLORS.length],
                        }}
                      />
                      {w.label}: <strong className="mono">{w.bobot}%</strong>
                    </span>
                  ))}
                </div>
              </section>

              {/* Rencana Pembelajaran 16 Pekan */}
              <section className="stack-sm">
                <h2>D. Rencana Pembelajaran 16 Pekan</h2>
                <div
                  tabIndex={0}
                  role="region"
                  aria-label={`Matriks 16 pekan ${selectedCourse.kode}`}
                  className="table-wrapper"
                >
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th scope="col">Mg</th>
                        <th scope="col">Bahan Kajian / Topik Utama</th>
                        <th scope="col">Metode Pembelajaran</th>
                        <th scope="col">Bobot</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedCourse.mingguan.map((wk) => (
                        <tr key={wk.minggu}>
                          <th scope="row" className="mono" style={{ whiteSpace: 'nowrap' }}>
                            M{String(wk.minggu).padStart(2, '0')}
                          </th>
                          <td>
                            <strong style={{ display: 'block', fontSize: '0.86rem' }}>{wk.topik}</strong>
                            {wk.subCpmk && (
                              <span className="text-xs text-muted">{wk.subCpmk}</span>
                            )}
                          </td>
                          <td className="text-xs text-secondary">{wk.metode}</td>
                          <td className="mono text-xs" style={{ whiteSpace: 'nowrap' }}>
                            {wk.bobot > 0 ? `${wk.bobot}%` : 'Formatif'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Referensi */}
              <section className="stack-sm">
                <h2>E. Referensi Utama &amp; Pendukung (APA 7th)</h2>
                <ul className="stack-sm text-sm text-secondary" style={{ paddingInlineStart: '1.15rem' }}>
                  {selectedCourse.referensiUtama.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                  {selectedCourse.referensiPendukung.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="dialog-foot">
              <div className="flex-wrap-gap">
                {driveSem && (
                  <>
                    <a
                      href={driveSem.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <FileText size={14} aria-hidden="true" />
                      <span>Unduh RPKPS PDF (Semester {selectedCourse.semester})</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                    <a
                      href={driveSem.docx}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <span>Folder DOCX Semester {selectedCourse.semester}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </>
                )}
              </div>
              <form method="dialog">
                <button type="submit" className="btn btn-ghost btn-sm">
                  Tutup (Esc)
                </button>
              </form>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}

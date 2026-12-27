'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { COURSES, SEMESTER_SUMMARY, type Course } from '@/data/courses';
import { CPL_LIST, DRIVE_LINKS } from '@/data/site';

const WEIGHT_COLORS = [
  'oklch(0.41 0.082 186)',
  'oklch(0.28 0.055 252)',
  'oklch(0.58 0.095 76)',
  'oklch(0.48 0.08 158)',
  'oklch(0.54 0.05 235)',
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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedCourse && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedCourse]);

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
      <search>
        <div className="filter-bar">
          <div className="stack-xs">
            <span className="mono text-xs text-muted">
              FILTER SEMESTER (KURIKULUM 2024 PENYESUAIAN 2026 · 53 MK / 147 SKS)
            </span>
            <div className="tab-strip" role="group" aria-label="Filter Semester">
              <button
                type="button"
                className="tab-btn"
                aria-pressed={semester === 'ALL'}
                onClick={() => setSemester('ALL')}
              >
                Semua (147 SKS)
              </button>
              {SEMESTER_SUMMARY.map((s) => (
                <button
                  key={s.semester}
                  type="button"
                  className="tab-btn"
                  aria-pressed={semester === s.semester}
                  onClick={() => setSemester(s.semester)}
                >
                  Smt {s.semester} ({s.sksTotal} SKS)
                </button>
              ))}
            </div>
          </div>

          <div className="filter-row">
            <div className="form-field" style={{ flex: '1 1 20rem' }}>
              <label htmlFor="course-search" className="form-label">
                Cari Kode MK, Nama Mata Kuliah, atau Topik Silabus 16 Pekan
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

            <div className="form-field" style={{ flex: '0 1 15rem' }}>
              <label htmlFor="cpl-filter" className="form-label">
                Capaian Pembelajaran (CPL)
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
                    {item.code} — {item.aspek}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field" style={{ flex: '0 0 auto' }}>
              <label className="radio-option" style={{ paddingInline: '0.25rem' }}>
                <input
                  type="checkbox"
                  checked={onlyPrak}
                  onChange={(e) => setOnlyPrak(e.target.checked)}
                />
                <span className="text-sm" style={{ fontWeight: 600 }}>
                  Hanya MK Berpraktikum
                </span>
              </label>
            </div>
          </div>

          <div className="flex-wrap-gap justify-between mono text-xs text-muted" role="status" aria-live="polite">
            <span>
              MENAMPILKAN {filtered.length} MATA KULIAH ({totalFilteredSks} SKS) · KLIK DETAIL RPKPS UNTUK SILABUS 16 PEKAN
            </span>
            {(semester !== 'ALL' || cpl !== 'ALL' || onlyPrak || query) && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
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

      <div
        tabIndex={0}
        role="region"
        aria-labelledby="katalog-mk-caption"
        className="table-wrapper"
      >
        <table className="data-table stack-mobile">
          <caption id="katalog-mk-caption">
            Katalog Mata Kuliah Kurikulum 2024 (Penyesuaian 2026) — S1 Sistem Informasi ITTS
          </caption>
          <thead>
            <tr>
              <th scope="col">Kode</th>
              <th scope="col">Mata Kuliah &amp; CPMK</th>
              <th scope="col">Smt</th>
              <th scope="col">SKS (T/P)</th>
              <th scope="col">CPL</th>
              <th scope="col">Prasyarat</th>
              <th scope="col">Silabus</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', paddingBlock: '2.5rem' }}>
                  Tidak ada mata kuliah yang sesuai dengan kriteria pencarian.
                </td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr key={c.kode}>
                  <th scope="row" className="mono" style={{ whiteSpace: 'nowrap', color: 'var(--color-teal-strong)' }}>
                    {c.kode}
                  </th>
                  <td data-label="Mata Kuliah">
                    <strong style={{ display: 'block', fontFamily: 'var(--font-serif)', fontSize: '1.05rem', fontWeight: 600 }}>
                      {c.nama}
                    </strong>
                    <span className="mono text-xs text-muted">
                      {c.cpmks.map((x) => x.kode).join(' · ')}
                    </span>
                  </td>
                  <td data-label="Semester" className="mono" style={{ whiteSpace: 'nowrap' }}>
                    {c.semester}
                  </td>
                  <td data-label="SKS (T/P)" className="mono" style={{ whiteSpace: 'nowrap' }}>
                    {c.sksTotal} ({c.sksTeori}/{c.sksPraktikum})
                  </td>
                  <td data-label="CPL" className="mono text-xs" style={{ whiteSpace: 'nowrap' }}>
                    {c.cpls.join(', ')}
                  </td>
                  <td data-label="Prasyarat" className="text-sm text-secondary" style={{ maxInlineSize: '15rem' }}>
                    {c.prasyarat}
                  </td>
                  <td data-label="RPKPS">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setSelectedCourse(c)}
                    >
                      Detail RPKPS <span className="visually-hidden">{c.kode} {c.nama}</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Official Syllabus Sheet Native <dialog closedby="any"> */}
      <dialog
        ref={dialogRef}
        className="rpkps-dialog"
        aria-labelledby="rpkps-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {selectedCourse && (
          <>
            <div className="dialog-head">
              <div className="stack-xs">
                <span className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                  FORM RPKPS ITTS · {selectedCourse.kode} · SEMESTER {selectedCourse.semester} · {selectedCourse.sksTotal} SKS ({selectedCourse.sksTeori}T/{selectedCourse.sksPraktikum}P)
                </span>
                <h1 id="rpkps-dialog-title">{selectedCourse.nama}</h1>
                <p className="text-xs text-muted">
                  CPL: <span className="mono">{selectedCourse.cpls.join(', ')}</span> · Prasyarat:{' '}
                  <strong>{selectedCourse.prasyarat}</strong> · Ambang Batas: 55% Mhs / 85% Kelas
                </p>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  className="btn btn-outline btn-sm"
                  aria-label="Tutup detail RPKPS"
                  autoFocus
                >
                  <X size={15} aria-hidden="true" />
                  <span>Tutup</span>
                </button>
              </form>
            </div>

            <div className="dialog-body">
              <section className="stack-xs">
                <h2>A. Deskripsi Mata Kuliah</h2>
                {selectedCourse.deskripsi.map((para, idx) => (
                  <p key={idx} className="text-sm text-secondary">
                    {para}
                  </p>
                ))}
              </section>

              <section className="stack-sm">
                <h2>B. Capaian Pembelajaran Mata Kuliah (CPMK)</h2>
                <div className="editorial-list">
                  {selectedCourse.cpmks.map((m) => (
                    <div
                      key={m.kode}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '7.5rem 1fr',
                        gap: '0.5rem 1.25rem',
                        paddingBlock: '0.75rem',
                        borderBlockEnd: '1px solid var(--color-rule)',
                      }}
                    >
                      <span className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                        {m.kode} ({m.cpl})
                      </span>
                      <p className="text-sm text-secondary">{m.deskripsi}</p>
                    </div>
                  ))}
                </div>
              </section>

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
                    <span key={w.key} className="meta-tag">
                      <span
                        aria-hidden="true"
                        style={{
                          display: 'inline-block',
                          inlineSize: '0.5rem',
                          blockSize: '0.5rem',
                          marginInlineEnd: '0.4rem',
                          backgroundColor: WEIGHT_COLORS[i % WEIGHT_COLORS.length],
                        }}
                      />
                      {w.label}: <strong>{w.bobot}%</strong>
                    </span>
                  ))}
                </div>
              </section>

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
                        <th scope="col">Bahan Kajian &amp; Sub-CPMK</th>
                        <th scope="col">Metode</th>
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
                            {wk.subCpmk && <span className="text-xs text-muted">{wk.subCpmk}</span>}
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

              <section className="stack-xs">
                <h2>E. Referensi Utama &amp; Pendukung (APA 7th)</h2>
                <ul className="stack-xs text-sm text-secondary" style={{ paddingInlineStart: '1.15rem' }}>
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
                      <span>Unduh RPKPS PDF (Semester {selectedCourse.semester})</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={driveSem.docx}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <span>Folder DOCX Semester {selectedCourse.semester}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </>
                )}
              </div>
              <form method="dialog">
                <button type="submit" className="btn btn-outline btn-sm">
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

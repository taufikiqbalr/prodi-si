'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowDownWideNarrow, ArrowUpRight, ChevronLeft, ChevronRight, Copy, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { COURSES, SEMESTER_SUMMARY } from '@/data/courses';
import { CPL_LIST, DRIVE_LINKS } from '@/data/site';
import styles from './CurriculumExplorer.module.css';

function normalize(text: string) {
  return text.toLowerCase()
    .replace(/\b(si|cpl|cpmk)[\s-]+(\d+)/g, '$1$2')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const catalog = COURSES.map((course) => ({
  course,
  title: normalize(course.nama),
  searchText: ' ' + normalize([
    course.kode, course.nama, course.prasyarat, ...course.cpls, ...course.deskripsi,
    ...course.cpmks.map((item) => `${item.kode} ${item.deskripsi}`),
    ...course.mingguan.map((week) => week.topik),
  ].join(' ')),
}));

const PAGE_SIZE = 10;

function openCourse(code: string) {
  const url = new URL(location.href);
  url.searchParams.set('mk', code);
  history.pushState({ fromCatalog: true }, '', url);
}

// Keep non-course conditions (e.g. the minimum number of credits) verbatim.
const courseNames = new Map(COURSES.map(({ kode, nama }) => [kode, nama]));
function Prerequisites({ text }: { text: string }) {
  return text.split(/(\bSI\d+\b)/).map((part, i) => {
    const title = courseNames.get(part);
    if (!title) return part;
    return (
      <a
        key={i}
        href={`/kurikulum?mk=${part}`}
        aria-label={`Silabus prasyarat ${part} ${title}`}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          event.preventDefault();
          openCourse(part);
        }}
      >
        {part}
      </a>
    );
  });
}

export function CurriculumExplorer() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [semester, setSemester] = useState('');
  const [cpl, setCpl] = useState('');
  const [onlyPrak, setOnlyPrak] = useState(false);
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState('');
  const [page, setPage] = useState(0);
  const results = useRef<HTMLDivElement>(null);
  const activeCpl = CPL_LIST.find((item) => item.code === cpl);

  const filtered = useMemo(() => {
    const q = normalize(query);
    const terms = q.split(' ');
    const matches = catalog.filter(({ course, title, searchText }) => {
      if (semester && course.semester !== Number(semester)) return false;
      if (cpl && !course.cpls.includes(cpl)) return false;
      if (onlyPrak && !course.sksPraktikum) return false;
      // A course code identifies the course itself, even when other syllabi cite it.
      if (/^(si\d+|\d{3})$/.test(q)) return course.kode.toLowerCase().includes(q);
      // Match word starts so "ERP" does not pick up "terpadu" or "enterprise".
      return searchText.includes(' ' + q) || terms.every((term) => (' ' + title).includes(' ' + term));
    });
    if (order === 'name') {
      matches.sort((a, b) => a.title.localeCompare(b.title, 'id'));
    } else if (order === 'credits') {
      matches.sort((a, b) => b.course.sksTotal - a.course.sksTotal);
    } else if (q) {
      const rank = (title: string) => title === q ? 0 : title.includes(q) ? 1 : 2;
      matches.sort((a, b) => rank(a.title) - rank(b.title));
    }
    return matches.map(({ course }) => course);
  }, [semester, cpl, onlyPrak, query, order]);

  const filterCount = [semester, cpl, onlyPrak].filter(Boolean).length;
  const totalSks = filtered.reduce((sum, c) => sum + c.sksTotal, 0);
  const start = page * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);
  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);

  function reset() {
    setSemester('');
    setCpl('');
    setOnlyPrak(false);
    setQuery('');
    setOrder('');
    setPage(0);
    document.getElementById('course-search')?.focus();
  }

  function turnPage(nextPage: number) {
    setPage(nextPage);
    results.current?.focus({ preventScroll: true });
    results.current?.scrollIntoView({ block: 'start' });
  }

  return (
    <div className={`stack-md ${styles.explorer}`}>
      <search aria-label="Filter mata kuliah" className="filter-bar" onChange={() => setPage(0)}>
        <div className={styles.filters}>
          <div className="form-field">
            <label htmlFor="course-search" className="form-label">Kode, nama, atau topik</label>
            <div className={styles.search}>
              <Search size={18} aria-hidden="true" />
              <input
                id="course-search"
                type="search"
                className="form-control"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari mata kuliah"
                autoCorrect="off"
                spellCheck={false}
              />
            </div>
          </div>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={filtersOpen}
            aria-controls="course-filters"
            onClick={() => setFiltersOpen(value => !value)}
          >
            <SlidersHorizontal aria-hidden="true" size={17} />
            Filter{filterCount > 0 ? ' (' + filterCount + ')' : ''}
          </button>
          <div className={styles.additional} id="course-filters" data-expanded={filtersOpen}>
            <div className="form-field">
              <label htmlFor="semester-filter" className="form-label">Semester</label>
              <select
                id="semester-filter"
                className="form-control"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
              >
                <option value="">Semua semester</option>
                {SEMESTER_SUMMARY.map((s) => (
                  <option key={s.semester} value={s.semester}>Semester {s.semester} · {s.sksTotal} SKS</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="cpl-filter" className="form-label">Capaian lulusan (CPL)</label>
              <select
                id="cpl-filter"
                className="form-control"
                value={cpl}
                onChange={(e) => setCpl(e.target.value)}
              >
                <option value="">Semua CPL</option>
                {CPL_LIST.map((item) => (
                  <option key={item.code} value={item.code}>{item.code} — {item.aspek}</option>
                ))}
              </select>
            </div>
            <label className="radio-option text-sm">
              <input
                type="checkbox"
                checked={onlyPrak}
                onChange={(e) => setOnlyPrak(e.target.checked)}
              />
              Ada praktikum
            </label>
          </div>
        </div>
        {activeCpl && (
          <p className="text-sm text-secondary">
            <strong>{activeCpl.code}</strong> · {activeCpl.description}
          </p>
        )}
      </search>

      <div ref={results} tabIndex={-1} className={styles.results}>
        <p role="status" aria-atomic="true">
          {pageCount > 1 && `${start + 1}–${start + visible.length} dari `}
          <strong>{filtered.length} mata kuliah</strong> · {totalSks} SKS
        </p>
        {(semester || cpl || onlyPrak || query || order) && (
          <button type="button" onClick={reset}>
            <RotateCcw size={15} aria-hidden="true" /> Hapus filter
          </button>
        )}
        <label className={styles.sort}>
          <ArrowDownWideNarrow size={17} aria-hidden="true" />
          <span className="visually-hidden">Urutkan mata kuliah</span>
          <select value={order} onChange={(e) => { setOrder(e.target.value); setPage(0); }}>
            <option value="">{query.trim() ? 'Relevansi' : 'Urutan studi'}</option>
            <option value="name">Nama A–Z</option>
            <option value="credits">SKS terbanyak</option>
          </select>
        </label>
      </div>

      {/* Keep the catalog statically rendered while the dialog reads the URL. */}
      <Suspense fallback={null}>
        <CourseDialog />
      </Suspense>

      {visible.length === 0 ? (
        <p className={styles.empty}>
          Mata kuliah tidak ditemukan. Coba kata kunci yang lebih pendek atau hapus filter.
        </p>
      ) : (
        <div className={`table-wrapper ${styles.table}`}>
          <table className="data-table course-catalog" aria-label="Mata kuliah dan prasyarat">
            <thead>
              <tr>
                <th scope="col">Mata kuliah</th>
                <th scope="col">Semester</th>
                <th scope="col">SKS</th>
                <th scope="col">Prasyarat</th>
                <th scope="col">RPKPS</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((c) => (
                <tr key={c.kode}>
                  <th scope="row">
                    <strong>{c.nama}</strong>
                    <span className={styles.details}>
                      <span className="mono">{c.kode}</span> · {c.cpls.join(', ')}
                    </span>
                  </th>
                  <td className={styles.semester}>{c.semester}</td>
                  <td className={styles.credits}>
                    <strong>{c.sksTotal}</strong>
                    {c.sksPraktikum > 0 && <span>{c.sksPraktikum} praktikum</span>}
                  </td>
                  <td className={styles.requirements}>
                    {c.prasyarat === '-' ? (
                      <span className={styles.none}>
                        <span aria-hidden="true">—</span>
                        <span className="visually-hidden">Tidak ada prasyarat</span>
                      </span>
                    ) : <Prerequisites text={c.prasyarat} />}
                  </td>
                  <td className={styles.action}>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => openCourse(c.kode)}
                    >
                      Silabus<span className="visually-hidden"> {c.kode} {c.nama}</span>
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pageCount > 1 && (
        <nav className={styles.pagination} aria-label="Halaman daftar mata kuliah">
          <button
            type="button"
            disabled={page === 0}
            aria-label="Sebelumnya"
            onClick={() => turnPage(page - 1)}
          >
            <ChevronLeft size={18} aria-hidden="true" /> <span>Sebelumnya</span>
          </button>
          <div>
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                type="button"
                key={index}
                aria-label={`Halaman ${index + 1}`}
                aria-current={index === page ? 'page' : undefined}
                onClick={() => turnPage(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={page + 1 === pageCount}
            aria-label="Berikutnya"
            onClick={() => turnPage(page + 1)}
          >
            <span>Berikutnya</span> <ChevronRight size={18} aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}

function closeCourse() {
  const url = new URL(location.href);
  if (!url.searchParams.has('mk')) return; // Already dismissed with the browser's Back button.
  if (history.state?.fromCatalog) {
    history.back();
  } else {
    url.searchParams.delete('mk');
    history.replaceState(null, '', url);
    document.getElementById('course-search')?.focus();
  }
}

function CourseDialog() {
  const code = useSearchParams().get('mk')?.trim().toUpperCase();
  const selectedCourse = COURSES.find((course) => course.kode === code);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setCopyStatus('');
    if (selectedCourse && !dialog.open) dialog.showModal();
    if (!selectedCourse && dialog.open) dialog.close();
  }, [selectedCourse]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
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
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  async function copyLink() {
    if (!selectedCourse) return;
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set('mk', selectedCourse.kode);
    try {
      await navigator.clipboard.writeText(url.href);
      setCopyStatus('Tautan disalin');
    } catch {
      setCopyStatus('Salin alamat di bilah peramban.');
    }
  }

  const driveSem = selectedCourse ? DRIVE_LINKS.semesterFolders[selectedCourse.semester] : null;

  function jumpTo(id: string) {
    const heading = document.getElementById(id);
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: 'start' });
  }

  return (
    <>
      {code && !selectedCourse && (
        <p className="text-sm" role="status">
          Kode mata kuliah pada tautan tidak ditemukan.{' '}
          <button className="btn btn-outline btn-sm" type="button" onClick={closeCourse}>
            Cari mata kuliah
          </button>
        </p>
      )}
      <dialog
        ref={dialogRef}
        className={`rpkps-dialog ${styles.dialog}`}
        aria-labelledby="rpkps-dialog-title"
        onClose={closeCourse}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {selectedCourse && (
          <>
            <div className="dialog-head">
              <div className="stack-xs">
                <span className={styles.courseInfo}>
                  {selectedCourse.kode} · Semester {selectedCourse.semester} · {selectedCourse.sksTotal} SKS
                </span>
                <h2 id="rpkps-dialog-title">{selectedCourse.nama}</h2>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  className="btn btn-outline btn-sm"
                  aria-label="Tutup silabus"
                  autoFocus
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </form>
            </div>

            <div key={selectedCourse.kode} className="dialog-body" tabIndex={0} role="region" aria-label="Isi silabus">
              <dl className={styles.summary}>
                <dt>Beban studi</dt>
                <dd>{selectedCourse.sksTeori} SKS teori dan {selectedCourse.sksPraktikum} SKS praktikum</dd>
                <dt>CPL</dt>
                <dd>{selectedCourse.cpls.join(', ')}</dd>
                <dt>Prasyarat</dt>
                <dd>{selectedCourse.prasyarat === '-' ? 'Tidak ada' : selectedCourse.prasyarat}</dd>
              </dl>
              <nav className={styles.jump} aria-label="Langsung ke bagian silabus">
                <button type="button" onClick={() => jumpTo('silabus-penilaian')}>Penilaian</button>
                <button type="button" onClick={() => jumpTo('silabus-materi')}>Materi mingguan</button>
                <button type="button" onClick={() => jumpTo('silabus-referensi')}>Referensi</button>
              </nav>
              <section className="stack-xs">
                <h3>Deskripsi mata kuliah</h3>
                {selectedCourse.deskripsi.map((para, idx) => (
                  <p key={idx} className="text-sm text-secondary">
                    {para}
                  </p>
                ))}
              </section>

              <section className="stack-sm">
                <h3>Capaian pembelajaran mata kuliah (CPMK)</h3>
                <div className="editorial-list">
                  {selectedCourse.cpmks.map((m) => (
                    <div key={m.kode} className={styles.outcome}>
                      <span className="mono text-xs" style={{ color: 'var(--color-teal-strong)' }}>
                        {m.kode} ({m.cpl})
                      </span>
                      <p className="text-sm text-secondary">{m.deskripsi}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="stack-sm">
                <h3 id="silabus-penilaian" tabIndex={-1}>Bobot penilaian</h3>
                <dl className={styles.weights}>
                  {selectedCourse.bobot.map((w) => (
                    <div key={w.key}>
                      <dt>{w.label}</dt>
                      <dd>
                        <span aria-hidden="true"><span style={{ inlineSize: `${w.bobot}%` }} /></span>
                        {w.bobot}%
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="stack-sm">
                <h3 id="silabus-materi" tabIndex={-1}>Materi per pekan</h3>
                <div
                  tabIndex={0}
                  role="region"
                  aria-label={`Matriks 16 pekan ${selectedCourse.kode}`}
                  className="table-wrapper"
                >
                  <table className="data-table stack-mobile">
                    <thead>
                      <tr>
                        <th scope="col">Pekan</th>
                        <th scope="col">Materi dan sub-CPMK</th>
                        <th scope="col">Metode</th>
                        <th scope="col">Bobot</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedCourse.mingguan.map((wk) => (
                        <tr key={wk.minggu}>
                          <th scope="row" className={styles.week}>
                            Pekan {wk.minggu}
                          </th>
                          <td data-label="Materi">
                            <div>
                              <strong>{wk.topik}</strong>
                              {wk.subCpmk && <p className="text-sm text-secondary">{wk.subCpmk}</p>}
                            </div>
                          </td>
                          <td data-label="Metode" className="text-sm text-secondary">{wk.metode}</td>
                          <td data-label="Bobot">
                            {wk.bobot > 0 ? `${wk.bobot}%` : 'Formatif'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="stack-xs">
                <h3 id="silabus-referensi" tabIndex={-1}>Referensi utama dan pendukung</h3>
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
              {driveSem && (
                <div className="flex-wrap-gap">
                  <span className="text-sm">Folder semester {selectedCourse.semester}</span>
                  <a
                    href={driveSem.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    PDF <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={driveSem.docx}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    DOCX <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              )}
              <div className="flex-wrap-gap">
                <span role="status" className="text-sm">{copyStatus}</span>
                <button type="button" className="btn btn-outline btn-sm" onClick={copyLink}>
                  <Copy size={15} aria-hidden="true" /> Salin tautan
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from './ProgramHighlights.module.css';

const highlights = [
  {
    photo: 'itts-pmb',
    alt: 'Dua mahasiswa berjaket biru toska dengan lengan putih di depan gedung ITTS, dari poster PMB @ittstangsel',
    label: 'Program Sarjana (S1)',
    title: 'Sistem', emphasis: 'Informasi',
    summary: 'Di S1 Sistem Informasi ITTS, kamu belajar bikin aplikasi, membaca pola dari data, dan merancang bisnis digital.',
    primary: ['Cari minatmu', '#karier'],
    secondary: ['Lihat kurikulum', '/kurikulum'],
  },
  {
    photo: 'itts-laboratorium',
    alt: 'Laboratorium komputer di kampus ITTS',
    label: 'Fasilitas kampus',
    title: 'Ruang', emphasis: 'praktikum',
    summary: 'Di laboratorium komputer, mahasiswa berlatih mengelola basis data, menulis program, dan menguji aplikasi.',
    primary: ['Lihat Fasilitas', '/profil#fasilitas'],
    secondary: ['Basis Data', '/kurikulum?mk=SI210'],
  },
  {
    photo: 'itts-komunitas',
    alt: 'Peserta WordPress Campus Connect di kampus ITTS',
    label: 'Kegiatan mahasiswa',
    title: 'Kelas', emphasis: 'komunitas',
    summary: 'Di WordPress Campus Connect, mahasiswa bertemu dengan praktisi dan komunitas pengembang web di kampus ITTS.',
    primary: ['Lihat Kegiatan', '/riset-pkm?q=wpcc-itts-2026#pkm'],
    secondary: ['Mahasiswa', '/kemahasiswaan'],
  },
];

export function ProgramHighlights() {
  // Keep the first paint still. Only animate copy after a deliberate slide change.
  const [selection, setSelection] = useState<number | null>(null);
  const slide = selection ?? 0;
  const start = useRef<[number, number] | null>(null);
  const current = highlights[slide];
  const move = (delta: number) => setSelection(s => ((s ?? 0) + delta + highlights.length) % highlights.length);

  return (
    <section className={styles.hero} aria-label="Sorotan program studi" aria-roledescription="karusel"
      onTouchStart={e => {
        const t = e.touches[0];
        start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
      }}
      onTouchEnd={e => {
        if (!start.current) return;
        const dx = e.changedTouches[0].clientX - start.current[0];
        const dy = e.changedTouches[0].clientY - start.current[1];
        if (Math.abs(dx) > Math.max(55, 1.6 * Math.abs(dy))) move(dx > 0 ? -1 : 1);
        start.current = null;
      }}>
      <div className={styles.visual}>
        {highlights.map((item, n) => (
          <img key={item.photo} src={'/images/' + item.photo + '.webp'}
            className={n === 0 ? styles.poster : styles.photo}
            alt={item.alt} aria-hidden={slide !== n} fetchPriority={n === 0 ? 'high' : 'low'} />
        ))}
      </div>
      <div className={'container ' + styles.frame}>
        <div className={styles.copy} aria-live="polite" aria-atomic="true">
          <div key={slide} className={selection === null ? undefined : styles.changed}>
            <span className={styles.label}>{current.label}</span>
            <h1 id="main-content" tabIndex={-1}>
              <span>{current.title}
                {slide === 0 && (
                  <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
                    <path pathLength="1" d="M7 36 13 9" />
                    <path pathLength="1" d="M24 42Q34 29 50 17" />
                    <path pathLength="1" d="M32 56 58 52" />
                  </svg>
                )}
              </span>{' '}
              <em>{current.emphasis}</em>
            </h1>
            <p>{current.summary}</p>
          </div>
          <div className={styles.actions}>
            <Link href={current.primary[1]} className="btn">
              {current.primary[0]} <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href={current.secondary[1]} className="btn btn-outline-ivory">{current.secondary[0]}</Link>
          </div>
        </div>
        <div className={styles.controls}>
          <div className={styles.indicator}>
            <span>0{slide + 1}</span>
            {highlights.map((item, i) => (
              <button type="button" key={item.photo} onClick={() => { if (i !== slide) setSelection(i); }}
                aria-label={'Tampilkan ' + item.label} aria-pressed={slide === i} />
            ))}
            <span>0{highlights.length}</span>
          </div>
          <div className={styles.arrows}>
            <button type="button" aria-label="Sorotan sebelumnya" onClick={() => move(-1)}>
              <ArrowLeft size={21} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Sorotan berikutnya" onClick={() => move(1)}>
              <ArrowRight size={21} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

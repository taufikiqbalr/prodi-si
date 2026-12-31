'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from './ProgramHighlights.module.css';

const highlights = [
  {
    photo: 'diskusi',
    alt: 'Ilustrasi mahasiswa berdiskusi sambil meninjau layar laptop',
    label: 'Program Sarjana (S1)',
    title: 'Sistem', emphasis: 'Informasi',
    summary: 'Pelajari cara merancang aplikasi, mengolah data, dan memahami proses bisnis di Institut Teknologi Tangerang Selatan.',
    primary: ['Lihat Kurikulum', '/kurikulum'],
    secondary: ['Profil Prodi', '/profil'],
  },
  {
    photo: 'prototipe',
    alt: 'Ilustrasi mahasiswa membuat sketsa antarmuka aplikasi',
    label: 'Proyek perangkat lunak',
    title: 'Dari sketsa', emphasis: 'ke aplikasi',
    summary: 'Kenali kebutuhan pengguna, buat rancangan antarmuka, lalu bangun dan uji aplikasi bersama tim.',
    primary: ['Lihat Proyek SI238', '/kurikulum?mk=SI238'],
    secondary: ['Pilihan Karier', '#karier'],
  },
  {
    photo: 'presentasi',
    alt: 'Ilustrasi mahasiswa mempresentasikan hasil analisis data',
    label: 'Riset dan pengabdian',
    title: 'Membaca', emphasis: 'pola data',
    summary: 'Bagaimana data perkuliahan membantu dosen mengenali mahasiswa yang membutuhkan pendampingan lebih awal?',
    primary: ['Baca Riset', '/riset-pkm?q=xews-looker-metik-2026#pkm'],
    secondary: ['Semua Karya', '/riset-pkm'],
  },
];

export function ProgramHighlights() {
  const [slide, setSlide] = useState(0);
  const start = useRef<[number, number] | null>(null);
  const current = highlights[slide];
  const move = (delta: number) => setSlide(s => (s + delta + highlights.length) % highlights.length);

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
      {highlights.map((item, n) => (
        <img key={item.photo} src={'/images/' + item.photo + '.webp'}
          className={styles.photo} alt={item.alt} aria-hidden={slide !== n} fetchPriority={n === 0 ? 'high' : 'low'} />
      ))}
      <div className={styles.shade} />
      <div className={'container ' + styles.frame}>
        <div className={styles.copy} aria-live="polite" aria-atomic="true">
          <span className={styles.label}>{current.label}</span>
          <h1 id="main-content" tabIndex={-1}>{current.title} <em>{current.emphasis}</em></h1>
          <p>{current.summary}</p>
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
              <button type="button" key={item.photo} onClick={() => setSlide(i)}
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

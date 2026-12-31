'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, ChartColumn, Check, CodeXml, Link2, Network,
  ScanSearch, ShieldCheck, Store,
} from 'lucide-react';
import styles from './ProjectPicker.module.css';

const icons = { aplikasi: CodeXml, data: ChartColumn, bisnis: Store, proses: ScanSearch, sistem: Network, audit: ShieldCheck };

export type Project = {
  id: keyof typeof icons;
  label: string;
  title: string;
  brief: string;
  image: string;
  profile: string;
  roles: string[];
  courses: { kode: string; nama: string; semester: number }[];
};

export function ProjectPicker({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState('');
  const [copied, setCopied] = useState('');
  const [manual, setManual] = useState('');
  const project = projects.find(p => p.id === selected) ?? projects[0];

  useEffect(() => {
    const sync = () => setSelected(new URL(window.location.href).searchParams.get('proyek') || '');
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(''), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  function projectURL(id: string) {
    const url = new URL(window.location.href);
    url.searchParams.set('proyek', id);
    url.hash = 'karier';
    return url.href;
  }

  function choose(id: string) {
    setSelected(id);
    setManual('');
    setCopied('');
    window.history.replaceState(null, '', projectURL(id));
  }

  async function copyProject() {
    const href = projectURL(project.id);
    try {
      await navigator.clipboard.writeText(href);
      setCopied(project.id);
    } catch {
      setManual(href);
    }
  }

  return (
    <section id="karier" className={'section ' + styles.picker} aria-labelledby="project-heading">
      <div className="container">
        <div className={styles.intro} data-reveal="">
          <h2 id="project-heading">Kamu mau coba yang mana?</h2>
          <p>Pilih aktivitas yang kamu suka. Lihat contoh proyek, mata kuliah, dan pilihan kariernya.</p>
        </div>
        <div role="group" aria-label="Pilihan aktivitas" className={styles.options} data-reveal="">
          {projects.map(({ id, label }) => {
            const Icon = icons[id];
            return (
              <button key={id} type="button" aria-pressed={project.id === id}
                aria-controls="contoh-proyek" onClick={() => choose(id)}>
                <Icon aria-hidden="true" size={20} />{label}
              </button>
            );
          })}
        </div>
        <div id="contoh-proyek" className={styles.example} data-selected={selected || undefined}>
          <div className={styles.visual} data-reveal="">
            <img key={project.image} src={'/images/' + project.image + '.webp'} alt="" loading="lazy" width="750" height="500" />
          </div>
          <div className={styles.content}>
            <div className={styles.top}>
              <span>Contoh proyek</span>
              <button type="button" onClick={copyProject} aria-live="polite">
                {copied === project.id ? <><Check className={styles.check} size={16} />Tersalin</> : <><Link2 size={16} />Salin tautan</>}
              </button>
            </div>
            {manual && <input aria-label="Salin tautan proyek" readOnly className="form-control"
              value={manual} onFocus={e => e.currentTarget.select()} autoFocus />}
            <div aria-live="polite" aria-atomic="true">
              <div key={project.id} className={styles.brief}>
                <h3>{project.title}</h3>
                <p>{project.brief}</p>
              </div>
            </div>
            <h4>Mata kuliah terkait</h4>
            {project.courses.map(({ kode, nama, semester }) => (
              <Link key={kode} className={styles.course} href={'/kurikulum?mk=' + kode} prefetch={false}>
                <span>{nama}</span><small>Semester {semester}</small><ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ))}
            <h4>Pilihan karier</h4>
            <Link className={styles.career} href={'/kemahasiswaan#' + project.profile}>
              {project.roles.slice(0, 2).join(' · ')} <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

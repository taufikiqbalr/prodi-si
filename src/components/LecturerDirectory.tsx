'use client';

import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { EXPERTISE_GROUPS, LECTURERS } from '@/data/lecturers';
import { DirectoryFilters, matchesQuery, useDirectoryFilters } from './DirectoryFilters';
import styles from './DirectoryFilters.module.css';

const units = [
  { value: 'si', label: 'Sistem Informasi' },
  { value: 'fik', label: 'Pimpinan & Lintas Prodi FIK' },
];
const groups = EXPERTISE_GROUPS.map((group, i) => ({ value: String(i + 1), label: group.id }));
const selectors = [
  { key: 'unit', label: 'Unit', all: 'Semua unit', options: units },
  { key: 'kelompok', label: 'Keahlian', all: 'Semua kelompok', options: groups },
];

function initials(name: string) {
  const parts = name.replace(/^(?:(?:Dr|Ir|Prof)\.\s*)+/i, '').split(',')[0].trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')).toUpperCase();
}

interface DirectoryProps {
  courses: Record<string, string>;
  researchers: string[];
}

export function LecturerDirectory({ courses, researchers }: DirectoryProps) {
  const filters = useDirectoryFilters(selectors);
  const { q, unit, kelompok } = filters.values;
  const homebase = units.find((entry) => entry.value === unit)?.label;
  const expertise = groups.find((entry) => entry.value === kelompok)?.label;
  const query = LECTURERS.find(({ id }) => id === q)?.name ?? q;
  const filtered = LECTURERS.filter((lecturer) => {
    if (homebase && lecturer.homebase !== homebase) return false;
    if (expertise && lecturer.expertiseGroup !== expertise) return false;
    return matchesQuery(query, [
      lecturer.name, lecturer.role, lecturer.nuptk, lecturer.nidn, lecturer.email,
      lecturer.homebase, lecturer.expertiseGroup, ...lecturer.specialties,
      ...lecturer.coursesTaught, ...lecturer.coursesTaught.map((code) => courses[code]),
    ]);
  });

  return (
    <div className="stack-md">
      <h2 className="visually-hidden">Dosen dan pimpinan fakultas</h2>
      <DirectoryFilters
        {...filters}
        values={{ ...filters.values, q: query }}
        label="Cari dosen"
        hint="Nama, bidang, atau kode MK"
        result={`${filtered.length} dari ${LECTURERS.length} profil`}
        empty={filtered.length === 0}
      />

      {filtered.length > 0 && (
        <div className="editorial-list">
          {filtered.map((lecturer) => (
            <div key={lecturer.id} className="cq-card-wrap">
              <article className="faculty-entry" id={lecturer.id}>
                <div className="monogram-seal" aria-hidden="true">
                  {initials(lecturer.name)}
                </div>
                <div className="stack-xs">
                  <span className={`text-xs ${styles.topic}`}>{lecturer.homebase}</span>
                  <h3>{lecturer.name}</h3>
                  <p className="text-sm text-secondary">{lecturer.role}</p>
                  <p className="mono text-xs text-muted">
                    {/^[0-9]+$/.test(lecturer.nuptk) ? `NUPTK ${lecturer.nuptk}` : lecturer.nuptk}
                    {lecturer.nidn && ` · NIDN ${lecturer.nidn}`}
                  </p>
                  {lecturer.email && (
                    <div>
                      <a href={`mailto:${lecturer.email}`} className="editorial-link">
                        <Mail size={14} aria-hidden="true" />
                        {lecturer.email}
                      </a>
                    </div>
                  )}
                </div>
                <div className="stack-xs">
                  <strong className="text-sm">{lecturer.expertiseGroup}</strong>
                  <p className="text-sm text-secondary">{lecturer.specialties.join(' · ')}</p>
                  <details className={`text-sm ${styles.courses}`}>
                    <summary>Mata kuliah &amp; kegiatan ({lecturer.coursesTaught.length})</summary>
                    <ul>
                      {lecturer.coursesTaught.map((code) => (
                        <li key={code}>
                          {courses[code] ? (
                            <Link href={`/kurikulum?mk=${code}`} prefetch={false}>
                              <span className="mono text-xs">{code}</span>
                              <span>{courses[code]} <ArrowRight size={12} aria-hidden="true" /></span>
                            </Link>
                          ) : code}
                        </li>
                      ))}
                    </ul>
                  </details>
                  {researchers.includes(lecturer.id) && (
                    <div>
                      <Link
                        href={`/riset-pkm?q=${encodeURIComponent(lecturer.name.split(',')[0])}#pkm`}
                        className="editorial-link"
                        aria-label={`Riset dan kegiatan ${lecturer.name}`}
                      >
                        Riset dan kegiatan
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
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

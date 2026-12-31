'use client';

import Link from 'next/link';
import { ArrowRight, ChevronDown, Mail } from 'lucide-react';
import { EXPERTISE_GROUPS, LECTURERS, type Lecturer } from '@/data/lecturers';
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

interface DirectoryProps {
  courses: Record<string, string>;
  researchers: string[];
}

interface ProfileProps {
  lecturer: Lecturer;
  courses: DirectoryProps['courses'];
  hasResearch: boolean;
  onlyResult: boolean;
}

function Profile({ lecturer, courses, hasResearch, onlyResult }: ProfileProps) {
  const [name, ...degrees] = lecturer.name.split(', ');

  return (
    <article id={lecturer.id} className={styles.profile}>
      <details open={onlyResult}>
        <summary
          className={styles.person}
          aria-labelledby={`${lecturer.id}-name`}
          aria-describedby={`${lecturer.id}-role ${lecturer.id}-field`}
        >
          <h3 id={`${lecturer.id}-name`}>
            {name}{degrees.length > 0 && <span>, {degrees.join(', ')}</span>}
          </h3>
          <span id={`${lecturer.id}-role`} className={styles.role}>{lecturer.role}</span>
          <span id={`${lecturer.id}-field`} className={styles.field}>{lecturer.expertiseGroup}</span>
          <span className={styles.toggle} aria-hidden="true">
            <span>Profil</span>
            <ChevronDown size={20} />
          </span>
        </summary>
        <div className={styles.profileBody}>
          <div>
            <h4>Identitas dosen</h4>
            <p className={styles.identifier}>
              {/^[0-9]+$/.test(lecturer.nuptk) ? `NUPTK ${lecturer.nuptk}` : lecturer.nuptk}
            </p>
            {lecturer.nidn && <p className={styles.identifier}>NIDN {lecturer.nidn}</p>}
            {lecturer.email && (
              <a href={`mailto:${lecturer.email}`} className="editorial-link">
                <Mail size={16} aria-hidden="true" />
                {lecturer.email}
              </a>
            )}
          </div>
          <div>
            <h4>Bidang keahlian</h4>
            <ul className={styles.specialties}>
              {lecturer.specialties.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
            {hasResearch && (
              <Link
                href={`/riset-pkm?q=${encodeURIComponent(name)}#pkm`}
                className="editorial-link"
                aria-label={`Riset dan kegiatan ${lecturer.name}`}
              >
                Riset dan kegiatan
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
          <div>
            <h4>Mata kuliah &amp; kegiatan ({lecturer.coursesTaught.length})</h4>
            <ul className={styles.courses}>
              {lecturer.coursesTaught.map((code) => (
                <li key={code}>
                  {courses[code] ? (
                    <Link href={`/kurikulum?mk=${code}`} prefetch={false}>
                      <span className="mono">{code}</span>
                      <span>{courses[code]}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  ) : code}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </article>
  );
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
    <div>
      <h2 className="visually-hidden">Dosen dan pimpinan fakultas</h2>
      <DirectoryFilters
        {...filters}
        values={{ ...filters.values, q: query }}
        label="Cari dosen"
        hint="Nama, bidang, atau kode MK"
        count={filtered.length}
        total={LECTURERS.length}
        noun="dosen"
      />

      {units.map(({ value, label }) => {
        const members = filtered.filter((lecturer) => lecturer.homebase === label);
        if (!members.length) return null;
        return (
          <section key={value} className={styles.group} aria-label={label}>
            <h2 className={styles.unit}>{label}</h2>
            {members.map((lecturer) => (
              <Profile
                key={lecturer.id}
                lecturer={lecturer}
                courses={courses}
                hasResearch={researchers.includes(lecturer.id)}
                onlyResult={filtered.length === 1}
              />
            ))}
          </section>
        );
      })}
    </div>
  );
}

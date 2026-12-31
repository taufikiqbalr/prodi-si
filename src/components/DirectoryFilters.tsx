'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { RotateCcw, Search } from 'lucide-react';
import styles from './DirectoryFilters.module.css';

interface Selector {
  key: string;
  label: string;
  all: string;
  options: { value: string; label: string }[];
}

type Filters = Record<string, string>;

function normalize(text: string) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function matchesQuery(query: string, fields: (string | undefined)[]) {
  const text = ' ' + normalize(fields.join(' '));
  return normalize(query).split(' ').every((word) =>
    text.includes(word.length <= 2 ? ' ' + word : word),
  );
}

// Isolate useSearchParams so the complete directory can still be prerendered.
function ReadFilters({ restore }: { restore: (filters: Filters) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    restore(Object.fromEntries(params));
  }, [params, restore]);
  return null;
}

export function useDirectoryFilters(selectors: Selector[]) {
  const [filters, setFilters] = useState<Filters>({});
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function update(next: Filters, typing = false) {
    setFilters(next);
    window.clearTimeout(timer.current);
    const current = window.location.href;
    const url = new URL(current);
    for (const key of ['q', ...selectors.map((selector) => selector.key)]) {
      if (next[key]) url.searchParams.set(key, next[key]);
      else url.searchParams.delete(key);
    }
    // Keep Back for navigation and avoid a history write on each keystroke.
    const write = () => {
      if (window.location.href === current) window.history.replaceState(null, '', url);
    };
    if (typing) timer.current = window.setTimeout(write, 220);
    else write();
  }

  const values: Filters = { q: filters.q ?? '' };
  for (const { key, options } of selectors) {
    values[key] = options.some(({ value }) => value === filters[key]) ? filters[key] : '';
  }
  return { values, selectors, update, restore: setFilters };
}

type FilterProps = ReturnType<typeof useDirectoryFilters> & {
  label: string;
  hint: string;
  count: number;
  total: number;
  noun: string;
};

export function DirectoryFilters({
  values, selectors, update, restore, label, hint, count, total, noun,
}: FilterProps) {
  const input = useRef<HTMLInputElement>(null);
  const active = Object.values(values).some(Boolean);

  return (
    <search aria-label={label} className={styles.controls}>
      <Suspense fallback={null}>
        <ReadFilters restore={restore} />
      </Suspense>
      <div className={styles.fields}>
        <label className="form-field">
          <span className="form-label">{label}</span>
          <span className={styles.search}>
            <Search size={18} aria-hidden="true" />
            <input
              ref={input}
              type="search"
              className="form-control"
              value={values.q}
              onChange={(event) => update({ ...values, q: event.target.value }, true)}
              placeholder={hint}
              autoCorrect="off"
              spellCheck={false}
            />
          </span>
        </label>
        {selectors.map(({ key, label, all, options }) => (
          <label key={key} className="form-field">
            <span className="form-label">{label}</span>
            <select
              className="form-control"
              value={values[key]}
              title={options.find(({ value }) => value === values[key])?.label}
              onChange={(event) => update({ ...values, [key]: event.target.value })}
            >
              <option value="">{all}</option>
              {options.map((option) => (
                <option value={option.value} key={option.value}>{option.label}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className={styles.status}>
        <span role="status">
          {count === 0 ? 'Tidak ada hasil. Coba kata kunci lain atau hapus filter.' : (
            <><strong>{count}</strong>{count < total && ` dari ${total}`} {noun}</>
          )}
        </span>
        {active && (
          <button
            type="button"
            onClick={() => {
              update({});
              input.current?.focus();
            }}
          >
            <RotateCcw size={15} aria-hidden="true" />
            Hapus filter
          </button>
        )}
      </div>
    </search>
  );
}

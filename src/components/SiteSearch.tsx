'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type { SearchEntry } from '@/data/navigation';

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function findEntries(index: SearchEntry[], query: string) {
  const phrase = normalize(query);
  if (!phrase) return index.slice(0, 5);
  const words = phrase.split(' ');
  const matches = index.flatMap(item => {
    const name = normalize(item.title);
    const all = normalize([name, item.group, item.keywords].join(' '));
    if (!words.every(word => all.includes(word))) return [];
    const score = name.startsWith(phrase) ? 0 : name.includes(phrase) ? 1 :
      normalize(item.group) === phrase ? 2 : 3;
    return [{ item, score }];
  }).sort((a, b) => a.score - b.score);
  const unique = new Map<string, SearchEntry>();
  for (const { item } of matches) if (!unique.has(item.href)) unique.set(item.href, item);
  return [...unique.values()];
}

export function SiteSearch({ index, onOpen }: { index: SearchEntry[]; onOpen: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const results = findEntries(index, query);

  function open() {
    onOpen();
    dialog.current?.showModal();
    input.current?.focus();
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey) ||
          document.querySelector('dialog[open]')) return;
      event.preventDefault();
      open();
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  });

  return (
    <>
      <button type="button" className="nav-icon" aria-label="Cari di situs" title="Cari di situs (Ctrl K)"
        aria-haspopup="dialog" onClick={open}>
        <Search size={21} aria-hidden="true" />
      </button>
      <dialog ref={dialog} className="site-search" aria-label="Pencarian situs"
        onClose={() => setQuery('')}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="search-inner">
          <div className="search-field">
            <Search size={22} aria-hidden="true" />
            <input ref={input} type="search" aria-label="Kata kunci" placeholder="Cari kuliah, dosen, layanan…"
              value={query} onChange={e => setQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                  // Closing the dialog restores focus to its trigger during this key event.
                  e.preventDefault();
                  dialog.current?.querySelector('a')?.click();
                }
              }} />
            <button type="button" className="nav-icon" aria-label="Tutup pencarian" onClick={() => dialog.current?.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <p role="status">{!normalize(query) ? 'Pintasan' : results.length + ' hasil pencarian'}</p>
          <div className="search-results" key={query}>
            {results.length === 0 && <p>Coba kata lain, misalnya “basis data”, “SI210”, atau “PMB”.</p>}
            {results.map(item =>
              <Link href={item.href} key={item.href} prefetch={false} onClick={() => dialog.current?.close()}>
                <span><small>{item.group}</small>{item.title}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

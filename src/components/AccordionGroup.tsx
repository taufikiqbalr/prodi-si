'use client';

import { useEffect, useId, useRef, useState } from 'react';

export interface AccordionEntry {
  id: string;
  summary: React.ReactNode;
  content: React.ReactNode;
  defaultOpen?: boolean;
}

interface AccordionGroupProps {
  ariaLabel?: string;
  labelledBy?: string;
  items: AccordionEntry[];
  showToggleAll?: boolean;
  toggleLabelPrefix?: string;
}

export function AccordionGroup({
  ariaLabel,
  labelledBy,
  items,
  showToggleAll = true,
  toggleLabelPrefix = 'bagian',
}: AccordionGroupProps) {
  const containerId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const [allExpanded, setAllExpanded] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const syncExpanded = () => {
      const details = el.querySelectorAll<HTMLDetailsElement>(':scope > details');
      const allOpen = details.length > 0 && Array.from(details).every((d) => d.open);
      setAllExpanded(allOpen);
    };

    syncExpanded();
    el.addEventListener('toggle', syncExpanded, true);
    return () => el.removeEventListener('toggle', syncExpanded, true);
  }, [items.length]);

  const handleToggleAll = () => {
    const el = sectionRef.current;
    if (!el) return;
    const nextOpen = !allExpanded;
    el.querySelectorAll<HTMLDetailsElement>(':scope > details').forEach((d) => {
      d.open = nextOpen;
    });
    setAllExpanded(nextOpen);
  };

  return (
    <div>
      {showToggleAll && (
        <div className="accordion-toolbar">
          <span className="text-sm text-muted">
            Menampilkan {items.length} {toggleLabelPrefix} (dapat dibuka bersamaan untuk perbandingan).
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            aria-expanded={allExpanded}
            aria-controls={containerId}
            onClick={handleToggleAll}
          >
            {allExpanded ? 'Tutup Semua' : 'Buka Semua'}
          </button>
        </div>
      )}

      <section
        ref={sectionRef}
        id={containerId}
        className="accordion-group"
        aria-label={ariaLabel}
        aria-labelledby={labelledBy}
      >
        {items.map((item) => (
          <details key={item.id} className="acc-item" open={item.defaultOpen}>
            <summary className="acc-summary">{item.summary}</summary>
            <div className="acc-body">{item.content}</div>
          </details>
        ))}
      </section>
    </div>
  );
}

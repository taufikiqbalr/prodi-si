'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

const revealTargets = [
  '[data-reveal]',
  '.editorial-head',
  '.editorial-figure',
  '.visi-monograph',
  '.section h2:not(.editorial-head h2, [data-reveal] h2, dialog h2, #direktori h2, .visually-hidden)',
].join(',');

function observeSections(root: HTMLElement) {
  if (!('IntersectionObserver' in window)) return;

  // Content is readable before hydration. Skip the initial viewport (including
  // restored scroll positions) and observe each remaining block only until entry.
  const waiting = new WeakSet<Element>();
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting) {
        waiting.add(target);
        continue;
      }
      observer.unobserve(target);
      if (waiting.has(target) && boundingClientRect.top > 0) {
        target.setAttribute('data-entered', '');
      }
    }
  });
  root.querySelectorAll(revealTargets).forEach(element => observer.observe(element));
  return observer;
}

export function PageMotion({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const path = usePathname();
  const previous = useRef(path);

  useLayoutEffect(() => {
    const root = main.current;
    if (!root) return;

    // Search parameters, opened syllabi and anchor links stay on the same page.
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    root.toggleAttribute('data-arrive', motion.matches && previous.current !== path);
    previous.current = path;
    let observer = motion.matches ? observeSections(root) : undefined;

    function resetMotion() {
      observer?.disconnect();
      root?.removeAttribute('data-arrive');
      root?.querySelectorAll('[data-entered]').forEach(el => el.removeAttribute('data-entered'));
      if (root && motion.matches) observer = observeSections(root);
    }

    motion.addEventListener('change', resetMotion);
    return () => {
      observer?.disconnect();
      motion.removeEventListener('change', resetMotion);
    };
  }, [path]);

  return <main ref={main}>{children}</main>;
}

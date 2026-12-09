'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { Availability } from '@/components/ui/Availability';
import { Monogram } from '@/components/ui/Monogram';
import { nav, site } from '@/lib/site';
import { isCurrent } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

const CLOSE_MS = 260;
const links = nav;

/**
 * Small-screen menu: a native modal <dialog>, so focus trapping, Esc and the inert
 * background come from the browser. It opens as a circle growing from the button.
 */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  function open() {
    dialog.current?.showModal();
  }

  function close() {
    const el = dialog.current;
    if (!el?.open) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.dataset.closing = '';
    setTimeout(
      () => {
        el.close();
        delete el.dataset.closing;
      },
      reduce ? 0 : CLOSE_MS,
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-small font-medium text-bg transition-transform transition-quick active:scale-[0.97]"
      >
        Menu
        <span aria-hidden="true" className="flex flex-col gap-1">
          <span className="block h-px w-3.5 bg-current" />
          <span className="block h-px w-3.5 bg-current" />
        </span>
      </button>

      <dialog ref={dialog} aria-label="Menu" className="menu" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="page-x flex min-h-dvh flex-col pt-3 pb-8">
          <div className="flex h-14 items-center justify-between pl-2">
            <span className="flex items-center gap-2.5">
              <Monogram />
              <span className="text-small font-semibold">{site.name}</span>
            </span>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-10 items-center rounded-full border border-border-strong px-4 text-small font-medium"
            >
              Close
            </button>
          </div>

          <nav aria-label="Main" className="mt-10 flex-1">
            <ul>
              {links.map((item, i) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <li key={item.href} className="overflow-hidden border-b border-border">
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={current ? 'page' : undefined}
                      style={{ '--i': i } as React.CSSProperties}
                      className="menu-link flex items-baseline justify-between py-3 text-display font-semibold text-fg aria-[current=page]:text-accent"
                    >
                      {item.label}
                      <span className="font-mono text-micro text-fg-subtle">0{i + 1}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="menu-foot mt-10 space-y-5">
            <Availability />
            <div className="flex items-center justify-between">
              <ul className="flex gap-5 text-small text-fg-muted">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} rel="me noopener" target="_blank">
                      {s.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${site.email}`}>Email</a>
                </li>
              </ul>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

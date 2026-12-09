'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav } from '@/lib/site';

export function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Desktop links. The accent underline is one named element, so during a page
 * transition the browser slides it from the old link to the new one.
 */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center">
      {nav
        .filter((item) => item.href !== '/contact')
        .map((item) => {
          const current = isCurrent(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? 'page' : undefined}
                className="roll relative inline-flex h-10 items-center px-3 text-small text-fg-muted transition-colors transition-quick hover:text-fg aria-[current=page]:text-fg"
              >
                {/* Hover: the label rolls up and a copy (its text-shadow) rolls in under it. */}
                <span className="roll-text">
                  <span className="roll-inner">{item.label}</span>
                </span>
                {current && (
                  <span
                    aria-hidden="true"
                    style={{ viewTransitionName: 'nav-active' }}
                    className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-accent"
                  />
                )}
              </Link>
            </li>
          );
        })}
    </ul>
  );
}

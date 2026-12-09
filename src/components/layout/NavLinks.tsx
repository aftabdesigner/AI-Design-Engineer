'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav } from '@/lib/site';

/** Main nav with the current section marked (aria-current + an accent underline). */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center">
      {nav.map((item) => {
        const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
        // Contact is the page's call to action, so it reads as a button, not a link.
        if (item.href === '/contact') {
          return (
            <li key={item.href} className="ml-1.5">
              <Link
                href={item.href}
                aria-current={current ? 'page' : undefined}
                className="inline-flex h-9 items-center rounded-full bg-fg px-4 text-small font-medium text-bg transition-[opacity,transform] transition-quick hover:opacity-85 active:scale-[0.97] aria-[current=page]:bg-accent aria-[current=page]:text-accent-fg"
              >
                {item.label}
              </Link>
            </li>
          );
        }
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? 'page' : undefined}
              className="relative inline-flex h-11 items-center px-2.5 text-small text-fg-muted transition-colors transition-quick hover:text-fg aria-[current=page]:text-fg sm:px-3"
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-2.5 bottom-2 h-px origin-left bg-accent transition-transform transition-base sm:inset-x-3 ${current ? 'scale-x-100' : 'scale-x-0'}`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

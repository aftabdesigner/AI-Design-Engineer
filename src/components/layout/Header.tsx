import Link from 'next/link';
import { nav, site } from '@/lib/site';
import { Monogram } from '@/components/ui/Monogram';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="page-x flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name}, home`} className="flex h-11 items-center gap-2.5 text-fg">
          <Monogram />
          <span className="hidden text-small font-semibold tracking-tight sm:inline">{site.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex h-11 items-center px-2.5 text-small text-fg-muted transition-colors transition-quick hover:text-fg sm:px-3"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

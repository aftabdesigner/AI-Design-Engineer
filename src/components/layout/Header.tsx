import Link from 'next/link';
import { Monogram } from '@/components/ui/Monogram';
import { site } from '@/lib/site';
import { NavLinks } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

/** Sticky, translucent header. Named for view transitions so it stays still while pages animate. */
export function Header() {
  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className="sticky top-0 z-20 print:hidden border-b border-border bg-bg/85 backdrop-blur-md"
    >
      <div className="page-x flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name}, home`} className="group flex h-11 items-center gap-2.5 text-fg">
          <Monogram className="transition-transform transition-base group-hover:-rotate-6" />
          <span className="hidden text-small font-semibold tracking-tight sm:inline">{site.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center">
          <NavLinks />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

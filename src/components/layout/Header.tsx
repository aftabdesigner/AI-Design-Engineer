import Link from 'next/link';
import { Monogram } from '@/components/ui/Monogram';
import { site } from '@/lib/site';
import { HeaderShell } from './HeaderShell';
import { LocalTime } from './LocalTime';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

/**
 * Floating pill header. Desktop: links with a sliding underline, my local time, theme, Contact.
 * Small screens: brand + a Menu button that opens a full-screen menu.
 */
export function Header() {
  return (
    <HeaderShell>
      <div className="page-x">
        <div className="flex h-14 items-center justify-between gap-3 rounded-full border border-border bg-bg/80 pr-2 pl-3 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-12px_rgb(0_0_0/0.12)] backdrop-blur-md">
          <Link href="/" aria-label={`${site.name}, home`} className="group flex h-11 items-center gap-2.5 text-fg">
            <Monogram className="transition-transform transition-base group-hover:-rotate-6" />
            <span className="text-small font-semibold tracking-tight">{site.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            <NavLinks />
            <span className="mx-2 hidden h-4 w-px bg-border lg:block" aria-hidden="true" />
            <span className="hidden pr-1 lg:inline">
              <LocalTime />
            </span>
            <ThemeToggle />
            <Link
              href="/contact"
              data-magnetic=""
              className="inline-flex h-10 items-center rounded-full bg-fg px-4 text-small font-medium text-bg transition-[opacity,transform] transition-quick hover:opacity-85 active:scale-[0.97]"
            >
              Contact
            </Link>
          </nav>

          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </HeaderShell>
  );
}

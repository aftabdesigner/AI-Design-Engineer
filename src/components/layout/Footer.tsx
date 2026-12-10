import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border print:hidden">
      <div className="page-x py-16">
        <p className="font-mono text-micro uppercase tracking-wide text-fg-subtle">Next project</p>
        <Link
          href="/contact"
          className="group mt-3 inline-flex items-center gap-4 text-display font-semibold text-fg transition-colors transition-quick hover:text-accent"
        >
          <span className="relative">
            Let’s build it.
            {/* Underline draws in from the left on hover. */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-1 h-[3px] origin-left scale-x-0 rounded-full bg-accent transition-transform transition-base group-hover:scale-x-100"
            />
          </span>
          <Icon name="arrow-right" className="size-[0.7em] transition-transform transition-base group-hover:translate-x-2" />
        </Link>
      </div>
      <div className="page-x flex flex-col gap-4 border-t border-border py-8 text-small text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. Designed and coded by me.
        </p>
        <ul className="flex gap-5">
          {site.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} className="transition-colors transition-quick hover:text-fg" rel="me noopener" target="_blank">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/cv" className="transition-colors transition-quick hover:text-fg">
              CV
            </Link>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="transition-colors transition-quick hover:text-fg">
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

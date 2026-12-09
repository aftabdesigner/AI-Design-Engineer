import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="page-x flex flex-col gap-4 py-10 text-small text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. Designed and built in Next.js.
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
            <a href={`mailto:${site.email}`} className="transition-colors transition-quick hover:text-fg">
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

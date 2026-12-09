import type { Metadata } from 'next';
import { PageTransition } from '@/components/layout/PageTransition';
import { ContactForm } from '@/components/sections/ContactForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch about design engineering roles, product design work or a project.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <PageTransition>
    <div className="page-x grid gap-12 pt-12 sm:pt-16 md:grid-cols-[1fr_1.2fr]">
      <div>
        <h1 className="text-h1 font-semibold text-fg">Contact</h1>
        <p className="mt-5 max-w-[46ch] text-body-lg text-fg-muted">
          Hiring for a design engineering role, or have a product that needs design and front-end polish? Tell me a little
          about it.
        </p>
        <dl className="mt-8 space-y-4 text-small">
          <div>
            <dt className="font-mono text-micro uppercase tracking-wide text-fg-subtle">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${site.email}`} className="text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent">
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-mono text-micro uppercase tracking-wide text-fg-subtle">Based in</dt>
            <dd className="mt-1 text-fg">
              {site.location} · {site.timezone}, working remotely
            </dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </div>
    </PageTransition>
  );
}

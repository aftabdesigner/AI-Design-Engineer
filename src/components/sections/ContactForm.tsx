'use client';

import { useState } from 'react';
import { LIMITS, parseContact, validateContact, type ContactErrors } from '@/lib/contact';
import { site } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const fieldClass =
  'mt-1.5 w-full rounded-md border border-border-strong bg-surface px-3 py-2.5 text-body text-fg transition-colors transition-quick placeholder:text-fg-subtle hover:border-fg-subtle aria-[invalid=true]:border-accent';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<ContactErrors>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const found = validateContact(parseContact(data));
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-lg border border-border bg-surface p-6">
        <p className="text-h3 font-semibold text-fg">Thanks, your message is on its way.</p>
        <p className="mt-2 text-body text-fg-muted">I’ll reply to the email address you gave.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field name="name" label="Name" error={errors.name}>
        <input id="name" name="name" autoComplete="name" maxLength={LIMITS.name} className={fieldClass} {...aria('name', errors.name)} />
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={LIMITS.email} className={fieldClass} {...aria('email', errors.email)} />
      </Field>
      <Field name="message" label="What are you working on?" error={errors.message}>
        <textarea id="message" name="message" rows={6} maxLength={LIMITS.message} className={fieldClass} {...aria('message', errors.message)} />
      </Field>

      {/* Honeypot: hidden from people and screen readers. */}
      <div aria-hidden="true" className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex h-11 items-center rounded-md bg-fg px-5 text-small font-medium text-bg transition-colors transition-quick hover:bg-accent hover:text-accent-fg disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" aria-live="polite" className="text-small text-fg-muted">
          {status === 'error' && (
            <>
              Something went wrong. Please email me at{' '}
              <a href={`mailto:${site.email}`} className="text-fg underline underline-offset-4">
                {site.email}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}

function aria(name: string, error?: string) {
  return { 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${name}-error` : undefined };
}

function Field({ name, label, error, children }: { name: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-small font-medium text-fg">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-small text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

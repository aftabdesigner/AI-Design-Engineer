/** Contact-form validation, shared by the form (instant feedback) and the API route (the real check). */

export type ContactInput = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LIMITS = { name: 120, email: 200, message: 5000, messageMin: 10 } as const;

/** Trims, caps length and strips control characters (newlines kept only in multi-line fields). */
export function clean(value: unknown, max: number, multiline = false): string {
  if (typeof value !== 'string') return '';
  const stripped = multiline
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return stripped.trim().slice(0, max);
}

export function parseContact(body: Record<string, unknown>): ContactInput {
  return {
    name: clean(body.name, LIMITS.name),
    email: clean(body.email, LIMITS.email),
    message: clean(body.message, LIMITS.message, true),
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.name) errors.name = 'Please add your name.';
  if (!EMAIL_RE.test(input.email)) errors.email = 'Please add a valid email so I can reply.';
  if (input.message.length < LIMITS.messageMin) errors.message = 'Please write at least a sentence.';
  return errors;
}

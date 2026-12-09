import { clean, parseContact, validateContact } from '@/lib/contact';

/**
 * Sends contact-form messages through Resend. Server-only: the API key never reaches the browser.
 * Env: RESEND_API_KEY, CONTACT_TO_EMAIL, optional CONTACT_FROM_EMAIL (see .env.example).
 */

const MAX_BODY_BYTES = 16 * 1024;

// Best-effort per-IP limit. In-memory, so on serverless it resets on cold starts:
// it slows casual abuse rather than guaranteeing a hard cap.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

/** Browsers always send Origin on cross-origin POSTs; reject other sites. */
function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.get('host');
  } catch {
    return false;
  }
}

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail('forbidden', 403);

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) return fail('rate-limited', 429);

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return fail('too-large', 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return fail('invalid', 400);
    body = parsed as Record<string, unknown>;
  } catch {
    return fail('invalid', 400);
  }

  // Honeypot: hidden from people, filled by bots. Pretend it worked.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const input = parseContact(body);
  const errors = validateContact(input);
  if (Object.keys(errors).length) return Response.json({ ok: false, error: 'invalid', errors }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return fail('not-configured', 503);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
      to: [to],
      reply_to: input.email,
      subject: `Portfolio enquiry from ${input.name}`,
      text: `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
    }),
  });

  if (!res.ok) return fail('send-failed', 502);
  return Response.json({ ok: true });
}

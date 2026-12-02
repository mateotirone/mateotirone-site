// Cloudflare Pages Function: POST /api/subscribe
// Saves an email to the D1 database bound as DB (see schema.sql). No third parties.
interface Env { DB?: D1Database }

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const form = await request.formData().catch(() => null);
  if (!form) return new Response('Bad request', { status: 400 });
  // Honeypot: bots fill the hidden "website" field. Pretend it worked.
  if (String(form.get('website') || '').trim()) return Response.redirect(new URL('/thanks', request.url), 303);

  const email = String(form.get('email') || '').trim().toLowerCase();
  const source = String(form.get('source') || 'site').slice(0, 64);
  if (!EMAIL.test(email) || email.length > 320) return new Response('Please enter a valid email address.', { status: 400 });
  if (!env.DB) return new Response('Signups are not switched on yet. Please try again soon.', { status: 503 });

  await env.DB.prepare(
    'INSERT INTO subscribers (email, source, created_at) VALUES (?1, ?2, ?3) ON CONFLICT(email) DO NOTHING'
  ).bind(email, source, new Date().toISOString()).run();

  return Response.redirect(new URL('/thanks', request.url), 303);
};

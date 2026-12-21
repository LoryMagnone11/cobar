// VERSION: 20261221.224025
export async function onRequest(context) {
  const { env, request } = context;
  const { qr } = await request.json();
  const t = await env.DB.prepare('SELECT * FROM tickets WHERE qr_code = ?1').bind(qr).first();
  if (!t) return new Response(JSON.stringify({ ok: false, error: 'biglietto non trovato' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  if (t.status === 'checked_in') return new Response(JSON.stringify({ ok: false, error: 'già effettuato il check-in' }), { headers: { 'Content-Type': 'application/json' } });
  await env.DB.prepare('UPDATE tickets SET status = ?1, checked_in_at = ?2 WHERE id = ?3').bind('checked_in', new Date().toISOString(), t.id).run();
  return new Response(JSON.stringify({ ok: true, message: 'Check-in effettuato per ' + t.ticket_number }), { headers: { 'Content-Type': 'application/json' } });
}
